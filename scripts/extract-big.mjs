// Moves three kinds of very large pieces of a module into files of their own.
//
//   node scripts/extract-big.mjs <modules dir> [min file lines=1000]
//
//   members:   a big method or arrow-function property of a class becomes a function in
//              `<File>Members/`. The class keeps a thin member that calls it with the same `this`,
//              so the member still has the same name, the same `this`, and the same async or
//              generator kind.
//   data:      a function that only returns one huge object literal is cut into ordered parts in
//              `<File>Parts/`. The function spreads the parts in the same order, so the key order
//              and the values are the same.
//   functions: a big function expression (often an immediately called one) that reads nothing
//              from the surrounding function becomes a named function in `<File>Functions/`.
// Anything that reads a local of the surrounding code, or `super`, `new.target` or `arguments`, is
// left where it is and counted.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import * as t from "@babel/types";
import { bigFiles, relocate, analyse, exportMap, importsFor, insertImports, addExports, pruneImports, print, format, lineCount, jsxFiles, globalsOf, pascal } from "./extract.mjs";

const traverse = traverseModule.default || traverseModule;
const OPTIONS = { sourceType: "module", plugins: ["jsx"] };
const lines = (node) => node.loc.end.line - node.loc.start.line + 1;
const camel = (text) => {
  const p = pascal(text.replace(/^_+/, ""));
  return p ? p[0].toLowerCase() + p.slice(1) : p;
};

// `at` is the place where the new name will be referenced. A name bound anywhere on its scope chain
// (the local that held the callback, a parameter, a variable of the enclosing function) would hide
// the import, and a wrapper like `let save = (...args) => save({...}, ...args)` would call itself.
function uniqueName(want, taken, program, at) {
  let name = want,
    n = 2;
  const hidden = (x) => program.scope.hasBinding(x) || program.scope.hasGlobal(x) || !!at?.scope.hasBinding(x) || x === "args";
  while (taken.has(name) || hidden(name)) name = `${want}${n++}`;
  taken.add(name);
  return name;
}

// Each created file: imports the new code needs, then one exported function.
function moduleFor(analysis, file, target, parentExports, wantedExports, body) {
  const imports = importsFor(analysis, file, target, parentExports, wantedExports);
  return relocate(print(t.file(t.program([...imports, ...body]))), file, target);
}

// ---------------------------------------------------------------- class members
export function extractMembers(code, file, options = {}) {
  const { minLines = 25 } = options;
  const ast = parse(code, OPTIONS);
  const dir = path.posix.dirname(file),
    folder = `${path.posix.basename(file, ".jsx")}Members`;
  const parentExports = exportMap(ast);
  const wantedExports = new Set();
  const taken = new Set();
  const created = [],
    imports = [],
    skipped = {};
  const skip = (why) => (skipped[why] = (skipped[why] || 0) + 1);
  const jobs = [];
  let program;
  traverse(ast, {
    Program(p) {
      program = p;
    },
    ClassBody(p) {
      for (const m of p.get("body")) {
        const n = m.node;
        if (n.static || n.decorators?.length || n.computed) continue;
        if (!t.isIdentifier(n.key) && !t.isStringLiteral(n.key)) continue;
        const name = t.isIdentifier(n.key) ? n.key.name : n.key.value;
        if (!/^[A-Za-z_$][\w$]*$/.test(name)) continue;
        let fn;
        if (m.isClassMethod({ kind: "method" })) fn = m;
        else if (m.isClassProperty() && (t.isArrowFunctionExpression(n.value) || t.isFunctionExpression(n.value))) fn = m.get("value");
        else continue;
        if (lines(n) < minLines) continue;
        if (t.isFunctionExpression(fn.node) && fn.node.id) continue;
        const info = analyse([fn], "members");
        if (info.unsafe) {
          skip(info.unsafe);
          continue;
        }
        if (info.locals.size) {
          skip("reads a local");
          continue;
        }
        jobs.push({ m, fn, name, info });
      }
    },
  });
  for (const { m, fn, name, info } of jobs) {
    const impl = uniqueName(camel(name) || "member", taken, program, fn);
    const f = fn.node;
    const target = `${dir}/${folder}/${impl}.jsx`;
    const body = t.isBlockStatement(f.body) ? f.body : t.blockStatement([t.returnStatement(f.body)]);
    const decl = t.functionDeclaration(t.identifier(impl), f.params, body, !!f.generator, !!f.async);
    decl.leadingComments = null;
    const simple = f.params.every((x) => t.isIdentifier(x));
    const params = simple ? f.params.map((x) => t.identifier(x.name)) : [t.restElement(t.identifier("args"))];
    const spread = simple ? f.params.map((x) => t.identifier(x.name)) : [t.spreadElement(t.identifier("args"))];
    const call = t.callExpression(t.memberExpression(t.identifier(impl), t.identifier("call")), [t.thisExpression(), ...spread]);
    if (f.generator || m.isClassMethod()) {
      // a generator cannot be an arrow, so the member becomes a method that hands over to the function
      const inner = f.generator ? t.yieldExpression(call, true) : call;
      m.replaceWith(t.classMethod("method", t.cloneNode(m.node.key), params, t.blockStatement([t.returnStatement(inner)]), false, false, !!f.generator, false));
      if (f.async) m.node.async = true;
    } else {
      m.node.value = t.arrowFunctionExpression(params, call);
    }
    created.push({ file: target, code: moduleFor(info, file, target, parentExports, wantedExports, [t.exportNamedDeclaration(decl, [])]) });
    imports.push(t.importDeclaration([t.importSpecifier(t.identifier(impl), t.identifier(impl))], t.stringLiteral(`./${folder}/${impl}.jsx`)));
  }
  if (!created.length) return { code, created, skipped };
  insertImports(ast, imports);
  addExports(ast, wantedExports);
  return { code: pruneImports(print(ast)), created, skipped };
}

// ---------------------------------------------------------------- big object literals
export function extractData(code, file, options = {}) {
  const { minLines = 600, partLines = 450 } = options;
  const ast = parse(code, OPTIONS);
  const dir = path.posix.dirname(file),
    folder = `${path.posix.basename(file, ".jsx")}Parts`;
  const parentExports = exportMap(ast);
  const wantedExports = new Set();
  const created = [],
    imports = [],
    skipped = {};
  let program;
  traverse(ast, {
    Program(p) {
      program = p;
    },
    ReturnStatement(p) {
      const arg = p.get("argument");
      const fn = p.getFunctionParent();
      if (!arg.isObjectExpression() || !fn || !fn.parentPath.isProgram() && !fn.parentPath.isExportNamedDeclaration()) return;
      if (lines(arg.node) < minLines) return;
      const fnName = fn.node.id?.name;
      if (!fnName) return;
      const stem = camel(fnName.replace(/^(create|get|build|make)(?=[A-Z])/, "")) || "data";
      // group neighbouring properties into parts
      const props = arg.get("properties");
      const groups = [];
      let current = [],
        size = 0;
      for (const prop of props) {
        const plain = prop.isObjectProperty() && !prop.node.computed;
        if (!plain) {
          if (current.length) groups.push(current);
          current = [];
          size = 0;
          groups.push([prop]);
          continue;
        }
        const l = lines(prop.node);
        if (current.length && size + l > partLines) {
          groups.push(current);
          current = [];
          size = 0;
        }
        current.push(prop);
        size += l;
      }
      if (current.length) groups.push(current);
      const result = [];
      const plan = [];
      let ok = true,
        number = 0;
      for (const g of groups) {
        if (g.length === 1 && !g[0].isObjectProperty()) {
          result.push(g[0].node);
          continue;
        }
        const info = analyse(g, "data");
        if (info.unsafe || info.locals.size) {
          skipped[info.unsafe || "reads a local"] = (skipped[info.unsafe || "reads a local"] || 0) + 1;
          ok = false;
          break;
        }
        number++;
        const name = `${stem}Part${number}`;
        plan.push({ g, name, info });
        result.push(t.spreadElement(t.callExpression(t.identifier(name), [])));
      }
      if (!ok || !plan.length) return;
      for (const { g, name, info } of plan) {
        const target = `${dir}/${folder}/${name}.jsx`;
        const decl = t.functionDeclaration(t.identifier(name), [], t.blockStatement([t.returnStatement(t.objectExpression(g.map((x) => x.node)))]));
        created.push({ file: target, code: moduleFor(info, file, target, parentExports, wantedExports, [t.exportNamedDeclaration(decl, [])]) });
        imports.push(t.importDeclaration([t.importSpecifier(t.identifier(name), t.identifier(name))], t.stringLiteral(`./${folder}/${name}.jsx`)));
      }
      arg.node.properties = result;
      p.stop();
    },
  });
  void program;
  if (!created.length) return { code, created, skipped };
  insertImports(ast, imports);
  addExports(ast, wantedExports);
  return { code: pruneImports(print(ast)), created, skipped };
}

// ---------------------------------------------------------------- big nested functions
export function extractFunctions(code, file, options = {}) {
  const { minLines = 300 } = options;
  const ast = parse(code, OPTIONS);
  const dir = path.posix.dirname(file),
    folder = `${path.posix.basename(file, ".jsx")}Functions`;
  const parentExports = exportMap(ast);
  const wantedExports = new Set();
  const taken = new Set();
  const created = [],
    imports = [],
    skipped = {};
  const jobs = [];
  let program;
  traverse(ast, {
    Program(p) {
      program = p;
    },
    "FunctionExpression|ArrowFunctionExpression"(p) {
      if (lines(p.node) < minLines || !p.getFunctionParent()) return;
      if (p.node.id) return;
      const info = analyse([p], "functions");
      if (info.unsafe || info.locals.size) {
        const why = info.unsafe || "reads a local";
        skipped[why] = (skipped[why] || 0) + 1;
        return;
      }
      jobs.push({ p, info });
      p.skip();
    },
  });
  const owner = (p) => p.findParent((x) => x.isFunction() && x.node.id)?.node.id.name || path.posix.basename(file, ".jsx");
  for (const { p, info } of jobs) {
    const css = p.node.body && /\{\s*[\w-]+\s*:/.test(code.slice(p.node.start, p.node.end).slice(-400)) && code.slice(p.node.start, p.node.end).includes("`");
    const want = (css ? "build" : "run") + pascal(owner(p)).replace(/^(Use)/, "") + (css ? "Css" : "Block");
    const name = uniqueName(want[0].toLowerCase() + want.slice(1), taken, program, p.parentPath);
    const f = p.node;
    const target = `${dir}/${folder}/${name}.jsx`;
    const body = t.isBlockStatement(f.body) ? f.body : t.blockStatement([t.returnStatement(f.body)]);
    const decl = t.functionDeclaration(t.identifier(name), f.params, body, !!f.generator, !!f.async);
    created.push({ file: target, code: moduleFor(info, file, target, parentExports, wantedExports, [t.exportNamedDeclaration(decl, [])]) });
    imports.push(t.importDeclaration([t.importSpecifier(t.identifier(name), t.identifier(name))], t.stringLiteral(`./${folder}/${name}.jsx`)));
    p.replaceWith(t.identifier(name));
  }
  if (!created.length) return { code, created, skipped };
  insertImports(ast, imports);
  addExports(ast, wantedExports);
  return { code: pruneImports(print(ast)), created, skipped };
}

// ---------------------------------------------------------------- top-level functions of a hub
// A function declaration (or a `const` holding a function) at the top of a very large module moves to a
// file of its own. Nothing runs when it is created, so when it is created does not matter. It reads
// the names that stay behind through an import from the old file, which are live bindings.
export function extractTopFunctions(code, file, options = {}) {
  const { minLines = 5, exists = () => false } = options;
  const ast = parse(code, OPTIONS);
  const dir = path.posix.dirname(file),
    folder = `${path.posix.basename(file, ".jsx")}Parts`;
  const parentExports = exportMap(ast);
  const wantedExports = new Set();
  const created = [],
    imports = [],
    skipped = {};
  const skip = (why) => (skipped[why] = (skipped[why] || 0) + 1);
  const isFn = (n) =>
    t.isFunction(n) ||
    (t.isCallExpression(n) && n.arguments.length === 1 && t.isFunction(n.arguments[0]) && /^(memo|forwardRef)$/.test(n.callee.name || n.callee.property?.name || ""));
  // Data made only of literals, arrays, objects, markup, functions and imported values.
  const pureData = (n, scope) => {
    if (!n) return true;
    if (t.isFunction(n) || t.isJSXElement(n) || t.isStringLiteral(n) || t.isNumericLiteral(n) || t.isBooleanLiteral(n) || t.isNullLiteral(n) || t.isRegExpLiteral(n)) return true;
    if (t.isTemplateLiteral(n)) return n.expressions.length === 0;
    if (t.isUnaryExpression(n)) return n.operator !== "delete" && pureData(n.argument, scope);
    if (t.isIdentifier(n)) return !!scope.getBinding(n.name)?.path.isImportSpecifier?.() || !!scope.getBinding(n.name)?.path.isImportDefaultSpecifier?.();
    if (t.isArrayExpression(n)) return n.elements.every((e) => e && !t.isSpreadElement(e) && pureData(e, scope));
    if (t.isObjectExpression(n)) return n.properties.every((x) => (t.isObjectProperty(x) && !x.computed && pureData(x.value, scope)) || (t.isObjectMethod(x) && !x.computed));
    return false;
  };
  const jobs = [];
  traverse(ast, {
    Program(p) {
      for (const st of p.get("body")) {
        const n = st.node;
        let name, fnNode;
        if (t.isFunctionDeclaration(n) && n.id) {
          name = n.id.name;
          fnNode = n;
        } else if (t.isVariableDeclaration(n) && n.declarations.length === 1 && t.isIdentifier(n.declarations[0].id) && (isFn(n.declarations[0].init) || (options.data !== false && pureData(n.declarations[0].init, p.scope) && !t.isIdentifier(n.declarations[0].init)))) {
          name = n.declarations[0].id.name;
          fnNode = n.declarations[0].init;
        } else continue;
        if (lines(n) < minLines) continue;
        const b = p.scope.getBinding(name);
        if (!b || !b.constant) {
          skip("reassigned");
          continue;
        }
        const info = analyse([st], "functions");
        if (info.unsafe) {
          skip(info.unsafe);
          continue;
        }
        let hasEval = false;
        st.traverse({ CallExpression(q) { if (t.isIdentifier(q.node.callee, { name: "eval" })) hasEval = true; } });
        if (hasEval) {
          skip("eval");
          continue;
        }
        void fnNode;
        jobs.push({ st, name, info });
      }
      p.stop();
    },
  });
  const moved = new Set(jobs.map((j) => j.name));
  const folderFor = (name) => (/^use[A-Z]/.test(name) ? "hooks" : /^[A-Z]/.test(name) ? "views" : "helpers");
  const dataNames = new Set(jobs.filter((j) => t.isVariableDeclaration(j.st.node) && !isFn(j.st.node.declarations[0].init)).map((j) => j.name));
  const targets = new Map();
  for (const j of jobs) targets.set(j.name, `${dir}/${folder}/${dataNames.has(j.name) ? "data" : folderFor(j.name)}/${j.name}.jsx`);
  for (const [name, target] of [...targets]) if (exists(target)) {
    targets.delete(name);
    moved.delete(name);
    skip("file exists");
  }
  const rel = (from, to) => {
    const r = path.posix.relative(path.posix.dirname(from), to);
    return r.startsWith(".") ? r : "./" + r;
  };
  for (const { st, name, info } of jobs) {
    if (!targets.has(name)) continue;
    const target = targets.get(name);
    // a name that moves too is imported from its own new file, the rest from the old file
    const siblings = [...info.module.keys()].filter((k) => moved.has(k) && k !== name);
    for (const k of siblings) info.module.delete(k);
    if (info.module.has(name)) info.module.delete(name);
    const extra = siblings.map((k) => t.importDeclaration([t.importSpecifier(t.identifier(k), t.identifier(k))], t.stringLiteral(rel(target, targets.get(k)))));
    const body = t.isExportNamedDeclaration(st.node) ? st.node.declaration : st.node;
    const decl = t.isFunctionDeclaration(body) ? t.exportNamedDeclaration(body, []) : t.exportNamedDeclaration(body, []);
    const imps = importsFor(info, file, target, parentExports, wantedExports);
    created.push({ file: target, code: relocate(print(t.file(t.program([...imps, ...extra, decl]))), file, target) });
    imports.push(t.importDeclaration([t.importSpecifier(t.identifier(name), t.identifier(name))], t.stringLiteral(rel(file, target))));
    st.remove();
  }
  if (!created.length) return { code, created, skipped };
  insertImports(ast, imports);
  addExports(ast, wantedExports);
  return { code: pruneImports(print(ast)), created, skipped };
}

// ---------------------------------------------------------------- re-export block of a hub
// A long run of `export { a } from "x"` lines moves to one file that the old file re-exports with
// `export *`. The run is contiguous, so the modules are still requested in the same order.
export function extractReExports(code, file, options = {}) {
  const { minStatements = 20 } = options;
  const ast = parse(code, OPTIONS);
  const dir = path.posix.dirname(file),
    base = path.posix.basename(file, ".jsx"),
    folder = `${base}Parts`;
  const body = ast.program.body;
  const local = new Set();
  for (const st of body) {
    if (t.isExportNamedDeclaration(st) && !st.source) {
      if (st.declaration) Object.keys(t.getBindingIdentifiers(st.declaration)).forEach((k) => local.add(k));
      for (const sp of st.specifiers) local.add(sp.exported.name || sp.exported.value);
    }
  }
  const isRe = (st) => t.isExportNamedDeclaration(st) && st.source && st.specifiers.every((sp) => t.isExportSpecifier(sp));
  let best = null,
    start = -1;
  for (let i = 0; i <= body.length; i++) {
    if (i < body.length && isRe(body[i])) {
      if (start < 0) start = i;
    } else if (start >= 0) {
      if (i - start >= minStatements && (!best || i - start > best[1] - best[0])) best = [start, i];
      start = -1;
    }
  }
  if (!best) return { code, created: [], skipped: {} };
  const run = body.slice(best[0], best[1]);
  const names = run.flatMap((st) => st.specifiers.map((sp) => sp.exported.name || sp.exported.value));
  if (names.some((n) => local.has(n)) || new Set(names).size !== names.length) return { code, created: [], skipped: { "re-export name clash": 1 } };
  if (body.some((st) => t.isExportAllDeclaration(st))) return { code, created: [], skipped: { "another export *": 1 } };
  const target = `${dir}/${folder}/${base}ReExports.jsx`;
  const rewritten = run.map((st) => {
    const copy = t.cloneNode(st);
    let source = copy.source.value;
    if (source.startsWith(".")) {
      source = path.posix.relative(path.posix.dirname(target), path.posix.join(dir, source));
      if (!source.startsWith(".")) source = "./" + source;
      copy.source = t.stringLiteral(source);
    }
    return copy;
  });
  const star = t.exportAllDeclaration(t.stringLiteral(`./${folder}/${base}ReExports.jsx`));
  body.splice(best[0], run.length, star);
  return { code: print(ast), created: [{ file: target, code: print(t.file(t.program(rewritten))) }], skipped: {} };
}

// ---------------------------------------------------------------- handlers of a huge component
// A big callback inside a very large function (a `useCallback` body, an effect, an event handler)
// becomes a function in `<File>Handlers/`. It receives the variables it reads in one object, and the
// component keeps a thin arrow function that builds that object when the callback is called, so it
// reads the same current values as the closure did. Only variables that are never reassigned qualify.
const PLACEHOLDER_NAME =
  /^(value|callback|helper|items|matches|isMissing|ref|state|text|options|content|message|query|result|id|index|key|data|handler|effect|flag|item|list|map|fn|cb|temp)\d*$/;
const KINDS = { useCallback: "Callback", useEffect: "Effect", useLayoutEffect: "LayoutEffect", useMemo: "Memo", MountEffectHook: "MountEffect" };
export function extractHandlers(code, file, options = {}) {
  const { minLines = 35, bigFunction = 400 } = options;
  const ast = parse(code, OPTIONS);
  const dir = path.posix.dirname(file),
    folder = `${path.posix.basename(file, ".jsx")}Handlers`;
  const parentExports = exportMap(ast);
  const wantedExports = new Set();
  const taken = new Set();
  const created = [],
    imports = [],
    skipped = {};
  const skip = (why) => (skipped[why] = (skipped[why] || 0) + 1);
  const jobs = [];
  let program;
  traverse(ast, {
    Program(p) {
      program = p;
    },
    "FunctionExpression|ArrowFunctionExpression"(p) {
      if (lines(p.node) < minLines || p.node.generator || p.node.id) return;
      const host = p.getFunctionParent();
      if (!host || lines(host.node) < bigFunction) return;
      // only callbacks that sit directly in the big function, not in another function of it
      if (!(host.parentPath.isProgram() || host.parentPath.isExportNamedDeclaration())) return;
      let usesThis = false;
      if (p.isFunctionExpression()) p.traverse({ "ThisExpression|Super|MetaProperty"(q) { usesThis = true; q.stop(); } });
      if (usesThis) return skip("this");
      const info = analyse([p], "functions");
      if (info.unsafe) return skip(info.unsafe);
      for (const [, b] of info.locals) if (!b.constant) return skip("reassigned local");
      jobs.push({ p, info, host });
      p.skip();
    },
  });
  for (const { p, info, host } of jobs) {
    const parent = p.parentPath;
    const hostName = host.node.id?.name || path.posix.basename(file, ".jsx");
    const own = parent.isVariableDeclarator() && t.isIdentifier(parent.node.id) ? parent.node.id.name : null;
    const callee = parent.isCallExpression() ? parent.node.callee.name || parent.node.callee.property?.name : null;
    const want = own && !PLACEHOLDER_NAME.test(own) ? own : `${camel(hostName)}${KINDS[callee] || "Handler"}`;
    const name = uniqueName(camel(want), taken, program, p);
    const f = p.node;
    const target = `${dir}/${folder}/${name}.jsx`;
    const locals = [...info.locals.keys()].sort();
    const body = t.isBlockStatement(f.body) ? f.body : t.blockStatement([t.returnStatement(f.body)]);
    const first = t.objectPattern(locals.map((k) => t.objectProperty(t.identifier(k), t.identifier(k), false, true)));
    const decl = t.functionDeclaration(t.identifier(name), locals.length ? [first, ...f.params] : f.params, body, false, !!f.async);
    const simple = f.params.every((x) => t.isIdentifier(x));
    const wrapParams = simple ? f.params.map((x) => t.identifier(x.name)) : [t.restElement(t.identifier("args"))];
    const passed = simple ? f.params.map((x) => t.identifier(x.name)) : [t.spreadElement(t.identifier("args"))];
    const object = t.objectExpression(locals.map((k) => t.objectProperty(t.identifier(k), t.identifier(k), false, true)));
    const call = t.callExpression(t.identifier(name), locals.length ? [object, ...passed] : passed);
    created.push({ file: target, code: moduleFor(info, file, target, parentExports, wantedExports, [t.exportNamedDeclaration(decl, [])]) });
    imports.push(t.importDeclaration([t.importSpecifier(t.identifier(name), t.identifier(name))], t.stringLiteral(`./${folder}/${name}.jsx`)));
    p.replaceWith(t.arrowFunctionExpression(wrapParams, call, !!f.async && false));
  }
  if (!created.length) return { code, created, skipped };
  insertImports(ast, imports);
  addExports(ast, wantedExports);
  return { code: pruneImports(print(ast)), created, skipped };
}

// ---------------------------------------------------------------- driver
export async function extractBigFile(dir, rel, options = {}) {
  const posix = rel.split(path.sep).join("/");
  const full = path.join(dir, rel);
  let code = fs.readFileSync(full, "utf8");
  const stats = { members: 0, data: 0, functions: 0, skipped: {} };
  const files = [];
  const hub = lineCount(await format(code)) >= (options.hubLines ?? 1500);
  const exists = (f) => fs.existsSync(path.join(dir, f));
  stats.topFunctions = 0;
  stats.handlers = 0;
  stats.reExports = 0;
  for (const [kind, run] of [
    ["members", extractMembers],
    ["data", extractData],
    ["functions", extractFunctions],
    ["handlers", extractHandlers],
    ...(hub ? [["topFunctions", extractTopFunctions], ["reExports", extractReExports]] : []),
  ]) {
    const r = run(code, posix, { exists, ...(options[kind] || {}) });
    code = r.code;
    stats[kind] = r.created.length;
    for (const [why, n] of Object.entries(r.skipped)) stats.skipped[`${kind}: ${why}`] = n;
    files.push(...r.created);
  }
  if (!files.length) return stats;
  fs.writeFileSync(full, await format(code));
  for (const f of files) {
    const to = path.join(dir, f.file);
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.writeFileSync(to, await format(f.code));
  }
  return stats;
}

export async function extractBigDir(dir, minLines = 1000, options = {}) {
  const known = new Set();
  for (const f of jsxFiles(dir)) globalsOf(fs.readFileSync(path.join(dir, f), "utf8")).forEach((g) => known.add(g));
  const total = { files: 0, members: 0, data: 0, functions: 0, topFunctions: 0, reExports: 0, handlers: 0 };
  const big = await bigFiles(dir, minLines);
  for (const rel of big) {
    traverse.cache.clear();
    const s = await extractBigFile(dir, rel, options);
    if (s.members || s.data || s.functions || s.handlers || s.topFunctions || s.reExports) total.files++;
    total.topFunctions += s.topFunctions;
    total.handlers += s.handlers;
    total.reExports += s.reExports;
    total.members += s.members;
    total.data += s.data;
    total.functions += s.functions;
    console.log(rel, JSON.stringify(s));
  }
  const loose = [];
  for (const f of jsxFiles(dir)) for (const g of globalsOf(fs.readFileSync(path.join(dir, f), "utf8"))) if (!known.has(g)) loose.push(`${f}: ${g}`);
  if (loose.length) throw new Error("extract-big left undeclared names:\n" + loose.join("\n"));
  return total;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log("extract-big:", JSON.stringify(await extractBigDir(process.argv[2], Number(process.argv[3]) || 1000, JSON.parse(process.env.EXTRACT_OPTS || "{}"))));
}
