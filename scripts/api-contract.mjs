// Object-level API contract audit.
// An "export table" is a module-level object literal assigned to a binding that
// the module exports (Turbopack's `X = { get a() {...} }` getter tables). Every
// binding that reaches such a table (import, constant `var y = x` alias, local
// or cross-module re-export) is followed, and every static property access on it
// (normal, optional, string-computed, destructured) must name a key the table
// really has. Unknown, dynamic or mutated tables are skipped, never guessed.
import fs from "node:fs";
import path from "node:path";
import { parse } from "@babel/parser";
import traverse from "@babel/traverse";
import * as t from "@babel/types";

const walk = traverse.default;
const PROTO = new Set(Object.getOwnPropertyNames(Object.prototype));
const keyName = (k, computed) =>
  !computed && k.type === "Identifier" ? k.name : k.type === "StringLiteral" ? k.value : k.type === "NumericLiteral" ? String(k.value) : null;
const exportedName = (s) => s.exported?.name ?? s.exported?.value;

// Collect the keys of a plain object literal; null when not fully static.
function staticKeys(obj) {
  const keys = new Set();
  for (const p of obj.properties) {
    if (p.type === "SpreadElement") return null;
    const k = keyName(p.key, p.computed);
    if (k == null) return null;
    keys.add(k);
  }
  return keys;
}

export function auditContracts(dir, files, resolveLocal, onAccess) {
  const errors = [];
  const info = { tables: 0, tableBindings: 0, checkedAccesses: 0 };
  const mods = new Map(); // file -> { ast, program, exportsLocal: Map(exported -> local), reExports: Map(exported -> {spec, name}), stars: [spec] }
  for (const f of files) {
    let ast;
    try {
      ast = parse(fs.readFileSync(path.join(dir, f), "utf8"), { sourceType: "module", plugins: f.endsWith(".ts") ? ["typescript"] : ["jsx", ...(f.endsWith(".tsx") ? ["typescript"] : [])] });
    } catch {
      continue; // check-tree already reports parse errors
    }
    const m = { ast, program: null, exportsLocal: new Map(), reExports: new Map(), stars: [], tables: new Map() };
    walk(ast, { Program(p) { m.program = p; } });
    for (const node of ast.program.body) {
      if (node.type === "ExportNamedDeclaration") {
        for (const s of node.specifiers) {
          if (s.type !== "ExportSpecifier") continue;
          if (node.source) m.reExports.set(exportedName(s), { spec: node.source.value, name: s.local.name ?? s.local.value });
          else m.exportsLocal.set(exportedName(s), s.local.name);
        }
        const d = node.declaration;
        if (d?.id) m.exportsLocal.set(d.id.name, d.id.name);
        for (const x of d?.declarations || []) if (x.id.type === "Identifier") m.exportsLocal.set(x.id.name, x.id.name);
      } else if (node.type === "ExportAllDeclaration" && !node.exported) m.stars.push(node.source.value);
    }
    // Tables: a module-scope binding whose only value is one static object literal with a getter.
    for (const [name, b] of Object.entries(m.program.scope.bindings)) {
      const values = [];
      if (b.path.isVariableDeclarator() && b.path.node.init) values.push(b.path.node.init);
      let dynamic = false;
      for (const v of b.constantViolations) {
        if (v.isAssignmentExpression({ operator: "=" }) && v.node.left.type === "Identifier") values.push(v.node.right);
        else dynamic = true;
      }
      if (dynamic || values.length !== 1 || values[0].type !== "ObjectExpression") continue;
      if (!values[0].properties.some((p) => p.type === "ObjectMethod" && p.kind === "get")) continue;
      const keys = staticKeys(values[0]);
      if (!keys) continue;
      // Writes such as `X.k = v` or `delete X.k` make the key set open: skip.
      const open = b.referencePaths.some((r) => {
        const par = r.parentPath;
        if (!par.isMemberExpression({ object: r.node })) return false;
        const top = par.parentPath;
        return top.isAssignmentExpression({ left: par.node }) || top.isUpdateExpression() || top.isUnaryExpression({ operator: "delete" });
      });
      if (open) continue;
      m.tables.set(name, keys);
      info.tables++;
    }
    mods.set(f, m);
  }
  // Which table (file:local) does `file` export under `name`? Follows re-exports.
  const exportTable = (file, name, seen = new Set()) => {
    const id = file + "#" + name;
    if (seen.has(id)) return null;
    seen.add(id);
    const m = mods.get(file);
    if (!m) return null;
    if (m.exportsLocal.has(name)) return localTable(file, m.exportsLocal.get(name));
    const re = m.reExports.get(name);
    if (re) {
      const t = resolveLocal(file, re.spec);
      return typeof t === "string" ? exportTable(t, re.name, seen) : null;
    }
    if (name !== "default")
      for (const s of m.stars) {
        const t = resolveLocal(file, s);
        const hit = typeof t === "string" && exportTable(t, name, seen);
        if (hit) return hit;
      }
    return null;
  };
  // Resolve a module-scope binding name to a table through imports and constant aliases.
  const localTable = (file, name, seen = new Set()) => {
    const m = mods.get(file);
    const b = m?.program.scope.bindings[name];
    if (!b || seen.has(b)) return null;
    seen.add(b);
    if (m.tables.has(name)) return { file, name, keys: m.tables.get(name) };
    return bindingTable(file, b, seen);
  };
  const bindingTable = (file, b, seen = new Set()) => {
    const m = mods.get(file);
    if (m.tables.has(b.identifier.name) && b.scope === m.program.scope) return { file, name: b.identifier.name, keys: m.tables.get(b.identifier.name) };
    if (b.constantViolations.length) return null; // reassigned: value unknown
    if (b.path.isImportSpecifier()) {
      const t = resolveLocal(file, b.path.parent.source.value);
      const imported = b.path.node.imported.name ?? b.path.node.imported.value;
      return typeof t === "string" ? exportTable(t, imported) : null;
    }
    if (b.path.isVariableDeclarator() && b.path.node.id.type === "Identifier" && b.path.node.init?.type === "Identifier") {
      const nb = b.path.scope.getBinding(b.path.node.init.name);
      if (!nb || seen.has(nb)) return null;
      seen.add(nb);
      return bindingTable(file, nb, seen);
    }
    return null;
  };
  const report = (file, node, table, key, how) =>
    errors.push([file + ":" + (node.loc?.start.line ?? "?"), "invalid table member", `${how} .${key} not in ${table.file}#${table.name}`]);
  for (const [file, m] of mods) {
    walk(m.ast, {
      Identifier(p) {
        if (!p.isReferencedIdentifier()) return;
        const b = p.scope.getBinding(p.node.name);
        if (!b) return;
        const par = p.parentPath;
        const member = (par.isMemberExpression() || par.isOptionalMemberExpression()) && par.node.object === p.node;
        const destructure = par.isVariableDeclarator() && par.node.init === p.node && par.node.id.type === "ObjectPattern";
        if (!member && !destructure) return;
        const table = bindingTable(file, b);
        if (!table) return;
        info.tableBindings++;
        if (member) {
          const key = keyName(par.node.property, par.node.computed);
          if (key == null) return; // dynamic key: cannot decide
          const top = par.parentPath;
          if (top.isAssignmentExpression({ left: par.node })) return;
          info.checkedAccesses++;
          onAccess?.(file, table, key);
          if (!table.keys.has(key) && !PROTO.has(key)) report(file, par.node, table, key, par.node.optional ? "optional" : par.node.computed ? "computed" : "member");
        } else {
          for (const prop of par.node.id.properties) {
            if (prop.type === "RestElement") continue;
            const key = keyName(prop.key, prop.computed);
            if (key == null) continue;
            info.checkedAccesses++;
            onAccess?.(file, table, key);
            if (!table.keys.has(key) && !PROTO.has(key)) report(file, prop, table, key, "destructured");
          }
        }
      },
    });
  }
  return { errors, info };
}

// A function whose whole body is a call to itself never returns: `let save = (...args) => save({...}, ...args)`.
// That is the shape a split pass leaves when an extracted handler shares a name with the local that
// held it, so the local hides the import. The callee must resolve to the very binding being defined.
export function auditSelfCalls(dir, files) {
  const errors = [];
  let checked = 0;
  const firstCall = (body) => {
    let e = body;
    if (t.isBlockStatement(e)) e = e.body.length && t.isReturnStatement(e.body[0]) ? e.body[0].argument : null;
    if (t.isAwaitExpression(e)) e = e.argument;
    return t.isCallExpression(e) && t.isIdentifier(e.callee) ? e.callee : null;
  };
  for (const f of files) {
    let ast;
    try {
      ast = parse(fs.readFileSync(path.join(dir, f), "utf8"), { sourceType: "module", plugins: f.endsWith(".ts") ? ["typescript"] : ["jsx", ...(f.endsWith(".tsx") ? ["typescript"] : [])] });
    } catch {
      continue;
    }
    walk(ast, {
      "VariableDeclarator|FunctionDeclaration"(p) {
        let id, fn;
        if (p.isVariableDeclarator()) {
          id = p.node.id;
          fn = p.get("init");
          if (!t.isIdentifier(id) || !(fn.isArrowFunctionExpression() || fn.isFunctionExpression())) return;
        } else {
          id = p.node.id;
          fn = p;
          if (!id) return;
        }
        const callee = firstCall(fn.node.body);
        if (!callee || callee.name !== id.name) return;
        checked++;
        const own = p.isVariableDeclarator() ? p.scope.getBinding(id.name) : p.parentPath.scope.getBinding(id.name);
        const target = fn.get("body").scope.getBinding(callee.name);
        if (own && own === target) errors.push([`${f}:${callee.loc?.start.line ?? "?"}`, "calls itself", `${id.name} only calls ${id.name}, so it never returns`]);
      },
    });
  }
  return { errors, info: { selfCallChecks: checked } };
}
