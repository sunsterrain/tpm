// Moves the body of very large React functions into files of their own.
//
//   node scripts/extract.mjs <modules dir> [min file lines=900]
//
// Three steps per big file, each one meaning-preserving:
//   1. declarations: `let a = 1, b = 2;` inside big functions becomes one declaration per statement.
//   2. sections:     big JSX elements become components in `<File>Sections/` that receive the
//                    variables they read as props.
//   3. hooks:        runs of consecutive statements of a big function become custom hooks (or
//                    plain functions) in `<File>Hooks/`, called at the same place. The run's
//                    inputs are passed in an object, the names it declares and the rest of the
//                    function still uses come back in an object. Hook order does not change.
// A candidate is skipped (and counted) when moving it could change behaviour: `this`,
// `arguments`, `await`, a `return` that leaves the function, an assignment to a variable that is
// declared elsewhere, hook calls inside JSX, or a variable that is reassigned after it is read.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import * as t from "@babel/types";
import generateModule from "@babel/generator";
import * as prettier from "prettier";

const traverse = traverseModule.default || traverseModule;
const generate = generateModule.default || generateModule;
const OPTIONS = { sourceType: "module", plugins: ["jsx"] };
export const print = (ast) => generate(ast, { jsescOption: { minimal: true } }).code + "\n";
// Code that moves to another folder keeps working only if its relative `import("./x")` paths are
// rewritten too (import declarations are rewritten by `importsFor`).
export function relocate(code, fromFile, toFile) {
  if (!code.includes("import(")) return code;
  const fromDir = path.posix.dirname(fromFile),
    toDir = path.posix.dirname(toFile);
  if (fromDir === toDir) return code;
  const ast = parse(code, OPTIONS);
  let changed = 0;
  traverse(ast, {
    CallExpression(p) {
      const [arg] = p.node.arguments;
      if (!t.isImport(p.node.callee) || !t.isStringLiteral(arg) || !arg.value.startsWith(".")) return;
      let source = path.posix.relative(toDir, path.posix.join(fromDir, arg.value));
      if (!source.startsWith(".")) source = "./" + source;
      arg.value = source;
      if (arg.extra) delete arg.extra;
      changed++;
    },
  });
  traverse.cache.clear();
  return changed ? print(ast) : code;
}
export const lineCount = (text) => text.split("\n").length;
const isHookName = (name) => /^use[A-Z]/.test(name || "");
const PLACEHOLDER =
  /^(value|callback|helper|items|matches|isMissing|isChatFeatureEnabledResult|ref|divRef|buttonRef|state|text|options|content|message|query|result|int|dx|dy|db|os|id|index|key|data|attachments|memories|element|handler|effect|flag|setFlag|setState|isFirstRender|item|list|map|set|get|fn|cb|temp)\d*$/;
export const pascal = (text) =>
  text
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean)
    .map((s) => s[0].toUpperCase() + s.slice(1))
    .join("");

// ---------------------------------------------------------------- step 1
export function splitDeclarations(code, minBytes = 6000) {
  const ast = parse(code, OPTIONS);
  let changed = 0;
  traverse(ast, {
    VariableDeclaration(p) {
      if (p.node.declarations.length < 2) return;
      if (!p.parentPath.isBlockStatement() || !p.parentPath.parentPath.isFunction()) return;
      const fn = p.parentPath.parentPath.node;
      if (fn.end - fn.start < minBytes) return;
      const kind = p.node.kind;
      p.replaceWithMultiple(p.node.declarations.map((d) => t.variableDeclaration(kind, [d])));
      changed++;
      p.skip();
    },
  });
  return { code: changed ? print(ast) : code, changed };
}

// ---------------------------------------------------------------- shared analysis
const inRange = (node, range) => node && node.start >= range[0] && node.end <= range[1];

// A variable that is reassigned is still safe to hand over as a value when every reassignment is
// plain code of its own function that runs before `pos` and never inside a loop or a callback.
function stableBefore(binding, pos) {
  return binding.constantViolations.every((v) => {
    if (v.node.end > pos) return false;
    if (v.getFunctionParent() !== binding.scope.path && !(binding.scope.path.isProgram() && !v.getFunctionParent())) return false;
    return !v.findParent((x) => x.isLoop() || x.isFunction());
  });
}

// What a piece of code (a JSX element, or a run of statements) needs from outside itself.
// `nodes` are NodePaths; the range spans all of them.
export function analyse(nodes, mode, allowTemps = false) {
  const range = [nodes[0].node.start, nodes.at(-1).node.end];
  const out = { range, imports: new Map(), module: new Map(), locals: new Map(), temps: new Set(), unsafe: null };
  // A `let x;` of the enclosing function that is only ever read and written inside the range is a
  // private scratch variable of that code: it can be declared again inside the moved code.
  const isTemp = (b) =>
    allowTemps &&
    b.kind === "let" &&
    b.path.isVariableDeclarator() &&
    !b.path.node.init &&
    b.scope.path.isFunction() &&
    nodes[0].getFunctionParent() === b.scope.path &&
    b.referencePaths.every((r) => inRange(r.node, range)) &&
    b.constantViolations.every((v) => inRange(v.node, range));
  const owner = (q) => q.findParent((x) => x.isFunction() && !x.isArrowFunctionExpression());
  const anyOwner = (q) => q.findParent((x) => x.isFunction());
  const outside = (fnPath) => !fnPath || !inRange(fnPath.node, range);
  const visitor = {
    ReferencedIdentifier(q) {
      const name = q.node.name,
        b = q.scope.getBinding(name);
      if (!b) {
        if (name === "arguments" && (mode === "members" || outside(owner(q)))) out.unsafe ||= "arguments";
        return;
      }
      if (inRange(b.identifier, range)) return;
      if (isTemp(b)) return void out.temps.add(name);
      if (b.path.isImportSpecifier() || b.path.isImportDefaultSpecifier() || b.path.isImportNamespaceSpecifier()) {
        out.imports.set(name, b);
      } else if (b.scope.path.isProgram()) {
        out.module.set(name, b);
      } else {
        out.locals.set(name, b);
      }
    },
    ThisExpression(q) {
      // a class member is moved to a function that is called with the same `this`
      if (mode !== "members" && outside(owner(q))) out.unsafe ||= "this";
    },
    Super(q) {
      if (mode === "members" || outside(owner(q))) out.unsafe ||= "super";
    },
    MetaProperty(q) {
      if (mode === "members" || outside(owner(q))) out.unsafe ||= "new.target";
    },
    AwaitExpression(q) {
      if (outside(anyOwner(q))) out.unsafe ||= "await";
    },
    YieldExpression(q) {
      if (outside(anyOwner(q))) out.unsafe ||= "yield";
    },
    ReturnStatement(q) {
      if (outside(anyOwner(q))) out.unsafe ||= "return";
    },
    "BreakStatement|ContinueStatement"(q) {
      if (q.node.label && !q.findParent((x) => x.isLabeledStatement() && inRange(x.node, range))) out.unsafe ||= "label";
    },
    "AssignmentExpression|UpdateExpression"(q) {
      const target = q.isAssignmentExpression() ? q.node.left : q.node.argument;
      for (const id of Object.keys(t.getBindingIdentifiers(target))) {
        const b = q.scope.getBinding(id);
        if (b && !inRange(b.identifier, range)) {
          if (isTemp(b)) out.temps.add(id);
          else out.unsafe ||= `assigns ${id}`;
        }
      }
    },
    CallExpression(q) {
      if (mode !== "sections") return;
      const c = q.node.callee;
      if (isHookName(c.name) || (t.isMemberExpression(c) && isHookName(c.property?.name))) out.unsafe ||= "hook in JSX";
    },
  };
  for (const n of nodes) {
    n.traverse(visitor);
    // The node itself can be the identifier-bearing root (a JSX element's own name is visited from inside).
  }
  for (const [name, b] of out.locals) if (!b.constant && !stableBefore(b, range[0])) out.unsafe ||= `reassigned ${name}`;
  for (const [name, b] of out.module) {
    if (b.path.parentPath?.isExportDefaultDeclaration()) out.unsafe ||= `default ${name}`;
    if (!b.constant && b.constantViolations.some((v) => !inRange(v.node, range))) {
      // a live module binding is fine to read through an import
    }
  }
  return out;
}

// What the original file already exports, as local name -> exported name.
export function exportMap(ast) {
  const map = new Map();
  for (const s of ast.program.body) {
    if (!t.isExportNamedDeclaration(s)) continue;
    if (s.declaration) {
      for (const id of Object.keys(t.getBindingIdentifiers(s.declaration))) map.set(id, id);
    } else if (!s.source) {
      for (const sp of s.specifiers) if (t.isExportSpecifier(sp)) map.set(sp.local.name, sp.exported.name || sp.exported.value);
    }
  }
  return map;
}

// Import declarations a new file needs, with paths made relative to its own folder.
export function importsFor(analysis, fromFile, toFile, parentExports, wantedExports) {
  const bySource = new Map();
  const add = (source, spec) => {
    const list = bySource.get(source) || [];
    list.push(spec);
    bySource.set(source, list);
  };
  for (const [, b] of analysis.imports) {
    const decl = b.path.parentPath.node;
    let source = decl.source.value;
    if (source.startsWith(".")) {
      source = path.posix.relative(path.posix.dirname(toFile), path.posix.join(path.posix.dirname(fromFile), source));
      if (!source.startsWith(".")) source = "./" + source;
    }
    add(source, t.cloneNode(b.path.node));
  }
  const parentSource = (() => {
    const rel = path.posix.relative(path.posix.dirname(toFile), fromFile);
    return rel.startsWith(".") ? rel : "./" + rel;
  })();
  for (const [name] of analysis.module) {
    const exported = parentExports.get(name);
    if (exported) add(parentSource, t.importSpecifier(t.identifier(name), t.identifier(exported)));
    else {
      wantedExports.add(name);
      add(parentSource, t.importSpecifier(t.identifier(name), t.identifier(name)));
    }
  }
  return [...bySource].map(([source, specs]) => {
    // one default and one namespace specifier cannot share a declaration with named ones in every
    // combination, so emit them one by one when they do not fit together
    const seen = new Set(),
      unique = specs.filter((s) => {
        const k = s.type + s.local.name + (s.imported?.name || "");
        return seen.has(k) ? false : (seen.add(k), true);
      });
    const ns = unique.filter((s) => t.isImportNamespaceSpecifier(s));
    const rest = unique.filter((s) => !t.isImportNamespaceSpecifier(s));
    const decls = [];
    if (rest.length) decls.push(t.importDeclaration(rest, t.stringLiteral(source)));
    for (const s of ns) decls.push(t.importDeclaration([s], t.stringLiteral(source)));
    return decls;
  }).flat();
}

// Remove import specifiers the file no longer reads. A module whose specifiers are all gone stays as
// a side-effect import so evaluation still reaches it.
export function pruneImports(code) {
  const ast = parse(code, OPTIONS);
  let removed = 0;
  traverse(ast, {
    Program(p) {
      p.scope.crawl();
      for (const decl of p.get("body")) {
        if (!decl.isImportDeclaration() || !decl.node.specifiers.length) continue;
        const keep = decl.node.specifiers.filter((s) => p.scope.getBinding(s.local.name)?.referenced);
        if (keep.length !== decl.node.specifiers.length) {
          removed += decl.node.specifiers.length - keep.length;
          decl.node.specifiers = keep;
        }
      }
      p.stop();
    },
  });
  return removed ? print(ast) : code;
}

export function addExports(ast, names) {
  const have = exportMap(ast);
  const missing = [...names].filter((n) => !have.has(n)).sort();
  if (missing.length) {
    ast.program.body.push(
      t.exportNamedDeclaration(null, missing.map((n) => t.exportSpecifier(t.identifier(n), t.identifier(n)))),
    );
  }
}

export function insertImports(ast, decls) {
  if (!decls.length) return;
  let at = 0;
  ast.program.body.forEach((s, i) => {
    if (t.isImportDeclaration(s)) at = i + 1;
  });
  ast.program.body.splice(at, 0, ...decls);
}

const propList = (names) => [...names].sort();

// ---------------------------------------------------------------- step 2
function functionNameOf(p) {
  const fn = p.findParent((x) => x.isFunction());
  if (!fn) return "Section";
  let top = fn;
  while (true) {
    const up = top.findParent((x) => x.isFunction());
    if (!up) break;
    top = up;
  }
  if (top.node.id) return top.node.id.name;
  const d = top.findParent((x) => x.isVariableDeclarator());
  return d && t.isIdentifier(d.node.id) ? d.node.id.name : "Section";
}

const attrValue = (el, attr) => {
  const a = el.openingElement?.attributes.find((x) => t.isJSXAttribute(x) && x.name.name === attr);
  const v = a?.value;
  if (t.isStringLiteral(v)) return v.value;
  if (t.isJSXExpressionContainer(v) && t.isStringLiteral(v.expression)) return v.expression.value;
  return null;
};

function firstId(el) {
  let found = attrValue(el, "data-element-id");
  if (found) return found;
  const walk = (n, depth) => {
    if (found || depth > 6 || !n) return;
    if (t.isJSXElement(n)) {
      found = attrValue(n, "data-element-id");
      if (found) return;
      n.children.forEach((c) => walk(c, depth + 1));
    } else if (t.isJSXExpressionContainer(n)) walk(n.expression, depth + 1);
    else if (t.isJSXFragment(n)) n.children.forEach((c) => walk(c, depth + 1));
    else if (t.isConditionalExpression(n)) [n.consequent, n.alternate].forEach((c) => walk(c, depth + 1));
    else if (t.isLogicalExpression(n)) walk(n.right, depth + 1);
  };
  el.children.forEach((c) => walk(c, 0));
  return found;
}

export function extractSections(code, file, options = {}) {
  const { minBytes = 1500, maxProps = 150 } = options;
  const ast = parse(code, OPTIONS);
  const dir = path.posix.dirname(file),
    base = path.posix.basename(file, ".jsx"),
    folder = options.sameFolder ? "" : `${base}Sections`;
  const parentExports = exportMap(ast);
  const wantedExports = new Set();
  const used = options.used || new Set();
  const created = [];
  const skipped = {};
  const imports = [];
  const madeHere = new Set();
  const tempDecls = [];
  const savings = [0];
  traverse(ast, {
    Program(p) {
      for (const name of Object.keys(p.scope.bindings)) used.add(name);
    },
    "JSXElement|JSXFragment": {
      enter() {
        savings.push(0);
      },
      exit(p) {
        const mine = savings.pop();
        const size = p.node.end - p.node.start - mine;
        if (p.isJSXFragment() || size < minBytes || !p.getFunctionParent()) {
          savings[savings.length - 1] += mine;
          return;
        }
        // the root element of a component's `return` stays where it is
        const parent = p.parentPath;
        if (parent.isReturnStatement() || (parent.isParenthesizedExpression() && parent.parentPath.isReturnStatement())) {
          savings[savings.length - 1] += mine;
          return;
        }
        const keyIndex = p.node.openingElement.attributes.findIndex((a) => t.isJSXAttribute(a) && a.name.name === "key");
        const keyAttr = keyIndex >= 0 ? p.node.openingElement.attributes[keyIndex] : null;
        if (keyAttr) p.node.openingElement.attributes.splice(keyIndex, 1);
        const restore = () => keyAttr && p.node.openingElement.attributes.splice(keyIndex, 0, keyAttr);
        const info = analyse([p], "sections", true);
        const names = [...info.locals.keys()];
        const bad = info.unsafe || (names.length > (p.node.end - p.node.start >= 12000 ? 400 : maxProps) ? "too many props" : null) || (names.some((n) => n === "key" || n === "ref") ? "key or ref prop" : null);
        if (bad) {
          skipped[bad.replace(/ .*/, "")] = (skipped[bad.replace(/ .*/, "")] || 0) + 1;
          restore();
          savings[savings.length - 1] += mine;
          return;
        }
        const id = firstId(p.node);
        const rootTag = t.isJSXIdentifier(p.node.openingElement.name) ? p.node.openingElement.name.name : null;
        const parentName = functionNameOf(p);
        let name = id ? pascal(id) : rootTag && /^[A-Z]/.test(rootTag) ? `${parentName}${rootTag}` : `${parentName}Section`;
        if (/^\d/.test(name)) name = "Section" + name;
        let unique = name,
          n = 2;
        while (used.has(unique)) unique = name + n++;
        used.add(unique);
        const target = path.posix.join(dir, folder, unique + ".jsx");
        const wanted = new Set();
        const declarations = importsFor(info, file, target, parentExports, wanted);
        for (const w of wanted) wantedExports.add(w);
        const node = t.cloneNode(p.node, true);
        // sections made earlier from inside this one are now called from the new file
        const inner = new Set();
        t.traverseFast(node, (n) => {
          if (t.isJSXIdentifier(n) && madeHere.has(n.name)) inner.add(n.name);
        });
        for (const child of [...inner].sort()) {
          declarations.push(
            t.importDeclaration(
              [t.importSpecifier(t.identifier(child), t.identifier(child))],
              t.stringLiteral(`./${child}.jsx`),
            ),
          );
        }
        madeHere.add(unique);
        const props = propList(names);
        const component = t.exportNamedDeclaration(
          t.functionDeclaration(
            t.identifier(unique),
            props.length ? [t.objectPattern(props.map((k) => t.objectProperty(t.identifier(k), t.identifier(k), false, true)))] : [],
            t.blockStatement([
              ...(info.temps.size
                ? [t.variableDeclaration("let", [...info.temps].sort().map((k) => t.variableDeclarator(t.identifier(k))))]
                : []),
              t.returnStatement(node),
            ]),
          ),
        );
        created.push({ file: target, code: relocate(print(t.file(t.program([...declarations, component]))), file, target) });
        imports.push(
          t.importDeclaration(
            [t.importSpecifier(t.identifier(unique), t.identifier(unique))],
            t.stringLiteral(`./${folder ? folder + "/" : ""}${unique}.jsx`),
          ),
        );
        const call = t.jsxElement(
          t.jsxOpeningElement(
            t.jsxIdentifier(unique),
            [
              ...(keyAttr ? [keyAttr] : []),
              ...props.map((k) => t.jsxAttribute(t.jsxIdentifier(k), t.jsxExpressionContainer(t.identifier(k)))),
            ],
            true,
          ),
          null,
          [],
          true,
        );
        const saved = p.node.end - p.node.start - 60;
        for (const k of info.temps) tempDecls.push(p.scope.getBinding(k).path);
        p.replaceWith(call);
        savings[savings.length - 1] += Math.max(saved, 0);
        p.skip();
      },
    },
  });
  if (!created.length) return { code, created, skipped };
  for (const d of tempDecls) if (!d.removed) d.remove();
  insertImports(ast, imports);
  addExports(ast, wantedExports);
  return { code: pruneImports(print(ast)), created, skipped };
}

// ---------------------------------------------------------------- step 3
const hookCall = (node) => {
  const c = node.callee;
  return t.isIdentifier(c) ? isHookName(c.name) || /Hook$/.test(c.name) : t.isMemberExpression(c) && isHookName(c.property?.name);
};

// One function body, described statement by statement.
export function describe(F, createdNames) {
  const body = F.get("body.body"),
    scope = F.scope;
  const info = body.map((s) => ({
    path: s,
    lines: lineCount(s.getSource?.() || ""),
    refs: new Set(),
    assigned: new Set(),
    declared: new Set(),
    outer: { imports: new Map(), module: new Map() },
    unsafe: null,
    hooks: false,
  }));
  const indexOf = (pos) => info.findIndex((i) => pos >= i.path.node.start && pos <= i.path.node.end);
  for (const [name, b] of Object.entries(scope.bindings)) {
    const k = indexOf(b.identifier.start);
    if (k >= 0) info[k].declared.add(name);
  }
  info.forEach((s, k) => {
    const range = [s.path.node.start, s.path.node.end];
    const owner = (q) => q.findParent((x) => x.isFunction() && !x.isArrowFunctionExpression());
    const outside = (fn) => !fn || fn === F || !inRange(fn.node, range);
    s.path.traverse({
      ReferencedIdentifier(q) {
        const b = q.scope.getBinding(q.node.name);
        if (!b) {
          if (q.node.name === "arguments" && outside(owner(q))) s.unsafe ||= "arguments";
          return;
        }
        if (b.scope === scope) s.refs.add(q.node.name);
        else if (b.scope.path.isProgram()) {
          if (b.path.isImportSpecifier() || b.path.isImportDefaultSpecifier() || b.path.isImportNamespaceSpecifier()) s.outer.imports.set(q.node.name, b);
          else s.outer.module.set(q.node.name, b);
        } else if (!inRange(b.identifier, range)) s.unsafe ||= "outer scope";
      },
      "AssignmentExpression|UpdateExpression"(q) {
        const target = q.isAssignmentExpression() ? q.node.left : q.node.argument;
        for (const id of Object.keys(t.getBindingIdentifiers(target))) {
          const b = q.scope.getBinding(id);
          if (b && b.scope === scope) s.assigned.add(id);
          else if (b && b.scope.path.isProgram()) s.unsafe ||= "assigns module binding";
        }
      },
      ThisExpression(q) {
        if (outside(owner(q))) s.unsafe ||= "this";
      },
      Super(q) {
        if (outside(owner(q))) s.unsafe ||= "super";
      },
      AwaitExpression(q) {
        if (!q.findParent((x) => x.isFunction() && inRange(x.node, range))) s.unsafe ||= "await";
      },
      YieldExpression() {
        s.unsafe ||= "yield";
      },
      ReturnStatement(q) {
        if (!q.findParent((x) => x.isFunction() && inRange(x.node, range))) s.unsafe ||= "return";
      },
      CallExpression(q) {
        if (hookCall(q.node)) s.hooks = true;
        if (t.isIdentifier(q.node.callee) && createdNames.has(q.node.callee.name)) s.unsafe ||= "already extracted";
      },
    });
    if (s.path.isReturnStatement()) s.unsafe ||= "return";
    if (t.isVariableDeclaration(s.path.node) || t.isFunctionDeclaration(s.path.node)) {
      /* declarations are fine */
    }
  });
  // names referenced after assignment in other statements
  return { info, scope };
}

// Scans every start point and grows the run one statement at a time. Returns the run with the
// narrowest interface (names passed in plus names handed back) for its size.
export function findChunk(D, { minChunk, maxChunk, maxWidthRatio, fnLines }) {
  maxChunk = Math.min(maxChunk, Math.floor(fnLines * 0.6));
  const { info, scope } = D;
  // first and last statement that read or assign each name
  const first = new Map(),
    last = new Map(),
    declaredAt = new Map();
  info.forEach((s, k) => {
    for (const n of [...s.refs, ...s.assigned]) {
      if (!first.has(n)) first.set(n, k);
      last.set(n, k);
    }
    for (const n of s.declared) declaredAt.set(n, k);
  });
  const isConst = (n) => scope.getBinding(n)?.constant ?? false;
  const passable = (n, i) => {
    const b = scope.getBinding(n);
    return !!b && (b.constant || stableBefore(b, info[i].path.node.start));
  };
  const kind = (n) => scope.getBinding(n)?.kind;
  let best = null;
  for (let i = 0; i < info.length; i++) {
    if (info[i].unsafe) continue;
    const declared = new Set(),
      needs = new Set(),
      assigned = new Set(),
      imports = new Map(),
      module = new Map();
    let hooks = false,
      lines = 0;
    for (let j = i; j < info.length; j++) {
      const s = info[j];
      if (s.unsafe) break;
      lines += s.lines;
      if (lines > maxChunk) break;
      s.declared.forEach((n) => declared.add(n));
      s.refs.forEach((n) => needs.add(n));
      s.assigned.forEach((n) => assigned.add(n));
      s.outer.imports.forEach((v, n) => imports.set(n, v));
      s.outer.module.forEach((v, n) => module.set(n, v));
      hooks ||= s.hooks;
      if (lines < minChunk) continue;
      let ok = true;
      const params = new Set(),
        returns = new Set();
      for (const n of needs) {
        if (declared.has(n)) continue;
        const at = declaredAt.get(n) ?? -1;
        if (kind(n) !== "param" && kind(n) !== "hoisted" && at > j) { ok = false; break; }
        if (!passable(n, i)) { ok = false; break; }
        params.add(n);
      }
      if (!ok) continue;
      for (const n of assigned) if (!declared.has(n)) { ok = false; break; }
      if (!ok) continue;
      for (const n of declared) {
        const f = first.get(n),
          l = last.get(n);
        // used by a statement before the run (f < i) or after it (l > j)
        const inside = (k) => k >= i && k <= j;
        let before = false,
          after = false;
        if (f !== undefined && f < i) before = true;
        if (l !== undefined && l > j) after = true;
        if (!before && !after) continue;
        if (!isConst(n)) { ok = false; break; }
        if (before && kind(n) === "hoisted") { ok = false; break; }
        if (before) { ok = false; break; }
        returns.add(n);
      }
      if (!ok) continue;
      const width = params.size + returns.size;
      if (width > Math.max(8, lines * maxWidthRatio) || lines - width < 30) continue;
      const score = lines / (width + 6);
      if (!best || score > best.score) best = { i, j, score, r: { params, returns, imports, module, hooks, lines }, width };
    }
  }
  return best;
}

export const topFunctions = (ast) => {
  const found = [];
  traverse(ast, {
    Program(p) {
      for (const s of p.get("body")) {
        let d = s;
        if (d.isExportNamedDeclaration() || d.isExportDefaultDeclaration()) d = d.get("declaration");
        if (d.isVariableDeclaration()) {
          const init = d.get("declarations.0.init");
          if (init && init.isFunction?.()) d = init;
        }
        if (d.isFunction?.() && t.isBlockStatement(d.node.body)) found.push(d);
      }
      p.stop();
    },
  });
  return found;
};

function nameHook(fnName, D, i, j, taken, hooks) {
  let best = null,
    size = 0;
  for (let k = i; k <= j; k++) {
    for (const n of D.info[k].declared) {
      if (PLACEHOLDER.test(n) || n.length < 6 || /^(set[A-Z])/.test(n)) continue;
      if (D.info[k].lines >= size) {
        best = n;
        size = D.info[k].lines;
      }
    }
  }
  const stem = best ? best[0].toUpperCase() + best.slice(1) : "Part";
  let name = (hooks ? "use" : "run") + fnName + stem;
  let unique = name,
    n = 2;
  while (taken.has(unique)) unique = name + n++;
  taken.add(unique);
  return unique;
}

export const format = (code) => prettier.format(code, { parser: "babel" });

export async function extractHooks(code, file, options = {}) {
  const { minFunctionLines = 400, minChunk = 80, maxChunk = 450, maxWidthRatio = 1, sameFolder = false } = options;
  const dir = path.posix.dirname(file),
    base = path.posix.basename(file, ".jsx"),
    folder = sameFolder ? "" : `${base}Hooks`;
  const created = [];
  const createdNames = new Set();
  const taken = options.taken || new Set();
  let current = await format(code);
  for (let round = 0; round < 60; round++) {
    traverse.cache.clear();
    const ast = parse(current, OPTIONS);
    traverse(ast, { Program(p) { for (const n of Object.keys(p.scope.bindings)) taken.add(n); p.stop(); } });
    const parentExports = exportMap(ast);
    let applied = false;
    const functions = topFunctions(ast).sort((a, b) => b.node.end - b.node.start - (a.node.end - a.node.start));
    for (const F of functions) {
      const fnLines = lineCount(current.slice(F.node.start, F.node.end));
      if (fnLines < minFunctionLines) continue;
      const fnName = (
        F.node.id?.name ||
        (F.parentPath.isVariableDeclarator() && F.parentPath.node.id.name) ||
        (F.parentPath.parentPath?.isVariableDeclarator() && F.parentPath.parentPath.node.id.name) ||
        "Function"
      ).replace(/^(use|run)(?=[A-Z])/, "");
      const D = describe(F, createdNames);
      D.info.forEach((s) => (s.lines = lineCount(current.slice(s.path.node.start, s.path.node.end))));
      const pick = findChunk(D, { minChunk, maxChunk, maxWidthRatio, fnLines });
      if (!pick) continue;
      const { i, j, r } = pick;
      const stmts = D.info.slice(i, j + 1).map((s) => s.path);
      const name = nameHook(fnName, D, i, j, taken, r.hooks);
      const target = path.posix.join(dir, folder, name + ".jsx");
      const analysis = { imports: r.imports, module: r.module };
      const wanted = new Set();
      const declarations = importsFor(analysis, file, target, parentExports, wanted);
      const params = propList(r.params),
        returns = propList(r.returns);
      // A hook file that is split again must get smaller: when the new hook would be nearly as long as the
      // function it leaves (its parameter list counts), the split only adds a layer of wrappers.
      if (sameFolder) {
        const size = stmts.reduce((n, s) => n + lineCount(current.slice(s.node.start, s.node.end)), 0) + params.length + returns.length + 4;
        if (size > fnLines * 0.7) continue;
      }
      const objectOf = (names) => t.objectExpression(names.map((k) => t.objectProperty(t.identifier(k), t.identifier(k), false, true)));
      const patternOf = (names) => t.objectPattern(names.map((k) => t.objectProperty(t.identifier(k), t.identifier(k), false, true)));
      const bodyStatements = stmts.map((s) => t.cloneNode(s.node, true));
      if (returns.length) bodyStatements.push(t.returnStatement(objectOf(returns)));
      const fn = t.exportNamedDeclaration(
        t.functionDeclaration(t.identifier(name), params.length ? [patternOf(params)] : [], t.blockStatement(bodyStatements)),
      );
      created.push({ file: target, code: relocate(print(t.file(t.program([...declarations, fn]))), file, target) });
      createdNames.add(name);
      const callExpr = t.callExpression(t.identifier(name), params.length ? [objectOf(params)] : []);
      const callStmt = returns.length
        ? t.variableDeclaration("const", [t.variableDeclarator(patternOf(returns), callExpr)])
        : t.expressionStatement(callExpr);
      stmts[0].replaceWith(callStmt);
      for (const s of stmts.slice(1)) s.remove();
      insertImports(ast, [
        t.importDeclaration([t.importSpecifier(t.identifier(name), t.identifier(name))], t.stringLiteral(`./${folder ? folder + "/" : ""}${name}.jsx`)),
      ]);
      addExports(ast, wanted);
      current = await format(print(ast));
      applied = true;
      break;
    }
    if (!applied) break;
  }
  return { code: created.length ? await format(pruneImports(current)) : code, created };
}

// ---------------------------------------------------------------- driver
// Splits one file, then splits the hook files it created while they are still big.
export async function extractFile(dir, rel, options = {}) {
  const full = path.join(dir, rel);
  const original = fs.readFileSync(full, "utf8");
  const stats = { sections: 0, hooks: 0, declarations: 0, skipped: {} };
  const files = [];
  const posix = rel.split(path.sep).join("/");
  const split = splitDeclarations(original);
  stats.declarations = split.changed;
  // A file an earlier pass left in the hook or section folder is a name in use: a new file of the same
  // name would replace it, and whoever imports the old one would then call the new one.
  const existing = (folder) => {
    const at = path.join(dir, path.dirname(rel), folder);
    return fs.existsSync(at) ? fs.readdirSync(at).filter((x) => x.endsWith(".jsx")).map((x) => x.slice(0, -4)) : [];
  };
  const baseName = path.basename(rel, ".jsx");
  const s = extractSections(split.code, posix, { ...options, used: new Set([...(options.used || []), ...existing(`${baseName}Sections`)]) });
  stats.sections = s.created.length;
  stats.skipped = s.skipped;
  files.push(...s.created);
  stats.taken = new Set(existing(`${baseName}Hooks`));
  const h = await extractHooks(s.code, posix, { ...options, taken: stats.taken });
  files.push(...h.created);
  stats.hooks = h.created.length;
  fs.writeFileSync(full, h.code);
  const queue = [...h.created];
  const depth = new Map(queue.map((f) => [f, 1]));
  while (queue.length) {
    const f = queue.shift();
    if (depth.get(f) >= 4) continue;
    const sub = await extractHooks(f.code, f.file, { ...options, sameFolder: true, taken: stats.taken });
    f.code = sub.code;
    for (const c of sub.created) {
      files.push(c);
      queue.push(c);
      depth.set(c, depth.get(f) + 1);
      stats.hooks++;
    }
  }
  for (const f of files) {
    const to = path.join(dir, f.file);
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.writeFileSync(to, f.code);
  }
  delete stats.taken;
  return stats;
}

// Names a file reads without declaring or importing them (browser globals, mostly).
export function globalsOf(code) {
  const found = new Set();
  const ast = parse(code, OPTIONS);
  traverse(ast, { Program(p) { Object.keys(p.scope.globals).forEach((g) => found.add(g)); p.stop(); } });
  traverse.cache.clear();
  return found;
}

// The generator prints code compactly and prettier opens it up later, so a file is measured the way it
// will finally look: formatted. Only files that already have a good share of the lines are formatted.
export async function bigFiles(dir, minLines) {
  const out = [];
  for (const f of jsxFiles(dir)) {
    const code = fs.readFileSync(path.join(dir, f), "utf8");
    if (lineCount(code) < minLines * 0.5) continue;
    if (lineCount(await format(code)) >= minLines) out.push(f);
  }
  return out;
}

export const jsxFiles = (dir) => fs.readdirSync(dir, { recursive: true }).filter((f) => f.endsWith(".jsx"));

export async function extractDir(dir, minLines = 900, options = {}) {
  const known = new Set();
  for (const f of jsxFiles(dir)) globalsOf(fs.readFileSync(path.join(dir, f), "utf8")).forEach((g) => known.add(g));
  const total = { files: 0, sections: 0, hooks: 0, declarations: 0 };
  const big = (await bigFiles(dir, minLines))
    .filter((f) => !process.env.EXTRACT_ONLY || new RegExp(process.env.EXTRACT_ONLY).test(f));
  for (const rel of big) {
    traverse.cache.clear();
    const s = await extractFile(dir, rel, options);
    if (s.sections || s.hooks || s.declarations) total.files++;
    total.sections += s.sections;
    total.hooks += s.hooks;
    total.declarations += s.declarations;
    console.log(rel, JSON.stringify(s));
  }
  // Every name a new file reads must be declared or imported there, or be a global the tree already used.
  const loose = [];
  for (const f of jsxFiles(dir)) for (const g of globalsOf(fs.readFileSync(path.join(dir, f), "utf8"))) if (!known.has(g)) loose.push(`${f}: ${g}`);
  if (loose.length) throw new Error("extract left undeclared names:\n" + loose.join("\n"));
  return total;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log("extract:", JSON.stringify(await extractDir(process.argv[2], Number(process.argv[3]) || 900, JSON.parse(process.env.EXTRACT_OPTS || "{}"))));
}
