// Replace "Api" export bags with real named ES exports.
//
// The recovery turns every webpack module's export table into an object of getters:
//     XApi = { get joinClassNames() { return fn; }, get $N() { return tF; } };
//     export { XApi };
// and every consumer reads it as `XApi.joinClassNames`, `(0, XApi.joinClassNames)(...)`.
// A getter that only returns a top-level binding is an ordinary export in disguise, so:
//   - the module gets `export { tF as $N }` (or nothing, when the name is already exported),
//   - each consumer gets `import { $N } from "./X.jsx"` and the member read becomes a plain
//     identifier. ES import bindings are live, so reading them later behaves like the getter.
// Anything unusual (computed access, spreading the bag, assignments, namespace or dynamic
// imports of the module, plain method calls on a function that uses `this`) keeps the bag.
//   node scripts/named-exports.mjs <modules dir>
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import generate from "@babel/generator";
import * as t from "@babel/types";

const BAG_NAME = /(Api|Section\d+)$/;
const BAG_SUFFIX = /(Api|Section\d+)$/;
const traverse = traverseModule.default || traverseModule;
const gen = generate.default || generate;
const posix = path.posix;

const keyName = (p) => (t.isIdentifier(p.key) && !p.computed ? p.key.name : t.isStringLiteral(p.key) && !p.computed ? p.key.value : null);
const exportedName = (n) => (t.isIdentifier(n) ? n.name : n.value);
const usesThis = (node) => {
  let found = false;
  t.traverseFast(node, (n) => {
    if (t.isThisExpression(n)) found = true;
  });
  return found;
};


const READABLE = /^[A-Za-z][\w$]{3,}$/;
const bagOf = (stmt) => {
  if (t.isExpressionStatement(stmt) && t.isAssignmentExpression(stmt.expression, { operator: "=" }) && t.isIdentifier(stmt.expression.left) && t.isObjectExpression(stmt.expression.right)) return { name: stmt.expression.left.name, obj: stmt.expression.right };
  if (t.isVariableDeclaration(stmt) && stmt.declarations.length === 1 && t.isIdentifier(stmt.declarations[0].id) && t.isObjectExpression(stmt.declarations[0].init)) return { name: stmt.declarations[0].id.name, obj: stmt.declarations[0].init };
  return null;
};

// Lift inline values (functions, literals, ...) out of a bag into top-level declarations, in
// property order and right before the bag, so evaluation order is unchanged. The bag then
// only holds identifiers, which the main pass can turn into exports.
function hoistInline(f, exported) {
  const prog = f.program;
  const body = prog.node.body;
  const taken = new Set(Object.keys(prog.scope.globals || {}));
  prog.traverse({
    Scopable(p) {
      for (const k of Object.keys(p.scope.bindings)) taken.add(k);
    },
  });
  for (const k of exported.keys()) taken.add(k);
  for (const k of Object.keys(prog.scope.bindings)) taken.add(k);
  let lifted = 0;
  for (const stmt of [...body]) {
    const bag = bagOf(stmt);
    if (!bag || !BAG_NAME.test(bag.name) || exported.get(bag.name) !== bag.name) continue;
    const { name, obj } = bag;
    // `...t.exports` (CommonJS interop) copies the default's own keys; it carries no names of its own.
    const isInteropSpread = (p) => t.isSpreadElement(p) && t.isMemberExpression(p.argument) && t.isIdentifier(p.argument.property, { name: "exports" });
    const keys = obj.properties.filter((p) => !isInteropSpread(p)).map((p) => (t.isObjectProperty(p) && !p.computed ? keyName(p) : t.isObjectMethod(p) && p.kind === "get" && !p.computed ? keyName(p) : null));
    if (keys.some((k) => k === null) || new Set(keys).size !== keys.length) continue;
    const base = name.replace(BAG_SUFFIX, "");
    const decls = [];
    for (const p of obj.properties) {
      if (!t.isObjectProperty(p) || t.isIdentifier(p.value) || !(t.isValidIdentifier(keyName(p)) || keyName(p) === "default")) continue;
      const k = keyName(p);
      const v = p.value;
      if (t.isFunctionExpression(v) && v.id) {
        let selfRef = false;
        t.traverseFast(v.body, (n) => {
          if (t.isIdentifier(n, { name: v.id.name })) selfRef = true;
        });
        if (selfRef) continue;
      }
      if (t.isSequenceExpression(v) || t.isAssignmentExpression(v)) continue;
      const want = k === "default" ? base || "defaultExport" : READABLE.test(k) ? k : `${base}_${k}`;
      let nm = want;
      for (let i = 2; taken.has(nm); i++) nm = `${want}${i}`;
      taken.add(nm);
      decls.push(t.isFunctionExpression(v) ? t.functionDeclaration(t.identifier(nm), v.params, v.body, v.generator, v.async) : t.variableDeclaration("const", [t.variableDeclarator(t.identifier(nm), v)]));
      p.value = t.identifier(nm);
      p.shorthand = false;
      lifted++;
    }
    if (decls.length) body.splice(body.indexOf(stmt), 0, ...decls);
  }
  if (lifted) {
    f.dirty = true;
    prog.scope.crawl();
  }
  return lifted;
}

export function namedExportsDir(dir) {
  const root = dir.split(path.sep).join("/");
  const rels = fs.readdirSync(dir, { recursive: true }).filter((x) => /\.jsx?$/.test(x)).map((x) => x.split(path.sep).join("/"));
  const files = new Map();
  for (const rel of rels) {
    const code = fs.readFileSync(posix.join(root, rel), "utf8");
    const ast = parse(code, { sourceType: "module", plugins: ["jsx"] });
    let program;
    traverse(ast, {
      Program(p) {
        program = p;
        p.stop();
      },
    });
    // `a = {...}, b = {...};` at the top level is just several statements.
    const body = program.node.body;
    let split = false;
    for (let i = 0; i < body.length; i++) {
      const n = body[i];
      if (t.isExpressionStatement(n) && t.isSequenceExpression(n.expression) && n.expression.expressions.every((e) => t.isAssignmentExpression(e) || t.isCallExpression(e))) {
        body.splice(i, 1, ...n.expression.expressions.map((e) => t.expressionStatement(e)));
        split = true;
      }
    }
    if (split) program.scope.crawl();
    files.set(rel, { ast, program, dirty: split, code });
  }
  const resolve = (from, spec) => {
    if (!spec.startsWith(".")) return null;
    const r = posix.normalize(posix.join(posix.dirname(from), spec));
    for (const c of [r, r + ".jsx", r + ".js"]) if (files.has(c)) return c;
    return null;
  };

  const stats = { lifted: 0 };
  const why = {};
  const note = (k) => (why[k] = (why[k] || 0) + 1);
  // 1. Find the bags: top-level `XApi = { get k() { return local; } }` that the module exports.
  const bags = new Map(); // `${file}\0${name}` -> bag
  for (const [rel, f] of files) {
    const body = f.program.node.body;
    const exported = new Map(); // exported name -> local
    for (const n of body) {
      if (t.isExportNamedDeclaration(n) && !n.source) {
        for (const sp of n.specifiers) exported.set(exportedName(sp.exported), sp.local.name);
        const d = n.declaration;
        if (d && t.isVariableDeclaration(d)) for (const q of d.declarations) if (t.isIdentifier(q.id)) exported.set(q.id.name, q.id.name);
        if (d && (t.isFunctionDeclaration(d) || t.isClassDeclaration(d)) && d.id) exported.set(d.id.name, d.id.name);
      } else if (t.isExportDefaultDeclaration(n)) exported.set("default", "default");
    }
    f.exported = exported;
    f.claimed = new Map();
    stats.lifted += hoistInline(f, exported);
    for (const stmt of body) {
      let name = null;
      let obj = null;
      if (t.isExpressionStatement(stmt) && t.isAssignmentExpression(stmt.expression, { operator: "=" }) && t.isIdentifier(stmt.expression.left) && t.isObjectExpression(stmt.expression.right)) {
        name = stmt.expression.left.name;
        obj = stmt.expression.right;
      } else if (t.isVariableDeclaration(stmt) && stmt.declarations.length === 1 && t.isIdentifier(stmt.declarations[0].id) && t.isObjectExpression(stmt.declarations[0].init)) {
        name = stmt.declarations[0].id.name;
        obj = stmt.declarations[0].init;
      }
      if (!name || !BAG_NAME.test(name) || exported.get(name) !== name) continue;
      const b = f.program.scope.getBinding(name);
      if (!b) continue;
      const keys = new Map(); // key -> local
      const seen = new Set();
      let broken = false;
      let spread = false;
      for (const p of obj.properties) {
        if (t.isSpreadElement(p) && t.isMemberExpression(p.argument) && t.isIdentifier(p.argument.property, { name: "exports" })) {
          spread = true;
          continue;
        }
        const k = t.isObjectMethod(p) || t.isObjectProperty(p) ? keyName(p) : null;
        if (k === null) {
          broken = true;
          continue;
        }
        if (seen.has(k)) broken = true;
        seen.add(k);
        let local = null;
        if (t.isObjectMethod(p) && p.kind === "get" && p.body.body.length === 1 && t.isReturnStatement(p.body.body[0]) && t.isIdentifier(p.body.body[0].argument)) local = p.body.body[0].argument.name;
        else if (t.isObjectProperty(p) && t.isIdentifier(p.value)) local = p.value.name;
        if (!local || local === name) continue;
        const lb = f.program.scope.getBinding(local);
        if (!lb || lb.scope !== f.program.scope) continue;
        if (t.isObjectProperty(p) && lb.constantViolations.length) continue; // value was captured, not live
        if (!t.isValidIdentifier(k) && k !== "default") continue;
        // Export under the readable name: the key when it is readable, else the local's own name.
        const readable = (s) => /^[A-Za-z][\w$]{3,}$/.test(s) && !t.isValidIdentifier(s, false) === false;
        let exportName = k;
        if (k !== "default" && !readable(k) && readable(local) && t.isValidIdentifier(local)) exportName = local;
        const already = exported.get(exportName) ?? f.claimed.get(exportName);
        if (already !== undefined && already !== local) continue; // name taken by something else
        f.claimed.set(exportName, local);
        keys.set(k, { local, exportName });
      }
      if (broken || !keys.size) continue;
      bags.set(rel + "\0" + name, { file: rel, name, stmt, obj, keys, spread: spread && keys.has("default"), whole: false, converted: new Set(), residual: 0 });
    }
  }

  // Modules reached in ways we cannot follow keep their bags whole.
  const wholeFiles = new Set();
  const wholeNames = new Map(); // module -> exported names reached through import().then(m => m.name)
  for (const [rel, f] of files) {
    for (const n of f.program.node.body) {
      if (!(t.isImportDeclaration(n) || t.isExportNamedDeclaration(n) || t.isExportAllDeclaration(n)) || !n.source) continue;
      const target = resolve(rel, n.source.value);
      if (!target) continue;
      if (t.isExportAllDeclaration(n) || t.isExportNamedDeclaration(n) || n.specifiers.some((s) => t.isImportNamespaceSpecifier(s))) wholeFiles.add(target);
    }
    for (const m of f.code.matchAll(/import\(\s*["'](\.[^"']+)["']\s*\)(\.then\(\s*\(?(\w+)\)?\s*=>\s*\3\.(\w+)\s*\))?/g)) {
      const target = resolve(rel, m[1]);
      if (!target) continue;
      if (m[2]) {
        if (!wholeNames.has(target)) wholeNames.set(target, new Set());
        wholeNames.get(target).add(m[4]);
      } else wholeFiles.add(target);
    }
  }
  // Follow a name through hub modules (`var XApi = XApiImport; export { XApi }`) to the module that owns the bag.
  const canon = (file, name, depth = 0) => {
    if (bags.has(file + "\0" + name)) return [file, name];
    if (depth > 8) return null;
    const f = files.get(file);
    const local = f && f.exported.get(name);
    if (!local) return null;
    let b = f.program.scope.getBinding(local);
    if (!b) return null;
    if (b.path.isVariableDeclarator() && t.isIdentifier(b.path.node.init) && !b.constantViolations.length) {
      b = f.program.scope.getBinding(b.path.node.init.name);
      if (!b) return null;
    }
    if (!b.path.isImportSpecifier()) return null;
    const target = resolve(file, b.path.parent.source.value);
    return target ? canon(target, exportedName(b.path.node.imported), depth + 1) : null;
  };
  const relSpec = (from, to) => {
    const r = posix.relative(posix.dirname(from), to);
    return r.startsWith(".") ? r : "./" + r;
  };
  for (const [rel] of files) {
    if (!wholeFiles.has(rel) && !wholeNames.has(rel)) continue;
    for (const name of wholeFiles.has(rel) ? files.get(rel).exported.keys() : wholeNames.get(rel)) {
      const c = canon(rel, name);
      const b = c && bags.get(c[0] + "\0" + c[1]);
      if (b && !b.whole) {
        b.whole = true;
        note("module re-exported or namespace-imported");
      }
    }
  }
  for (const b of bags.values()) {
    b.selfConverted = new Set();
    // The module itself may read its own bag: read the local directly when we can.
    const f = files.get(b.file);
    const binding = f.program.scope.getBinding(b.name);
    for (const r of binding.referencePaths) {
      if (t.isExportSpecifier(r.parent)) continue;
      const par = r.parentPath;
      let key = null;
      if (par.isMemberExpression({ object: r.node })) {
        if (!par.node.computed && t.isIdentifier(par.node.property)) key = par.node.property.name;
        else if (par.node.computed && t.isStringLiteral(par.node.property)) key = par.node.property.value;
      }
      const info = key !== null && b.keys.get(key);
      const lb = info && f.program.scope.getBinding(info.local);
      const ok =
        info &&
        lb &&
        r.scope.getBinding(info.local) === lb &&
        !(par.parentPath.isAssignmentExpression({ left: par.node }) || par.parentPath.isUpdateExpression() || par.parentPath.isUnaryExpression({ operator: "delete" })) &&
        !(par.parentPath.isCallExpression({ callee: par.node }) && usesThis(lb.path.node));
      if (!ok) {
        b.whole = true;
        note("read inside its own module");
        continue;
      }
      const parent = par.parentPath;
      const repl = t.identifier(info.local);
      if (parent.isSequenceExpression() && parent.node.expressions.length === 2 && t.isNumericLiteral(parent.node.expressions[0], { value: 0 }) && (parent.parentPath.isCallExpression({ callee: parent.node }) || parent.parentPath.isTaggedTemplateExpression({ tag: parent.node }))) parent.replaceWith(repl);
      else par.replaceWith(repl);
      b.selfConverted.add(key);
      f.dirty = true;
      stats.uses++;
    }
    if (wholeFiles.has(b.file)) {
      b.whole = true;
      note("module re-exported or namespace-imported");
    }
  }

  Object.assign(stats, { found: bags.size, whole: [...bags.values()].filter((b) => b.whole).length, bags: 0, keys: 0, uses: 0, files: 0, removedBags: 0 });
  const exportsToAdd = new Map(); // file -> Map(key -> local)

  // 2. Rewrite consumers.
  for (const [rel, f] of files) {
    const prog = f.program;
    const taken = new Set([...Object.keys(prog.scope.globals || {}), ...Object.keys(prog.scope.bindings)]);
    prog.traverse({
      Scopable(p) {
        for (const k of Object.keys(p.scope.bindings)) taken.add(k);
      },
    });
    for (const n of prog.node.body) {
      if (!t.isImportDeclaration(n) || !n.source.value.startsWith(".")) continue;
      const target = resolve(rel, n.source.value);
      if (!target) continue;
      for (const sp of [...n.specifiers]) {
        if (!t.isImportSpecifier(sp)) continue;
        const c = canon(target, exportedName(sp.imported));
        const bag = c && bags.get(c[0] + "\0" + c[1]);
        if (!bag) continue;
        if (bag.file === rel) {
          bag.whole = true;
          continue;
        }
        const newSource = n.source.value === relSpec(rel, bag.file) || target === bag.file ? n.source.value : relSpec(rel, bag.file);
        const importBinding = prog.scope.getBinding(sp.local.name);
        if (!importBinding || importBinding.constantViolations.length) {
          bag.whole = true;
          continue;
        }
        // `var XApi = XApiImport;` alias
        const refs = [];
        const alias = [];
        for (const r of importBinding.referencePaths) {
          if (r.parentPath.isVariableDeclarator({ init: r.node }) && t.isIdentifier(r.parent.id) && r.parentPath.parentPath.parentPath.isProgram()) {
            const ab = prog.scope.getBinding(r.parent.id.name);
            if (ab && !ab.constantViolations.length) {
              alias.push({ declarator: r.parentPath, binding: ab });
              refs.push(...ab.referencePaths);
              continue;
            }
          }
          refs.push(r);
        }
        const base = bag.name.replace(BAG_SUFFIX, "");
        const uses = new Map(); // key -> [{path, member, jsx}]
        let residual = 0;
        for (const r of refs) {
          const par = r.parentPath;
          if (par.isExportSpecifier()) continue; // hub re-export: dropped later when nobody imports it
          let key = null;
          let jsx = false;
          let sub = null;
          if (par.isMemberExpression({ object: r.node })) {
            if (!par.node.computed && t.isIdentifier(par.node.property)) key = par.node.property.name;
            else if (par.node.computed && t.isStringLiteral(par.node.property)) key = par.node.property.value;
          } else if (par.isJSXMemberExpression({ object: r.node }) && t.isJSXIdentifier(par.node.property)) {
            key = par.node.property.name;
            jsx = true;
          }
          // `...t.exports` keys live on the default export.
          if (key !== null && bag.spread && !bag.keys.has(key) && !jsx && !par.parentPath.isCallExpression({ callee: par.node })) {
            sub = key;
            key = "default";
          }
          const ok =
            key !== null &&
            bag.keys.has(key) &&
            !(par.parentPath.isAssignmentExpression({ left: par.node }) || par.parentPath.isUpdateExpression() || par.parentPath.isUnaryExpression({ operator: "delete" })) &&
            !(par.parentPath.isCallExpression({ callee: par.node }) && usesThis(files.get(bag.file).program.scope.getBinding(bag.keys.get(key).local).path.node));
          if (!ok) {
            residual++;
            if (key === null) {
              bag.whole = true;
              note("bag passed or computed");
            } else note(bag.keys.has(key) ? "assigned or this-call" : "key not convertible");
            continue;
          }
          if (!uses.has(key)) uses.set(key, []);
          uses.get(key).push({ path: par, jsx, sub });
        }
        if (!uses.size) {
          if (!residual) {
            f.dirty = true;
            (f.pending = f.pending || []).push({ spec: sp, decl: n, alias });
          }
          bag.residual += residual;
          continue;
        }
        const specs = [];
        for (const [key, list] of uses) {
          const needsUpper = list.some((u) => u.jsx);
          const { local: ownerLocal, exportName } = bag.keys.get(key);
          let local = exportName === "default" ? base : exportName;
          const good = (s) => s.length >= 3 && !taken.has(s) && (!needsUpper || /^[A-Z]/.test(s));
          if (!good(local)) {
            local = `${base}_${exportName}`;
            for (let i = 2; taken.has(local); i++) local = `${base}_${exportName}${i}`;
          }
          taken.add(local);
          specs.push(exportName === "default" ? t.importDefaultSpecifier(t.identifier(local)) : t.importSpecifier(t.identifier(local), t.identifier(exportName)));
          for (const u of list) {
            const parent = u.path.parentPath;
            if (u.sub) {
              u.path.replaceWith(t.isValidIdentifier(u.sub) ? t.memberExpression(t.identifier(local), t.identifier(u.sub)) : t.memberExpression(t.identifier(local), t.stringLiteral(u.sub), true));
              stats.uses++;
              continue;
            }
            const repl = u.jsx ? t.jsxIdentifier(local) : t.identifier(local);
            if (!u.jsx && parent.isSequenceExpression() && parent.node.expressions.length === 2 && t.isNumericLiteral(parent.node.expressions[0], { value: 0 }) && (parent.parentPath.isCallExpression({ callee: parent.node }) || parent.parentPath.isTaggedTemplateExpression({ tag: parent.node }))) parent.replaceWith(repl);
            else u.path.replaceWith(repl);
            stats.uses++;
          }
          bag.converted.add(key);
          if (!exportsToAdd.has(bag.file)) exportsToAdd.set(bag.file, new Map());
          exportsToAdd.get(bag.file).set(bag.name + "\0" + key, { local: ownerLocal, exportName });
        }
        bag.residual += residual;
        const at = prog.node.body.indexOf(n);
        prog.node.body.splice(at + 1, 0, t.importDeclaration(specs, t.stringLiteral(newSource)));
        f.dirty = true;
        f.pending = f.pending || [];
        f.pending.push({ spec: sp, decl: n, alias });
      }
    }
  }

  // Remove an import specifier; keep a bare `import "x"` when nothing else imports that module (it may run side effects).
  const dropSpecifier = (f, decl, spec) => {
    decl.specifiers = decl.specifiers.filter((s) => s !== spec);
    if (decl.specifiers.length) return;
    const body = f.program.node.body;
    const others = body.some((n) => n !== decl && t.isImportDeclaration(n) && n.source.value === decl.source.value && n.specifiers.length);
    if (others) body.splice(body.indexOf(decl), 1);
    else if (!body.some((n) => n !== decl && t.isImportDeclaration(n) && n.source.value === decl.source.value && !n.specifiers.length)) body.splice(body.indexOf(decl), 1, t.importDeclaration([], t.stringLiteral(decl.source.value)));
    else body.splice(body.indexOf(decl), 1);
  };

  // 3. Drop consumer-side bag imports that are no longer read.
  for (const [rel, f] of files) {
    if (!f.pending) continue;
    f.program.scope.crawl();
    for (const { alias } of f.pending)
      for (const a of alias) {
        const ab = f.program.scope.getBinding(a.declarator.node.id.name);
        if (ab && !ab.referencePaths.length) a.declarator.remove();
      }
    f.program.scope.crawl();
    for (const { spec, decl } of f.pending) {
      const b = f.program.scope.getBinding(spec.local.name);
      if (b && !b.referencePaths.length) {
        dropSpecifier(f, decl, spec);
      }
    }
  }
  // 3b. Hub modules re-exported the bag for their importers: drop re-exports nobody imports any more.
  for (let round = 0; round < 20; round++) {
    const wanted = new Set();
    for (const [rel, f] of files)
      for (const n of f.program.node.body) {
        if (!t.isImportDeclaration(n) || !n.source.value.startsWith(".")) continue;
        const target = resolve(rel, n.source.value);
        if (target) for (const sp of n.specifiers) if (t.isImportSpecifier(sp)) wanted.add(target + "\0" + exportedName(sp.imported));
        else if (target && t.isImportDefaultSpecifier(sp)) wanted.add(target + "\0default");
      }
    let changed = 0;
    for (const [rel, f] of files) {
      if (wholeFiles.has(rel)) continue;
      const touched = [];
      for (const n of f.program.node.body.slice()) {
        if (!t.isExportNamedDeclaration(n) || n.source || n.declaration) continue;
        const keep = n.specifiers.filter((sp) => {
          if (!t.isExportSpecifier(sp)) return true;
          const c = canon(rel, exportedName(sp.exported));
          const b = c && bags.get(c[0] + "\0" + c[1]);
          if (!b || b.file === rel || b.whole) return true; // only hubs of bags we can account for
          if (wanted.has(rel + "\0" + exportedName(sp.exported))) return true;
          touched.push(sp.local.name);
          return false;
        });
        if (keep.length === n.specifiers.length) continue;
        changed++;
        n.specifiers = keep;
        if (!keep.length) f.program.node.body.splice(f.program.node.body.indexOf(n), 1);
        f.dirty = true;
      }
      if (!touched.length) continue;
      f.program.scope.crawl();
      for (const name of touched) {
        const ab = f.program.scope.getBinding(name);
        if (!ab || ab.referencePaths.length) continue;
        if (ab.path.isVariableDeclarator()) {
          const initName = t.isIdentifier(ab.path.node.init) ? ab.path.node.init.name : null;
          const d = ab.path.parentPath;
          if (d.node.declarations.length === 1 && initName) {
            d.remove();
            f.program.scope.crawl();
            const ib = f.program.scope.getBinding(initName);
            if (ib && ib.path.isImportSpecifier() && !ib.referencePaths.length) dropSpecifier(f, ib.path.parent, ib.path.node);
          }
        } else if (ab.path.isImportSpecifier()) dropSpecifier(f, ab.path.parent, ab.path.node);
        f.program.scope.crawl();
      }
      f.program.scope.crawl();
    }
    if (!changed) break;
  }
  // Bags still read after rewriting need their remaining reads counted from scratch.
  for (const b of bags.values()) {
    if (!b.converted.size) continue;
    stats.bags++;
    stats.keys += b.converted.size;
    const f = files.get(b.file);
    // 4. Export the converted names from the owning module.
    const adds = exportsToAdd.get(b.file);
    const specs = [];
    for (const k of b.converted) {
      const { local, exportName } = adds.get(b.name + "\0" + k);
      if (f.exported.get(exportName) === local) continue;
      specs.push(t.exportSpecifier(t.identifier(local), t.identifier(exportName)));
      f.exported.set(exportName, local);
    }
    if (specs.length) f.program.node.body.push(t.exportNamedDeclaration(null, specs));
    f.dirty = true;
  }
  // 5. Prune the converted getters when nothing can reach the bag any more.
  for (const b of bags.values()) {
    if ((!b.converted.size && !b.selfConverted.size) || b.whole) continue;
    const f = files.get(b.file);
    // Residual reads (computed keys, unconvertible keys) still need those getters.
    const needed = b.residual > 0;
    b.obj.properties = b.obj.properties.filter((p) => needed || !(b.converted.has(keyName(p)) || b.selfConverted.has(keyName(p)) || true));
    if (!b.obj.properties.length) {
      const body = f.program.node.body;
      body.splice(body.indexOf(b.stmt), 1);
      for (const n of body.slice()) {
        if (t.isExportNamedDeclaration(n) && !n.source) n.specifiers = n.specifiers.filter((s) => !(t.isIdentifier(s.local, { name: b.name })));
        if (t.isExportNamedDeclaration(n) && !n.declaration && !n.source && !n.specifiers.length) body.splice(body.indexOf(n), 1);
        if (t.isVariableDeclaration(n)) {
          n.declarations = n.declarations.filter((d) => !(t.isIdentifier(d.id, { name: b.name }) && !d.init));
          if (!n.declarations.length) body.splice(body.indexOf(n), 1);
        }
      }
      stats.removedBags++;
    }
  }
  for (const [rel, f] of files) {
    if (!f.dirty) continue;
    stats.files++;
    fs.writeFileSync(posix.join(root, rel), gen(f.ast, { jsescOption: { minimal: true } }).code + "\n");
  }
  stats.why = why;
  return stats;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) console.log("named-exports:", JSON.stringify(namedExportsDir(process.argv[2])));
