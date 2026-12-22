// Replaces the bundler's export tables with plain imports.
//
//   import * as LinguiReactPackage from "@lingui/react";
//   const LinguiReactImport = { z: LinguiReactPackage["useLingui"] };        import { useLingui } from "@lingui/react";
//   var LinguiReact = LinguiReactImport;                                 →
//   … (0, LinguiReact.z)()                                                   … useLingui()
//
//   ToolboxApi = { v: callback3 };  … ToolboxApi.v(x) in another file    →   import { isMaskedSecret } …  isMaskedSecret(x)
//
// A member read is followed through aliases, imports and re-exports to a package export or to a top-level binding of one
// of our modules, and then imports that directly. A read is left alone when its table or value can be replaced at run
// time, when the call would have passed the table as `this` to a function that reads it, or when the name is taken.
// Afterwards the tables, aliases and re-exports that nothing uses are removed. Every module that was imported still is
// (as a bare import when nothing is needed from it), and new imports go last, so modules still start in the same order.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import generate from "@babel/generator";
import * as t from "@babel/types";

const traverse = traverseModule.default || traverseModule;
const gen = generate.default || generate;
const HERE = path.dirname(fileURLToPath(import.meta.url));
// Names given by hand to values the bundle only knew by a letter: { "Module.jsx": { tableKey or binding: name } }.
export const NAMES = JSON.parse(fs.readFileSync(path.join(HERE, "table-names.json"), "utf8"));
const GENERIC = /^(callback|value|helper|list|items?|result|handler|text|options|flag|number|record|data|x|[A-Za-z_$]{1,2})\d*$|^[A-Z]\w*_[\w$]{1,2}$/;

const relative = (from, to) => {
  const r = path.posix.relative(path.posix.dirname(from), to);
  return r.startsWith(".") ? r : "./" + r;
};
const nameOf = (n) => n.name ?? n.value;
const keyOf = (p) => (p.computed ? null : nameOf(p.key));
const isGeneric = (name, names) => GENERIC.test(name) && !Object.values(names).some((l) => Object.values(l).includes(name));
const readsThis = (fn) => {
  if (fn.isArrowFunctionExpression()) return false;
  let hit = false;
  fn.traverse({
    ThisExpression: () => void (hit = true),
    MetaProperty: () => void (hit = true),
    Identifier: (p) => void (p.node.name === "eval" && (hit = true)),
    Function: (p) => void (p.isArrowFunctionExpression() || p.skip()),
  });
  return hit;
};
// The value of a binding that is only ever given one: `const a = v`, or `let a; … a = v;` at the top level.
const onlyValue = (b) => {
  if (!b.path.isVariableDeclarator() || !t.isIdentifier(b.path.node.id)) return null;
  if (b.constant) return b.path.node.init ? b.path.get("init") : null;
  const [v, ...more] = b.constantViolations;
  if (more.length || b.path.node.init || !v.isAssignmentExpression({ operator: "=" }) || !t.isIdentifier(v.node.left)) return null;
  return v.parentPath.isExpressionStatement() && v.parentPath.parentPath.isProgram() ? v.get("right") : null;
};
// Packages that only have named exports, so `ns.default ?? ns` is `ns`.
const NO_DEFAULT = new Set(["jose"]);
const DEFAULT_NAMES = { eventemitter3: "EventEmitter", superjson: "superjson", "js-cookie": "Cookies" };
// Clears statements the bundler left behind that would hide what a name stands for:
//   var X = Y; var X = X;     the second line does nothing
//   LodashImport;             a lone name does nothing once the module has been imported
//   let f = true; f = false;  is const f = false;
//   ns.default ?? ns          is ns when that module has no default export
function tidyModule(program, hasDefault) {
  const isConst = (n) => t.isLiteral(n) && !t.isTemplateLiteral(n);
  const body = [];
  for (const s of program.node.body) {
    const last = body.at(-1);
    if (t.isExpressionStatement(s) && t.isIdentifier(s.expression) && program.scope.hasOwnBinding(s.expression.name)) continue;
    if (t.isVariableDeclaration(s, { kind: "var" }) && s.declarations.length === 1) {
      const [d] = s.declarations;
      if (t.isIdentifier(d.id) && t.isIdentifier(d.init, { name: d.id.name })) continue;
    }
    const e = t.isExpressionStatement(s) && t.isAssignmentExpression(s.expression, { operator: "=" }) ? s.expression : null;
    if (e && isConst(e.right) && t.isVariableDeclaration(last) && last.declarations.length === 1 && t.isIdentifier(e.left, { name: last.declarations[0].id.name }) && isConst(last.declarations[0].init) && program.scope.getOwnBinding(e.left.name).constantViolations.length === 1) {
      last.kind = "const";
      last.declarations[0].init = e.right;
      continue;
    }
    body.push(s);
  }
  let changed = body.length !== program.node.body.length;
  program.node.body = body;
  program.traverse({
    LogicalExpression(p) {
      const { operator, left, right } = p.node;
      if (operator !== "??" || !t.isIdentifier(right) || !t.isMemberExpression(left) || left.computed || !t.isIdentifier(left.object, { name: right.name }) || left.property.name !== "default" || hasDefault(right.name)) return;
      p.replaceWith(right);
      changed = true;
    },
  });
  return changed;
}
const isStable = (b) => b.kind === "module" || b.constant || Boolean(onlyValue(b));

export function importTables(sources, { names = NAMES, entries = {} } = {}) {
  const mods = new Map();
  const find = (rel) => [rel, `${rel}.jsx`, `${rel}.js`].find((x) => sources.has(x)) ?? rel;
  const join = (from, src) => find(path.posix.join(path.posix.dirname(from), src));
  const stats = { files: 0, reads: 0, removed: { exports: 0, bindings: 0, imports: 0 }, unnamed: {}, left: {} };
  const load = (rel) => {
    if (!sources.has(rel)) return null;
    if (!mods.has(rel)) {
      const code = sources.get(rel);
      let program;
      const ast = parse(code, { sourceType: "module", plugins: ["jsx"] });
      traverse(ast, { Program: (p) => void ((program = p), p.stop()) });
      const mod = { rel, code, ast, program, scope: program.scope, dirty: false };
      mods.set(rel, mod);
      const hasDefault = (name) => {
        const b = mod.scope.getOwnBinding(name);
        if (b?.kind !== "module") return true;
        const src = b.path.parent.source.value;
        if (b.path.isImportNamespaceSpecifier()) return !NO_DEFAULT.has(src);
        // A table of one of our modules has a default when it lists one.
        const o = src.startsWith(".") ? origin(mod, name) : null;
        const table = tableOf(o);
        return !table || table.node.properties.some((p) => t.isSpreadElement(p) || p.computed || nameOf(p.key) === "default");
      };
      if (tidyModule(program, hasDefault)) {
        mod.dirty = true;
        mod.scope.crawl();
      }
    }
    return mods.get(rel);
  };

  // What `name` exported by `rel` is: a top-level binding { mod, name } or a package export { source, imported }.
  const exported = (rel, name, depth) => {
    const mod = depth > 0 && load(rel);
    if (!mod) return null;
    for (const s of mod.program.node.body) {
      if (name === "default" && t.isExportDefaultDeclaration(s)) {
        const d = s.declaration;
        const local = t.isIdentifier(d) ? d.name : d.id?.name;
        return local ? origin(mod, local, depth - 1) : null;
      }
      if (!t.isExportNamedDeclaration(s)) continue;
      if (s.declaration && Object.keys(t.getBindingIdentifiers(s.declaration, false, true)).includes(name)) return origin(mod, name, depth - 1);
      for (const x of s.specifiers) {
        if (!t.isExportSpecifier(x) || nameOf(x.exported) !== name) continue;
        if (!s.source) return origin(mod, x.local.name, depth - 1);
        if (!s.source.value.startsWith(".")) return { source: s.source.value, imported: nameOf(x.local) };
        return exported(join(rel, s.source.value), nameOf(x.local), depth - 1);
      }
    }
    return null;
  };
  // Follows a top-level name through plain aliases and imports to where its value is made.
  const origin = (mod, name, depth = 24) => {
    const b = mod.scope.getOwnBinding(name);
    if (depth <= 0) return null;
    const added = !b && mod.added?.get(name);
    if (added) return added.source.startsWith(".") ? exported(join(mod.rel, added.source), added.imported, depth - 1) : added;
    if (!b) return null;
    if (b.kind === "module") {
      const src = b.path.parent.source.value;
      const imported = b.path.isImportNamespaceSpecifier() ? "*" : b.path.isImportDefaultSpecifier() ? "default" : nameOf(b.path.node.imported);
      if (!src.startsWith(".")) return { source: src, imported };
      return imported === "*" ? { namespace: join(mod.rel, src) } : exported(join(mod.rel, src), imported, depth - 1);
    }
    const v = isStable(b) ? onlyValue(b) : null;
    if (v?.isIdentifier() && mod.scope.getOwnBinding(v.node.name)) return origin(mod, v.node.name, depth - 1) || { mod, name };
    return { mod, name };
  };
  const tableOf = (o) => {
    if (!o?.mod) return null;
    const b = o.mod.scope.getOwnBinding(o.name);
    const v = b && isStable(b) ? onlyValue(b) : null;
    if (!v?.isObjectExpression()) return null;
    if (b.isTable === undefined) {
      // Anything that writes to the table, or passes it on whole, could change it.
      b.isTable = b.referencePaths.every((r) => {
        const p = r.parentPath;
        if (p.isMemberExpression() && r.key === "object") {
          const g = p.parentPath;
          return !(g.isAssignmentExpression() && p.key === "left") && !g.isUpdateExpression() && !g.isUnaryExpression({ operator: "delete" });
        }
        return p.isJSXMemberExpression() || p.isExportSpecifier() || p.isVariableDeclarator() || p.isExportDefaultDeclaration() || p.isSpreadElement() || p.isProgram();
      });
    }
    return b.isTable ? v : null;
  };
  // What member `key` of a table is.
  const member = (o, key, depth = 12) => {
    if (depth <= 0 || !o) return null;
    if (o.source) return o.imported === "*" ? { source: o.source, imported: key } : null;
    if (o.namespace) return exported(o.namespace, key, depth);
    const table = tableOf(o);
    if (!table) return null;
    for (const p of [...table.get("properties")].reverse()) {
      if (p.isSpreadElement()) return null;
      if (keyOf(p.node) !== key) {
        if (p.node.computed) return null;
        continue;
      }
      let v = p.isObjectProperty() ? p.get("value") : null;
      if (p.isObjectMethod({ kind: "get" })) {
        const body = p.get("body.body");
        if (body.length !== 1 || !body[0].isReturnStatement()) return null;
        v = body[0].get("argument");
      }
      if (!v?.node) return null;
      if (v.isIdentifier()) {
        const b = v.scope.getBinding(v.node.name);
        if (!(!b && o.mod.added?.has(v.node.name)) && (b?.scope !== o.mod.scope || !isStable(b))) return null;
        return Object.assign({ key, table: o }, origin(o.mod, v.node.name) || {});
      }
      if (v.isMemberExpression() && t.isIdentifier(v.node.object) && o.mod.scope.getOwnBinding(v.node.object.name)) {
        const k = v.node.computed ? (t.isStringLiteral(v.node.property) ? v.node.property.value : null) : v.node.property.name;
        const from = origin(o.mod, v.node.object.name);
        if (!k || !from) return null;
        return from.source && from.imported === "*" ? { source: from.source, imported: k } : member(from, k, depth - 1);
      }
      const ownFunction = v.isFunctionExpression() && p.isObjectMethod() && !readsThis(v);
      if (v.isArrowFunctionExpression() || ownFunction) return { inline: p, value: v, table: o, key };
      return null;
    }
    return null;
  };

  const free = (mod, name) => {
    if (!t.isValidIdentifier(name) || mod.scope.hasGlobal(name) || mod.scope.hasOwnBinding(name)) return false;
    if (!mod.allNames) {
      mod.allNames = new Set();
      t.traverseFast(mod.ast.program, (n) => void ((t.isIdentifier(n) || t.isJSXIdentifier(n)) && mod.allNames.add(n.name)));
      // Member and key names do not clash, but telling them apart is not worth it: only real bindings and globals count.
      mod.bound = new Set(Object.keys(mod.scope.globals));
      mod.program.traverse({ Scope: (p) => Object.keys(p.scope.bindings).forEach((k) => mod.bound.add(k)) });
      Object.keys(mod.scope.bindings).forEach((k) => mod.bound.add(k));
    }
    return !mod.bound.has(name);
  };
  const take = (mod, name) => void (mod.bound.add(name));
  // The name a module exports a binding under, exporting it (and naming it properly) when needed.
  const exportName = (target) => {
    const { mod } = target;
    let shared = null;
    for (const s of mod.program.node.body) {
      if (!t.isExportNamedDeclaration(s) || s.source) continue;
      if (s.declaration && target.name in t.getBindingIdentifiers(s.declaration, false, true)) shared ??= target.name;
      for (const x of s.specifiers) if (x.local.name === target.name && nameOf(x.exported) !== "default" && (!shared || isGeneric(shared, names))) shared = nameOf(x.exported);
    }
    if (shared && !isGeneric(shared, names)) return shared;
    const name = (!isGeneric(target.name, names) ? target.name : target.key?.length > 2 ? target.key : null);
    if (!name) return null;
    if (name !== target.name) {
      if (shared === target.name || !free(mod, name)) return null;
      mod.scope.rename(target.name, name);
      take(mod, name);
      const old = target.name;
      target.name = name;
      mod.renamed = { ...mod.renamed, [old]: name };
    }
    mod.program.node.body.push(t.exportNamedDeclaration(null, [t.exportSpecifier(t.identifier(name), t.identifier(name))]));
    mod.dirty = true;
    return name;
  };
  // Gives an inline arrow of a table a name of its own, declared just before the table.
  const lift = (hit) => {
    const { mod } = hit.table;
    const name = names[mod.rel]?.[`${hit.table.name}.${hit.key}`] || (hit.key.length > 2 ? hit.key : null);
    if (!name || !free(mod, name)) return null;
    const stmt = hit.inline.getStatementParent();
    const fn = hit.value.node;
    if (fn.id) hit.value.scope.rename(fn.id.name, name);
    const made = t.isFunctionExpression(fn) ? t.functionDeclaration(t.identifier(name), fn.params, fn.body, fn.generator, fn.async) : t.variableDeclaration("const", [t.variableDeclarator(t.identifier(name), fn)]);
    stmt.insertBefore(made);
    hit.inline.replaceWith(t.objectProperty(hit.inline.node.key, t.identifier(name)));
    used.add(`${mod.rel} ${hit.table.name}.${hit.key}`);
    mod.scope.crawl();
    take(mod, name);
    mod.dirty = true;
    return { mod, name };
  };
  const calledFunction = (o) => {
    const b = o.mod?.scope.getOwnBinding(o.name);
    if (!b) return null;
    if (b.path.isFunctionDeclaration()) return b.path;
    const v = onlyValue(b);
    return v?.isFunction() ? v : null;
  };
  const isTableish = (mod, name) => {
    const b = mod.scope.getOwnBinding(name);
    if (!b || b.kind === "module") return Boolean(b) && /(Import|Api|Section\d*|Binding\d*|Alias)\d*$/.test(name);
    const v = onlyValue(b);
    if (!v) return false;
    if (v.isIdentifier()) return Boolean(mod.scope.getOwnBinding(v.node.name)) && b.path.parent.kind === "var";
    return v.isObjectExpression() && /(Import|Api|Section\d*)\d*$/.test(name);
  };
  // The local name for an import of `imported` from `source` in `mod`, adding the import when it is missing.
  const importInto = (mod, source, imported, wanted) => {
    let bare = null;
    let open = null;
    for (const s of mod.program.node.body) {
      if (!t.isImportDeclaration(s) || (source.startsWith(".") ? join(mod.rel, s.source.value) !== join(mod.rel, source) : s.source.value !== source)) continue;
      for (const x of s.specifiers) if ((t.isImportDefaultSpecifier(x) ? "default" : t.isImportSpecifier(x) ? nameOf(x.imported) : "*") === imported) return x.local.name;
      if (!s.specifiers.length) bare ??= s;
      else if (s.specifiers.every((x) => !t.isImportNamespaceSpecifier(x))) open ??= s;
    }
    let local = wanted;
    // An alias of a table must not keep the thing it holds from having its name.
    if (!free(mod, local) && mod.scope.hasOwnBinding(local) && isTableish(mod, local) && free(mod, `${local}Table`)) {
      mod.scope.rename(local, `${local}Table`);
      take(mod, `${local}Table`);
      mod.bound.delete(local);
      const others = [];
      mod.program.traverse({ Scope: (p) => void (p.scope !== mod.scope && p.scope.hasOwnBinding(local) && others.push(p)) });
      if (others.length || mod.scope.hasGlobal(local)) mod.bound.add(local);
    }
    if (!free(mod, local)) {
      local = /^[a-z]/.test(wanted) ? `shared${wanted[0].toUpperCase()}${wanted.slice(1)}` : `Shared${wanted}`;
      if (!free(mod, local)) return null;
    }
    const spec = imported === "default" ? t.importDefaultSpecifier(t.identifier(local)) : t.importSpecifier(t.identifier(local), t.identifier(imported));
    const home = open || bare;
    if (home) imported === "default" ? home.specifiers.unshift(spec) : home.specifiers.push(spec);
    else {
      const body = mod.program.node.body;
      const last = body.findLastIndex((s) => t.isImportDeclaration(s));
      body.splice(last + 1, 0, t.importDeclaration([spec], t.stringLiteral(source)));
    }
    take(mod, local);
    // The scope does not know the new import yet.
    (mod.added ??= new Map()).set(local, { source, imported });
    return local;
  };

  // 0. Give the values listed in table-names.json their names, here and in every module that imports them.
  const used = new Set();
  for (const [rel, list] of Object.entries(names)) {
    const mod = load(rel);
    if (!mod) throw new Error(`table-names.json: no module ${rel}`);
    for (const [old, name] of Object.entries(list)) {
      if (old.includes(".")) continue;
      if (!mod.scope.hasOwnBinding(old)) throw new Error(`table-names.json: no ${old} in ${rel}`);
      if (!free(mod, name)) throw new Error(`table-names.json: ${name} is taken in ${rel}`);
      const isExported = mod.program.node.body.some((s) => t.isExportNamedDeclaration(s) && !s.source && s.specifiers.some((x) => x.local.name === old && nameOf(x.exported) === old));
      const declared = mod.program.node.body.some((s) => t.isExportNamedDeclaration(s) && s.declaration && old in t.getBindingIdentifiers(s.declaration, false, true));
      mod.scope.rename(old, name);
      take(mod, name);
      mod.dirty = true;
      if (!isExported && !declared) continue;
      for (const s of mod.program.node.body) {
        if (!t.isExportNamedDeclaration(s) || s.source) continue;
        for (const x of s.specifiers) if (x.local.name === name && nameOf(x.exported) === old) x.exported = t.identifier(name);
      }
      for (const other of sources.keys()) {
        const code = sources.get(other);
        if (other === rel || !code.includes(old)) continue;
        const m = load(other);
        for (const s of m.program.node.body) {
          if (!s.source?.value.startsWith(".") || join(other, s.source.value) !== rel) continue;
          for (const x of s.specifiers || []) {
            if (t.isImportNamespaceSpecifier(x)) throw new Error(`table-names.json: ${other} takes ${rel} whole`);
            if (t.isExportSpecifier(x) && nameOf(x.local) === old) {
              if (nameOf(x.exported) === old) throw new Error(`table-names.json: ${other} passes ${old} of ${rel} on`);
              x.local = t.identifier(name);
            } else if (t.isImportSpecifier(x) && nameOf(x.imported) === old) {
              const local = x.local.name;
              x.imported = t.identifier(name);
              if (local === old && free(m, name)) {
                m.scope.rename(old, name);
                take(m, name);
              }
            } else continue;
            m.dirty = true;
          }
        }
      }
    }
  }

  // `let X = ns.default;` and `var { A: b } = ns;` are imports as well.
  for (const rel of sources.keys()) {
    const code = sources.get(rel);
    if (!/^(var|let|const) (\w+ =\s+\w+\.default;|\{[^}]*\} =\s+\w+)/m.test(code)) continue;
    const mod = load(rel);
    for (const s of [...mod.program.node.body]) {
      if (!t.isVariableDeclaration(s) || s.declarations.length !== 1) continue;
      const [d] = s.declarations;
      const isDefault = t.isIdentifier(d.id) && t.isMemberExpression(d.init) && !d.init.computed && t.isIdentifier(d.init.object) && d.init.property.name === "default";
      const isPattern = t.isObjectPattern(d.id) && t.isIdentifier(d.init) && d.id.properties.every((p) => t.isObjectProperty(p) && !p.computed && t.isIdentifier(p.value));
      if (!isDefault && !isPattern) continue;
      const o = origin(mod, isDefault ? d.init.object.name : d.init.name);
      const pairs = isDefault ? [["default", d.id.name]] : d.id.properties.map((p) => [nameOf(p.key), p.value.name]);
      const hits = pairs.map(([key, local]) => ({ local, hit: mod.scope.getOwnBinding(local).constant ? member(o, key) : null }));
      if (!hits.every(({ hit }) => hit && !hit.inline && (hit.source ? hit.imported !== "*" : hit.mod && hit.mod !== mod && exportName(hit)))) continue;
      const at = mod.program.node.body.indexOf(s);
      mod.program.node.body.splice(at, 1);
      for (const { local, hit } of hits) {
        const imported = hit.source ? hit.imported : exportName(hit);
        const wanted = imported === "default" ? DEFAULT_NAMES[hit.source] || local : imported;
        // The declaration is gone, so its own name is free again.
        const tmp = mod.scope.generateUid(local);
        mod.scope.rename(local, tmp);
        free(mod, wanted);
        mod.bound.delete(local);
        const got = importInto(mod, hit.source || relative(rel, hit.mod.rel), imported, wanted) || importInto(mod, hit.source || relative(rel, hit.mod.rel), imported, local);
        if (!got) throw new Error(`${rel}: no name for ${imported}`);
        mod.scope.rename(tmp, got);
        take(mod, got);
      }
      mod.dirty = true;
      mod.scope.crawl();
      stats.reads += hits.length;
    }
  }

  // 1. Point every member read at the thing itself.
  const leave = (label) => void (stats.left[label] = (stats.left[label] || 0) + 1);
  for (const rel of sources.keys()) {
    const code = sources.get(rel);
    if (!/^import\b/m.test(code)) continue;
    const mod = load(rel);
    const reads = [];
    for (const [name, b] of Object.entries(mod.scope.bindings)) {
      if (!isStable(b)) continue;
      const refs = b.referencePaths.filter((r) => {
        const p = r.parentPath;
        return r.key === "object" && ((p.isMemberExpression() && (!p.node.computed || t.isStringLiteral(p.node.property))) || p.isJSXMemberExpression());
      });
      if (!refs.length) continue;
      const o = origin(mod, name);
      // Package namespaces used directly (`React.useState`) are ordinary code.
      if (!o || o.source || (o.mod === mod && o.name === name && !tableOf(o)) || (!o.namespace && !tableOf(o))) continue;
      const isPlainObject = !o.namespace && !/(Import|Api|Section\d*)\d*$/.test(o.name);
      if (isPlainObject) continue;
      for (const r of refs) reads.push({ r, o });
    }
    for (const { r, o } of reads) {
      const m = r.parentPath;
      const key = nameOf(m.node.property);
      const label = `${r.node.name}.${key}`;
      const g = m.parentPath;
      if ((g.isAssignmentExpression() && m.key === "left") || g.isUpdateExpression() || g.isUnaryExpression({ operator: "delete" })) continue;
      if (m.isJSXMemberExpression() && !(g.isJSXOpeningElement() || g.isJSXClosingElement())) { leave(label); continue; }
      let hit = member(o, key);
      if (hit?.inline) {
        const lifted = lift(hit);
        if (!lifted) stats.unnamed[`${hit.table.mod.rel} ${hit.table.name}.${hit.key} (inline)`] = 1;
        hit = lifted;
      }
      if (!hit || (!hit.source && !hit.mod)) { leave(label); continue; }
      const asReceiver = g.isCallExpression() && m.key === "callee";
      if (asReceiver && !hit.source) {
        const fn = calledFunction(hit);
        if (!fn || readsThis(fn)) { leave(label); continue; }
      }
      let local;
      if (hit.source) {
        if (hit.imported === "*") { leave(label); continue; }
        const wanted = hit.imported === "default" ? DEFAULT_NAMES[hit.source] || hit.source.split(/[^A-Za-z0-9]+/).filter(Boolean).map((x) => x[0].toUpperCase() + x.slice(1)).join("") : hit.imported;
        local = importInto(mod, hit.source, hit.imported, wanted);
      } else {
        if (hit.mod === mod) local = hit.name;
        else {
          const name = exportName(hit);
          if (!name) { stats.unnamed[`${hit.mod.rel} ${hit.table?.name}.${hit.key} → ${hit.name}`] = 1; leave(label); continue; }
          local = importInto(mod, relative(rel, hit.mod.rel), name, name);
        }
        // The plain name must not be shadowed where it is used.
        if (local && hit.mod === mod && r.scope.getBinding(local)?.scope !== mod.scope) local = null;
      }
      if (!local || (m.isJSXMemberExpression() && !/^[A-Z]/.test(local))) { leave(label); continue; }
      const id = m.isJSXMemberExpression() ? t.jsxIdentifier(local) : t.identifier(local);
      // `(0, Api.f)(x)` calls without `this`, and so does `f(x)`.
      if (g.isSequenceExpression() && g.node.expressions.length === 2 && t.isNumericLiteral(g.node.expressions[0], { value: 0 }) && g.parentPath.isCallExpression() && g.key === "callee") g.replaceWith(id);
      else m.replaceWith(id);
      mod.dirty = true;
      stats.reads++;
    }
  }

  for (const [rel, list] of Object.entries(names))
    for (const k of Object.keys(list)) if (k.includes(".") && !used.has(`${rel} ${k}`)) throw new Error(`table-names.json: ${rel} ${k} was not used`);

  // 2. Remove tables, aliases and re-exports that nothing reads any more, until nothing changes.
  // Building the value only reads names, so not building it changes nothing.
  const isPure = (v) =>
    t.isIdentifier(v) || t.isFunction(v) || t.isLiteral(v) ||
    (t.isMemberExpression(v) && t.isIdentifier(v.object) && /Package\d*$/.test(v.object.name) && (!v.computed || t.isStringLiteral(v.property))) ||
    (t.isObjectExpression(v) && v.properties.every((p) => (t.isObjectMethod(p) && !p.computed) || (t.isObjectProperty(p) && !p.computed && isPure(p.value))));
  for (const rel of sources.keys()) load(rel);
  for (let changed = true; changed; ) {
    changed = false;
    // Every name each module is asked for, and the modules taken whole.
    const asked = new Map();
    // `entries`: the names the pages import, or true for a module they take whole.
    const whole = new Set(Object.keys(entries).filter((rel) => entries[rel] === true));
    const want = (rel, name) => void (asked.has(rel) ? asked.get(rel).add(name) : asked.set(rel, new Set([name])));
    for (const [rel, list] of Object.entries(entries)) if (list !== true) list.forEach((name) => want(rel, name));
    const passedOn = [];
    for (const mod of mods.values()) {
      for (const s of mod.program.node.body) {
        const src = s.source?.value;
        if (!src?.startsWith(".")) continue;
        const to = join(mod.rel, src);
        if (t.isExportAllDeclaration(s)) passedOn.push([mod.rel, to]);
        for (const x of s.specifiers || []) {
          if (t.isImportNamespaceSpecifier(x) || t.isExportNamespaceSpecifier(x)) {
            const b = mod.scope.getOwnBinding(x.local?.name);
            const keys = b?.referencePaths.map((r) => (r.parentPath.isMemberExpression() && r.key === "object" ? (r.parentPath.node.computed ? (t.isStringLiteral(r.parentPath.node.property) ? r.parentPath.node.property.value : null) : r.parentPath.node.property.name) : null));
            if (!keys || keys.includes(null)) whole.add(to);
            else keys.forEach((k) => want(to, k));
          } else want(to, t.isImportDefaultSpecifier(x) ? "default" : nameOf(x.imported || x.local));
        }
      }
      if (/\bimport\(/.test(mod.code))
        mod.program.traverse({
          CallExpression(p) {
            const a = p.node.arguments[0];
            if (p.node.callee.type !== "Import" || !t.isStringLiteral(a) || !a.value.startsWith(".")) return;
            // Only `default` is read by next/dynamic; a `.then((m) => m.X)` names what it reads.
            const to = join(mod.rel, a.value);
            const then = p.parentPath.isMemberExpression() && p.parentPath.parentPath.isCallExpression() ? p.parentPath.parentPath.get("arguments.0") : null;
            const param = then?.isFunction() && then.node.params.length === 1 && t.isIdentifier(then.node.params[0]) ? then.scope.getBinding(then.node.params[0].name) : null;
            const keys = param?.referencePaths.map((r) => (r.parentPath.isMemberExpression() && r.key === "object" && !r.parentPath.node.computed ? r.parentPath.node.property.name : null));
            if (!keys || keys.includes(null)) whole.add(to);
            else keys.forEach((k) => want(to, k));
          },
        });
    }
    // `export * from` asks the other module for whatever it is asked for itself.
    for (let n = 0; n < passedOn.length; n++)
      for (const [from, to] of passedOn) {
        if (whole.has(from)) whole.add(to);
        else asked.get(from)?.forEach((name) => name !== "default" && want(to, name));
      }
    for (const mod of mods.values()) {
      let touched = false;
      const body = mod.program.node.body;
      if (!whole.has(mod.rel))
        for (const s of body) {
          if (!t.isExportNamedDeclaration(s) || s.source || s.declaration) continue;
          const keep = s.specifiers.filter((x) => asked.get(mod.rel)?.has(nameOf(x.exported)) || !isTableish(mod, x.local.name));
          if (keep.length === s.specifiers.length) continue;
          stats.removed.exports += s.specifiers.length - keep.length;
          s.specifiers = keep;
          if (!keep.length) s.gone = true;
          touched = true;
        }
      if (touched || mod.dirty) {
        mod.program.node.body = body.filter((s) => !s.gone);
        mod.scope.crawl();
      }
      for (const [name, b] of Object.entries(mod.scope.bindings)) {
        const refs = b.referencePaths.filter((r) => !r.isProgram() && !r.isExportNamedDeclaration());
        const isExported = b.referencePaths.length !== refs.length;
        if (refs.length || isExported || !(b.kind === "module" || isTableish(mod, name))) continue;
        if (b.kind === "module") {
          const d = b.path.parent;
          d.specifiers = d.specifiers.filter((x) => x.local.name !== name);
          stats.removed.imports++;
        } else {
          const v = onlyValue(b);
          if (!isPure(v.node)) continue;
          const d = b.path.parent;
          if (!b.constant) b.constantViolations[0].parentPath.node.gone = true;
          d.declarations = d.declarations.filter((x) => x !== b.path.node);
          if (!d.declarations.length) d.gone = true;
          mod.program.node.body = mod.program.node.body.filter((s) => !s.gone && !s.declaration?.gone);
          stats.removed.bindings++;
        }
        touched = true;
      }
      // A package namespace that only fed a table becomes a bare import.
      if (touched || mod.dirty) {
        mod.scope.crawl();
        for (const [name, b] of Object.entries(mod.scope.bindings))
          if (b.kind === "module" && !b.referenced && /Package\d*$/.test(name) && b.path.isImportNamespaceSpecifier()) {
            b.path.parent.specifiers = [];
            stats.removed.imports++;
          }
        mod.scope.crawl();
      }
      if (touched) changed = mod.dirty = true;
    }
  }
  // 3. Join a bare import with a named one from the same module; the first of the two decides when it starts.
  const out = new Map();
  for (const mod of mods.values()) {
    if (!mod.dirty) continue;
    const seen = new Map();
    const keep = [];
    for (const s of mod.program.node.body) {
      if (t.isImportDeclaration(s)) {
        const first = seen.get(s.source.value);
        const names = (d) => d.specifiers.every((x) => t.isImportSpecifier(x));
        if (first && !s.specifiers.length) continue;
        if (first && names(first) && (names(s) || !first.specifiers.length)) {
          first.specifiers.push(...s.specifiers);
          continue;
        }
        if (!first) seen.set(s.source.value, s);
      }
      keep.push(s);
    }
    mod.program.node.body = keep;
    const code = gen(mod.ast, { jsescOption: { minimal: true } }, mod.code).code + "\n";
    if (code !== mod.code) out.set(mod.rel, code);
  }
  stats.files = out.size;
  return { files: out, stats };
}

function walk(dir, base = dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, base, out);
    else if (/\.jsx?$/.test(e.name)) out.push(path.relative(base, p).split(path.sep).join("/"));
  }
  return out;
}

// What the pages import from the modules.
export function pageImports(dir) {
  const entries = {};
  for (const rel of walk(dir)) {
    const ast = parse(fs.readFileSync(path.join(dir, rel), "utf8"), { sourceType: "module", plugins: ["jsx"] });
    t.traverseFast(ast.program, (s) => {
      const dynamic = t.isCallExpression(s) && s.callee.type === "Import" ? s.arguments[0] : null;
      const src = (dynamic || s.source)?.value;
      if (typeof src !== "string" || !src.includes("modules/")) return;
      const to = src.slice(src.indexOf("modules/") + 8).replace(/(\.jsx?)?$/, ".jsx");
      if (dynamic || !s.specifiers || s.specifiers.some((x) => t.isImportNamespaceSpecifier(x))) return void (entries[to] = true);
      if (entries[to] === true) return;
      entries[to] = [...new Set([...(entries[to] || []), ...s.specifiers.map((x) => (t.isImportDefaultSpecifier(x) ? "default" : nameOf(x.imported || x.local)))])];
    });
  }
  return entries;
}

export function run(dir) {
  const sources = new Map(walk(dir).map((rel) => [rel, fs.readFileSync(path.join(dir, rel), "utf8")]));
  const { files, stats } = importTables(sources, { entries: pageImports(path.join(dir, "..", "pages")) });
  for (const [rel, code] of files) fs.writeFileSync(path.join(dir, rel), code);
  return stats;
}

if (import.meta.url === pathToFileURL(process.argv[1] || "").href) {
  const dir = process.argv[2];
  if (!dir) throw new Error("usage: import-tables.mjs <modules dir>");
  console.log(JSON.stringify({ importTables: run(dir) }));
}
