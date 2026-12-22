// Keeps the result of a moved hook as one object instead of listing every returned name again.
//
//   node scripts/objectify.mjs <modules dir> [min file lines=1000]
//
// extract.mjs and extract-big.mjs move code out of a god component into hooks. The component
// still has to name every value such a hook returns:
//
//   const { a, b, c } = useChatComposerPart({ x, y });
//   ... a ... b ...
//   <View a={a} b={b} c={c} />
//
// For a file that is still 1000 lines or more after those passes, this pass rewrites each
// such call so the object is kept whole and uses read from it (`part.a`). Then it passes
// whole objects on: a group of `a={part.a}` attributes (or `a: part.a` properties of a hook
// argument) becomes `{...part}`.
//
// What is checked, for each rewrite:
//   - the hook is imported from a `.../<Name>Hooks/` folder, so it is generated code, and its
//     only `return` is an object literal with plain keys (no spread, no computed key);
//   - the destructured names are never assigned, and are not used as a JSX tag (those stay in
//     a small residual destructure);
//   - a bare call `a(...)` becomes `part.a(...)`, which passes `this`. When the hook can
//     observe `this`, or the returned value is imported or a member expression, it becomes
//     `(0, part.a)(...)` so the call is exactly as before;
//   - a spread only replaces a group when the receiving component or hook takes a closed
//     object pattern (no rest element, no `props`), so extra keys are ignored by it, and when
//     no other attribute or key can collide with a returned key.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import * as t from "@babel/types";
import { bigFiles, print, pascal } from "./extract.mjs";

const traverse = traverseModule.default || traverseModule;
const OPTIONS = { sourceType: "module", plugins: ["jsx"] };
const lines = (node) => node.loc.end.line - node.loc.start.line + 1;
const camel = (text) => {
  const p = pascal(text.replace(/^_+/, ""));
  return p ? p[0].toLowerCase() + p.slice(1) : p;
};
const validName = (name) => /^[A-Za-z_$][\w$]*$/.test(name);

// Reads the exported function `name` of a module: its return keys and whether its first
// parameter is a closed object pattern.
export function describeExport(code, name) {
  const ast = parse(code, OPTIONS);
  let hasThis = false;
  let fnPath = null;
  traverse(ast, {
    ThisExpression() {
      hasThis = true;
    },
    FunctionDeclaration(p) {
      if (p.node.id?.name === name && p.parentPath.isProgram() || p.node.id?.name === name && p.parentPath.isExportNamedDeclaration()) fnPath = p;
    },
    VariableDeclarator(p) {
      if (p.node.id.name === name && p.parentPath.parentPath.isExportNamedDeclaration() && t.isFunction(p.node.init)) fnPath = p.get("init");
    },
  });
  if (!fnPath) return null;
  const params = fnPath.node.params;
  let closed = params.length === 1 && t.isObjectPattern(params[0]) && !params[0].properties.some((p) => t.isRestElement(p));
  const paramNames = new Set();
  if (closed) {
    for (const p of params[0].properties) {
      if (t.isObjectProperty(p) && !p.computed && t.isIdentifier(p.key)) paramNames.add(p.key.name);
      else closed = false;
    }
    fnPath.traverse({
      Identifier(p) {
        if (p.node.name === "arguments") closed = false;
      },
    });
  }
  const returns = [];
  if (t.isBlockStatement(fnPath.node.body)) {
    fnPath.traverse({
      Function(p) {
        p.skip();
      },
      ReturnStatement(p) {
        returns.push(p);
      },
    });
  } else returns.push({ node: { argument: fnPath.node.body }, scope: fnPath.scope });
  let keys = null;
  const unsafe = new Set();
  if (returns.length === 1 && t.isObjectExpression(returns[0].node.argument)) {
    const obj = returns[0].node.argument;
    if (obj.properties.every((p) => t.isObjectProperty(p) && !p.computed && (t.isIdentifier(p.key) || t.isStringLiteral(p.key)))) {
      keys = new Map();
      for (const p of obj.properties) {
        const key = t.isIdentifier(p.key) ? p.key.name : p.key.value;
        keys.set(key, p.value);
        const v = p.value;
        let risky = hasThis;
        if (t.isIdentifier(v)) {
          const b = fnPath.scope.getBinding(v.name);
          if (!b || b.kind === "module") risky = true;
        } else if (!t.isArrowFunctionExpression(v) && !t.isFunctionExpression(v) && !t.isLiteral(v)) risky = true;
        if (risky) unsafe.add(key);
      }
    }
  }
  return { closed, paramNames, keys: keys && new Set(keys.keys()), unsafe };
}

// A hook import: local name -> { source file (posix, relative to modules dir), exported name }.
function importMap(ast, file) {
  const map = new Map();
  for (const node of ast.program.body) {
    if (!t.isImportDeclaration(node) || !node.source.value.startsWith(".")) continue;
    const target = path.posix.normalize(path.posix.join(path.posix.dirname(file), node.source.value));
    for (const s of node.specifiers) if (t.isImportSpecifier(s)) map.set(s.local.name, { file: target, name: t.isIdentifier(s.imported) ? s.imported.name : s.imported.value });
  }
  return map;
}

function uniqueName(want, taken) {
  let name = want,
    n = 2;
  if (taken.has(name)) name = `${want}Result`;
  want = name;
  while (taken.has(name)) name = `${want}${n++}`;
  taken.add(name);
  return name;
}

const isMemberOf = (node, obj, key) =>
  t.isMemberExpression(node) && !node.computed && t.isIdentifier(node.object, { name: obj }) && t.isIdentifier(node.property) && (key === undefined || node.property.name === key);

// Spread a group of `k={obj.k}` attributes, or `k: obj.k` properties, into `{...obj}`.
function spreadGroups(list, kind, objects, target) {
  let count = 0;
  if (!target || !target.closed) return 0;
  for (const [obj, info] of objects) {
    if (!info.keys || info.keys.has("key") || info.keys.has("ref") || info.keys.has("children")) continue;
    if (![...info.keys].every(validName)) continue;
    const isGroup = (item) => {
      if (kind === "jsx") return t.isJSXAttribute(item) && t.isJSXIdentifier(item.name) && t.isJSXExpressionContainer(item.value) && isMemberOf(item.value.expression, obj, item.name.name);
      return t.isObjectProperty(item) && !item.computed && t.isIdentifier(item.key) && isMemberOf(item.value, obj, item.key.name);
    };
    const group = list.filter(isGroup);
    if (group.length < 4) continue;
    const others = list.filter((x) => !group.includes(x));
    const groupNames = new Set(group.map((g) => (kind === "jsx" ? g.name.name : g.key.name)));
    // a returned key the receiver reads by name, but that this call did not pass, would start to arrive
    const leak = [...info.keys].filter((k) => !groupNames.has(k) && target.paramNames.has(k));
    if (leak.length) continue;
    const spreadOf = (x) => (kind === "jsx" ? t.isJSXSpreadAttribute(x) : t.isSpreadElement(x)) && t.isIdentifier(x.argument) && objects.get(x.argument.name);
    const nameOf = (x) => (kind === "jsx" ? (t.isJSXAttribute(x) ? x.name.name : null) : t.isObjectProperty(x) && !x.computed && t.isIdentifier(x.key) ? x.key.name : null);
    const clashes = (x) => {
      const other = spreadOf(x);
      if (other) return other.keys ? [...other.keys].some((k) => info.keys.has(k)) : true;
      const name = nameOf(x);
      return name === null || info.keys.has(name);
    };
    if (others.some(clashes)) continue;
    const at = list.indexOf(group[0]);
    const spread = kind === "jsx" ? t.jsxSpreadAttribute(t.identifier(obj)) : t.spreadElement(t.identifier(obj));
    list.splice(at, 1, spread);
    for (const g of group.slice(1)) list.splice(list.indexOf(g), 1);
    count++;
  }
  return count;
}

// `read(file)` returns the source of a module (posix path relative to the modules dir) or null.
export function objectifyCode(code, file, read, options = {}) {
  const { minFunctionLines = 300, minNames = 6 } = options;
  const ast = parse(code, OPTIONS);
  const imports = importMap(ast, file);
  const stats = { calls: 0, names: 0, kept: 0, jsxSpreads: 0, argSpreads: 0, skipped: {} };
  const skip = (why) => (stats.skipped[why] = (stats.skipped[why] || 0) + 1);
  const taken = new Set();
  traverse(ast, {
    Identifier(p) {
      taken.add(p.node.name);
    },
    JSXIdentifier(p) {
      taken.add(p.node.name);
    },
  });
  const cache = new Map();
  const describeOf = (local) => {
    const imp = imports.get(local);
    if (!imp) return null;
    const key = `${imp.file}#${imp.name}`;
    if (!cache.has(key)) {
      const src = read(imp.file);
      cache.set(key, src == null ? null : describeExport(src, imp.name));
    }
    return cache.get(key);
  };
  const hubBase = path.posix.basename(file, ".jsx");
  let touched = false;
  traverse(ast, {
    FunctionDeclaration(fnPath) {
      if (!(fnPath.parentPath.isProgram() || fnPath.parentPath.isExportNamedDeclaration())) return;
      if (lines(fnPath.node) < minFunctionLines) return;
      const objects = new Map();
      for (const stmt of fnPath.get("body.body")) {
        if (!stmt.isVariableDeclaration() || stmt.node.declarations.length !== 1) continue;
        const decl = stmt.node.declarations[0];
        if (!t.isObjectPattern(decl.id) || !t.isCallExpression(decl.init) || !t.isIdentifier(decl.init.callee)) continue;
        const calleeName = decl.init.callee.name;
        const imp = imports.get(calleeName);
        if (!imp || !/Hooks\/[^/]+\.jsx$/.test(imp.file)) continue;
        const info = describeOf(calleeName);
        if (!info || !info.keys) {
          skip("hook return is not a plain object");
          continue;
        }
        const props = decl.id.properties;
        if (props.length < minNames) {
          skip("fewer names than the minimum");
          continue;
        }
        if (!props.every((p) => t.isObjectProperty(p) && !p.computed && t.isIdentifier(p.key) && t.isIdentifier(p.value) && !t.isAssignmentPattern(p.value))) {
          skip("destructure has defaults, rest or nesting");
          continue;
        }
        // decide per name
        const plan = [];
        const residual = [];
        for (const p of props) {
          const binding = fnPath.scope.getBinding(p.value.name);
          const refs = binding ? binding.referencePaths : null;
          if (!binding || binding.identifier !== p.value || binding.constantViolations.length || !refs || refs.some((r) => !r.isIdentifier())) {
            residual.push(p);
            continue;
          }
          plan.push({ p, binding, refs });
        }
        if (plan.length < minNames) {
          skip("too many names kept");
          continue;
        }
        const want = camel(calleeName.replace(/^use/, "").replace(new RegExp(`^${hubBase}`), "")) || "hookResult";
        const obj = uniqueName(want, taken);
        for (const { p, refs } of plan) {
          const key = p.key.name;
          const bare = info.unsafe.has(key);
          for (const r of refs) {
            const parent = r.parent;
            if (t.isObjectProperty(parent) && parent.shorthand && r.key === "value") parent.shorthand = false;
            const member = t.memberExpression(t.identifier(obj), t.identifier(key));
            const callee = (t.isCallExpression(parent) || t.isOptionalCallExpression(parent) || t.isNewExpression(parent)) && r.key === "callee";
            const tag = t.isTaggedTemplateExpression(parent) && r.key === "tag";
            r.replaceWith(bare && (callee || tag) && !t.isNewExpression(parent) ? t.sequenceExpression([t.numericLiteral(0), member]) : member);
          }
          stats.names++;
        }
        const replacement = [t.variableDeclaration("const", [t.variableDeclarator(t.identifier(obj), decl.init)])];
        if (residual.length) {
          replacement.push(t.variableDeclaration("const", [t.variableDeclarator(t.objectPattern(residual), t.identifier(obj))]));
          stats.kept += residual.length;
        }
        stmt.replaceWithMultiple(replacement);
        objects.set(obj, info);
        stats.calls++;
        touched = true;
      }
      if (!objects.size) return;
      // pass whole objects on
      fnPath.traverse({
        JSXOpeningElement(p) {
          const el = p.node;
          if (!t.isJSXIdentifier(el.name)) return;
          const info = describeOf(el.name.name);
          const n = spreadGroups(el.attributes, "jsx", objects, info);
          stats.jsxSpreads += n;
        },
        CallExpression(p) {
          const c = p.node;
          if (!t.isIdentifier(c.callee) || c.arguments.length !== 1 || !t.isObjectExpression(c.arguments[0])) return;
          const info = describeOf(c.callee.name);
          const n = spreadGroups(c.arguments[0].properties, "object", objects, info);
          stats.argSpreads += n;
        },
      });
    },
  });
  if (!touched) return { code, stats };
  return { code: print(ast), stats };
}

export async function objectifyDir(dir, minLines = 1000, options = {}) {
  const total = { files: 0, calls: 0, names: 0, kept: 0, jsxSpreads: 0, argSpreads: 0 };
  const read = (f) => {
    try {
      return fs.readFileSync(path.join(dir, f), "utf8");
    } catch {
      return null;
    }
  };
  for (const rel of await bigFiles(dir, minLines)) {
    traverse.cache.clear();
    const { code, stats } = objectifyCode(read(rel), rel, read, options);
    if (stats.calls) {
      fs.writeFileSync(path.join(dir, rel), code);
      total.files++;
      for (const k of ["calls", "names", "kept", "jsxSpreads", "argSpreads"]) total[k] += stats[k];
    }
    console.log(rel, JSON.stringify(stats));
  }
  return total;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log("objectify:", JSON.stringify(await objectifyDir(process.argv[2], Number(process.argv[3]) || 1000)));
}
