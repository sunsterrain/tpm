#!/usr/bin/env node
// CommonJS module wrappers back to plain modules. The bundler kept some CommonJS sources (catalogs, model and preset
// lists, translations, a few utility modules) inside a module record:
//
//   const options = { exports: {} }, exports = options.exports;
//   options.exports = EXPR;                 // or exports.name = value; ...
//   const Name = options.exports;
//
// A person wrote `const Name = EXPR;` (or built `Name` up property by property). The pass rewrites a file only when
// the record is used in exactly that way: one top-level record, every use of it a read of `.exports` (or the one
// top-level assignment), and the `exports` alias unused once `.exports` is reassigned. Then the value is the same
// object at the same point of evaluation, so `Name`, every `NameApi` spread and every export keep their meaning.
// Anything else is left alone and counted.
//
//   node scripts/unwrap-cjs.mjs <modules dir>
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import generate from "@babel/generator";
import * as t from "@babel/types";

const traverse = traverseModule.default || traverseModule;
const gen = generate.default || generate;

const isRecord = (node) =>
  t.isObjectExpression(node) &&
  node.properties.length === 1 &&
  t.isObjectProperty(node.properties[0]) &&
  !node.properties[0].computed &&
  t.isIdentifier(node.properties[0].key, { name: "exports" }) &&
  t.isObjectExpression(node.properties[0].value) &&
  node.properties[0].value.properties.length === 0;

const isExportsRead = (node, name) =>
  t.isMemberExpression(node) &&
  !node.computed &&
  t.isIdentifier(node.object, { name }) &&
  t.isIdentifier(node.property, { name: "exports" });

const topIndex = (p) => {
  let cur = p;
  while (cur.parentPath && !cur.parentPath.isProgram()) cur = cur.parentPath;
  return cur.parentPath ? cur.key : -1;
};

export function unwrap(code) {
  if (!code.includes("exports")) return { code, changed: false };
  const ast = parse(code, { sourceType: "module", plugins: ["jsx"] });
  let program;
  traverse(ast, { Program(p) { program = p; p.stop(); } });
  const body = program.get("body");
  // The record and its alias.
  let record = null, alias = null;
  for (const stmt of body) {
    if (!stmt.isVariableDeclaration({ kind: "const" })) continue;
    for (const d of stmt.get("declarations")) {
      if (!t.isIdentifier(d.node.id)) continue;
      if (!record && isRecord(d.node.init)) record = d;
      // The alias sits beside the record: in its declaration or the statement right after it.
      else if (record && !alias && isExportsRead(d.node.init, record.node.id.name) &&
        stmt.key - record.parentPath.key <= 1) alias = d;
    }
  }
  if (!record) return { code, changed: false };
  const R = record.node.id.name;
  const rb = program.scope.getBinding(R);
  if (!rb || !rb.constant || rb.constantViolations.length) return { code, changed: false, reason: "record" };
  // Every use of the record must be `.exports`, read or assigned once at the top level.
  const reads = [], assigns = [];
  for (const ref of rb.referencePaths) {
    const m = ref.parentPath;
    if (!isExportsRead(m.node, R) || m.node.object !== ref.node) return { code, changed: false, reason: "use" };
    if (m.parentPath.isAssignmentExpression({ operator: "=" }) && m.key === "left") {
      if (!m.parentPath.parentPath.isExpressionStatement() || !m.parentPath.parentPath.parentPath.isProgram())
        return { code, changed: false, reason: "assign" };
      assigns.push(m.parentPath.parentPath);
    } else if (m === alias?.get("init")) {
      // the alias declaration itself
    } else reads.push(m);
  }
  if (assigns.length > 1) return { code, changed: false, reason: "assigns" };
  // The named declaration: `const Name = R.exports;` on its own at the top level.
  const named = reads.find(
    (m) => m.parentPath.isVariableDeclarator() && m.key === "init" && t.isIdentifier(m.parentPath.node.id) &&
      m.parentPath.parentPath.node.kind === "const" && m.parentPath.parentPath.node.declarations.length === 1 &&
      m.parentPath.parentPath.parentPath.isProgram(),
  );
  if (!named) return { code, changed: false, reason: "name" };
  const N = named.parentPath.node.id.name;
  const namedStmt = named.parentPath.parentPath;
  const ab = alias && program.scope.getBinding(alias.node.id.name);
  if (alias && (!ab || !ab.constant)) return { code, changed: false, reason: "alias" };
  const assign = assigns[0];
  if (assign) {
    // After reassignment the alias points at the old object: it must be unused, and so must the record before it.
    if (ab && ab.referencePaths.length) return { code, changed: false, reason: "alias-used" };
    const at = assign.key;
    if (reads.some((m) => topIndex(m) <= at)) return { code, changed: false, reason: "early-read" };
    if (namedStmt.key < at) return { code, changed: false, reason: "order" };
    const value = assign.node.expression.right;
    for (const m of reads) if (m !== named) m.replaceWith(t.identifier(N));
    assign.replaceWith(t.variableDeclaration("const", [t.variableDeclarator(t.identifier(N), value)]));
    namedStmt.remove();
  } else {
    // Built property by property: `Name` is the record's object from the start, the alias is the same object.
    for (const m of reads) if (m !== named) m.replaceWith(t.identifier(N));
    if (ab) for (const ref of ab.referencePaths) ref.replaceWith(t.identifier(N));
    namedStmt.remove();
    record.insertBefore(t.variableDeclarator(t.identifier(N), t.objectExpression([])));
  }
  if (alias) alias.remove();
  record.remove();
  return { code: gen(ast, { jsescOption: { minimal: true } }).code + "\n", changed: true, built: !assign };
}

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/\.(jsx?|mjs)$/.test(e.name)) out.push(p);
  }
  return out;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const dir = process.argv[2];
  const stats = { unwrapped: 0, built: 0, kept: {} };
  for (const file of walk(dir).sort()) {
    const code = fs.readFileSync(file, "utf8");
    if (!/\bexports:\s*\{\s*\}/.test(code)) continue;
    const r = unwrap(code);
    if (r.changed) {
      fs.writeFileSync(file, r.code);
      stats.unwrapped++;
      if (r.built) stats.built++;
    } else stats.kept[path.relative(dir, file)] = r.reason || "none";
  }
  console.log(`unwrap-cjs: ${stats.unwrapped} modules unwrapped (${stats.built} built by property), kept ${JSON.stringify(stats.kept)}`);
}
