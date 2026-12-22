// Turns the bundler's detached calls on our own modules, `(0, Api.member)(x)`, into `Api.member(x)`.
// The detached form calls the function without `this`; the plain form passes `Api`. They mean the same only when the
// function never reads `this`, so each member is followed to its definition first. What cannot be proven is left alone.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import generate from "@babel/generator";
import * as t from "@babel/types";

const traverse = traverseModule.default || traverseModule;
const gen = generate.default || generate;
// Package exports known to be plain functions.
const PLAIN = new Set(["@lingui/react:useLingui"]);
const PURE_THIS = (fnPath) => {
  if (fnPath.isArrowFunctionExpression()) return true;
  let clean = true;
  fnPath.traverse({
    ThisExpression: () => void (clean = false),
    MetaProperty: () => void (clean = false),
    // A sloppy `eval` could read `this`.
    Identifier: (p) => void (p.node.name === "eval" && (clean = false)),
    Function(p) {
      if (!p.isArrowFunctionExpression()) p.skip();
    },
  });
  return clean;
};

// `let Api; … Api = {…};`: declared empty, then given its value by one statement at the top level of the module.
const assignedOnce = (b) => {
  const [v, ...more] = b.constantViolations;
  if (more.length || !b.path.isVariableDeclarator() || b.path.node.init || !v?.isAssignmentExpression({ operator: "=" })) return null;
  return t.isIdentifier(v.node.left) && v.parentPath.isExpressionStatement() && v.parentPath.parentPath.isProgram() ? v.get("right") : null;
};

export function createResolver(dir) {
  const cache = new Map();
  const load = (rel) => {
    if (!cache.has(rel)) {
      let program = null;
      const file = path.join(dir, rel);
      const source = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : null;
      if (source !== null) traverse(parse(source, { sourceType: "module", plugins: ["jsx"] }), { Program: (p) => void ((program = p), p.stop()) });
      cache.set(rel, program && { program, source, rel });
    }
    return cache.get(rel);
  };
  // What an export of a module is: a path in that module, with the module.
  const exported = (rel, name, depth) => {
    const mod = depth > 0 && load(rel);
    if (!mod) return null;
    for (const s of mod.program.get("body")) {
      if (name === "default" && s.isExportDefaultDeclaration()) return follow(s.get("declaration"), mod, depth - 1);
      if (!s.isExportNamedDeclaration()) continue;
      const d = s.get("declaration");
      if (d.isFunctionDeclaration() && d.node.id.name === name) return { path: d, mod };
      if (d.isVariableDeclaration()) for (const v of d.get("declarations")) if (t.isIdentifier(v.node.id, { name })) return follow(v.get("id"), mod, depth - 1);
      for (const x of s.get("specifiers")) {
        if ((x.node.exported?.name ?? x.node.exported?.value) !== name) continue;
        if (!s.node.source) return follow(x.get("local"), mod, depth - 1);
        return s.node.source.value.startsWith(".") ? exported(path.posix.join(path.posix.dirname(rel), s.node.source.value), x.node.local.name, depth - 1) : null;
      }
    }
    return null;
  };
  // Follows identifiers and member reads to the function or object they stand for.
  const follow = (p, mod, depth) => {
    if (depth <= 0 || !p?.node) return null;
    if (p.isIdentifier()) {
      const b = p.scope.getBinding(p.node.name);
      // Imports cannot be reassigned, and Babel does not mark them constant.
      if (!b) return null;
      const once = b.kind !== "module" && !b.constant ? assignedOnce(b) : null;
      if (once) return follow(once, mod, depth - 1);
      if (b.kind !== "module" && !b.constant) return null;
      if (b.path.isFunctionDeclaration()) return { path: b.path, mod };
      if (b.path.isVariableDeclarator() && t.isIdentifier(b.path.node.id)) return follow(b.path.get("init"), mod, depth - 1);
      if (b.kind !== "module") return null;
      const src = b.path.parent.source.value;
      const name = b.path.isImportDefaultSpecifier() ? "default" : b.path.isImportSpecifier() ? (b.path.node.imported.name ?? b.path.node.imported.value) : null;
      if (!name) return null;
      if (!src.startsWith(".")) return PLAIN.has(`${src}:${name}`) ? { plain: true } : null;
      return exported(path.posix.join(path.posix.dirname(mod.rel), src), name, depth - 1);
    }
    if (p.isMemberExpression() && !p.node.computed) {
      const o = follow(p.get("object"), mod, depth - 1);
      return o?.path?.isObjectExpression() ? member(o, p.node.property.name, depth - 1) : null;
    }
    return p.isFunction() || p.isObjectExpression() ? { path: p, mod } : null;
  };
  const member = ({ path: obj, mod }, name, depth) => {
    // A module that assigns the member anywhere may have replaced it.
    if (new RegExp(`\\.${name.replace(/\$/g, "\\$")}\\s*=[^=]`).test(mod.source)) return null;
    for (const p of obj.get("properties").reverse()) {
      if (p.isSpreadElement()) {
        const o = follow(p.get("argument"), mod, depth - 1);
        if (!o?.path?.isObjectExpression()) return null;
        const hit = member(o, name, depth - 1);
        if (hit) return hit;
        continue;
      }
      if (p.node.computed) return null;
      if ((p.node.key.name ?? p.node.key.value) !== name) continue;
      if (p.isObjectProperty()) return follow(p.get("value"), mod, depth - 1);
      if (p.node.kind === "method") return { path: p, mod };
      const body = p.node.kind === "get" ? p.get("body.body") : [];
      return body.length === 1 && body[0].isReturnStatement() ? follow(body[0].get("argument"), mod, depth - 1) : null;
    }
    return null;
  };
  // `callee` is the `Api.member` path of a call in module `rel`; `Api` may be an import or a constant renaming one.
  return (rel, callee, source) => {
    const mod = { rel, source };
    const name = callee.node.property.name;
    const b = callee.scope.getBinding(callee.node.object.name);
    let hit;
    if (b.path.isImportNamespaceSpecifier()) {
      const src = b.path.parent.source.value;
      hit = src.startsWith(".") ? exported(path.posix.join(path.posix.dirname(rel), src), name, 24) : null;
    } else {
      const o = follow(callee.get("object"), mod, 24);
      hit = o?.path?.isObjectExpression() ? member(o, name, 24) : null;
    }
    return Boolean(hit && (hit.plain || (hit.path.isFunction() && PURE_THIS(hit.path))));
  };
}

export function localCallsFile(code, rel, resolve) {
  const stats = { calls: 0, left: [] };
  if (!/\(0,\s*[\w$]+\.[\w$]+\)\(|\(\(\.\.\.[\w$]+\) =>/.test(code)) return { code, stats };
  const ast = parse(code, { sourceType: "module", plugins: ["jsx"] });
  traverse(ast, {
    CallExpression(p) {
      const s = p.node.callee;
      // `((...args) => f(...args))(a)` -> `f(a)`, for a function the module declares or imports.
      if (t.isArrowFunctionExpression(s) && !s.async && s.params.length === 1 && t.isRestElement(s.params[0]) && t.isCallExpression(s.body)) {
        const { callee, arguments: list } = s.body;
        const passed = list.length === 1 && t.isSpreadElement(list[0]) && t.isIdentifier(list[0].argument, { name: s.params[0].argument.name });
        if (!passed || !t.isIdentifier(callee) || callee.name === s.params[0].argument.name) return;
        const b = p.scope.getBinding(callee.name);
        if (b?.kind !== "module" && b?.kind !== "hoisted") return;
        p.node.callee = callee;
        stats.calls++;
        return;
      }
      if (!t.isSequenceExpression(s) || s.expressions.length !== 2 || !t.isNumericLiteral(s.expressions[0], { value: 0 })) return;
      const m = s.expressions[1];
      if (!t.isMemberExpression(m) || m.computed || !t.isIdentifier(m.object)) return;
      const b = p.scope.getBinding(m.object.name);
      if (!b) return;
      if (!resolve(rel, p.get("callee.expressions.1"), code)) return void stats.left.push(`${m.object.name}.${m.property.name}`);
      p.node.callee = m;
      stats.calls++;
    },
  });
  return { code: stats.calls ? gen(ast, { jsescOption: { minimal: true } }, code).code + "\n" : code, stats };
}

function files(dir, base = dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) files(p, base, out);
    else if (/\.jsx?$/.test(e.name)) out.push(path.relative(base, p).split(path.sep).join("/"));
  }
  return out;
}

export function run(dir) {
  const resolve = createResolver(dir);
  const total = { files: 0, calls: 0, left: {} };
  for (const rel of files(dir)) {
    const file = path.join(dir, rel);
    const code = fs.readFileSync(file, "utf8");
    const r = localCallsFile(code, rel, resolve);
    total.calls += r.stats.calls;
    for (const n of r.stats.left) total.left[n] = (total.left[n] || 0) + 1;
    if (r.code === code) continue;
    total.files++;
    fs.writeFileSync(file, r.code);
  }
  return total;
}

if (import.meta.url === pathToFileURL(process.argv[1] || "").href) {
  const dir = process.argv[2];
  if (!dir) throw new Error("usage: local-calls.mjs <modules dir>");
  console.log(JSON.stringify({ localCalls: run(dir) }));
}
