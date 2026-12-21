// Turn the bundler's package shims into plain ES imports.
//
//   import * as HeadlessuiReactPackage from "@headlessui/react";
//   const HeadlessuiReactImport = { N: HeadlessuiReactPackage["Dialog"] };
//   var HeadlessuiReact = HeadlessuiReactImport;   ... <HeadlessuiReact.N> ...
// becomes
//   import { Dialog } from "@headlessui/react";    ... <Dialog> ...
//
// and plain namespace aliases (`const ReactImport = ReactPackage; var React = ReactImport;`)
// become `import * as React from "react"`. A shim is only rewritten when every use of it
// (through any alias) is a static member read; otherwise it is left exactly as it was.
//   node scripts/native-imports.mjs <modules dir>
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import generate from "@babel/generator";
import * as t from "@babel/types";

const traverse = traverseModule.default || traverseModule;
const gen = generate.default || generate;
const pascal = (s) =>
  s
    .replace(/^@/, "")
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean)
    .map((x) => x[0].toUpperCase() + x.slice(1))
    .join("") || "Dependency";
const validId = (n) => t.isValidIdentifier(n, false) && !["default", "arguments", "eval", "undefined"].includes(n);

// Classify the top-level package shims, namespace imports and aliases of a module body.
// Remove declarators (and statements left empty) from a module body.
function dropDeclarators(body, doomed) {
  if (!doomed.size) return;
  for (let i = body.length - 1; i >= 0; i--) {
    const n = body[i];
    if (!t.isVariableDeclaration(n) || !n.declarations.some((d) => doomed.has(d))) continue;
    n.declarations = n.declarations.filter((d) => !doomed.has(d));
    if (!n.declarations.length) body.splice(i, 1);
  }
}

export function classify(body) {
  const nsSource = new Map(); // namespace local -> source
  for (const n of body)
    if (t.isImportDeclaration(n) && n.specifiers.length === 1 && t.isImportNamespaceSpecifier(n.specifiers[0]))
      nsSource.set(n.specifiers[0].local.name, n.source.value);

  const kind = new Map(); // name -> {type:"ns"|"shim"|"alias", ...}
  for (const [name, source] of nsSource) kind.set(name, { type: "ns", source, root: name });
  const declOf = new Map(); // name -> declaration statement node
  let progress = true;
  while (progress) {
    progress = false;
    for (const n of body) {
      if (!t.isVariableDeclaration(n)) continue;
      for (const d of n.declarations) {
      if (!t.isIdentifier(d.id) || !d.init || kind.has(d.id.name)) continue;
      const name = d.id.name;
      if (t.isIdentifier(d.init) && kind.has(d.init.name)) {
        const parent = kind.get(d.init.name);
        kind.set(name, { type: "alias", of: d.init.name, root: parent.root, source: parent.source, props: parent.props });
        declOf.set(name, d);
        progress = true;
      } else if (
        t.isObjectExpression(d.init) &&
        d.init.properties.length &&
        d.init.properties.every(
          (q) =>
            t.isObjectProperty(q) &&
            !q.computed &&
            (t.isIdentifier(q.key) || t.isStringLiteral(q.key)) &&
            t.isMemberExpression(q.value) &&
            t.isIdentifier(q.value.object) &&
            nsSource.has(q.value.object.name) &&
            (q.value.computed ? t.isStringLiteral(q.value.property) : t.isIdentifier(q.value.property)),
        )
      ) {
        const src = nsSource.get(d.init.properties[0].value.object.name);
        if (!d.init.properties.every((q) => nsSource.get(q.value.object.name) === src)) continue;
        const props = new Map();
        for (const q of d.init.properties)
          props.set(
            t.isIdentifier(q.key) ? q.key.name : q.key.value,
            q.value.computed ? q.value.property.value : q.value.property.name,
          );
        kind.set(name, { type: "shim", source: src, props, root: name, nsRefs: d.init.properties.map((q) => q.value.object.name) });
        declOf.set(name, d);
        progress = true;
      }
      }
    }
  }
  return { nsSource, kind, declOf };
}

// `import * as ns from source; const local = { key: ns["name"], ... }`
export function shimDeclarations(local, h, ns) {
  return [
    t.importDeclaration([t.importNamespaceSpecifier(t.identifier(ns))], t.stringLiteral(h.source)),
    t.variableDeclaration("const", [
      t.variableDeclarator(
        t.identifier(local),
        t.objectExpression(
          [...h.props].map(([k, v]) =>
            t.objectProperty(validId(k) ? t.identifier(k) : t.stringLiteral(k), t.memberExpression(t.identifier(ns), t.stringLiteral(v), true)),
          ),
        ),
      ),
    ]),
  ];
}

// hubs(sourceSpecifier, importedName) -> {type:"ns"|"shim", source, props} | null
function materialise(body, used, hubs) {
  const fresh = (base) => {
    let n = base;
    for (let i = 2; used.has(n); i++) n = base + i;
    used.add(n);
    return n;
  };
  const made = [];
  for (let i = 0; i < body.length; i++) {
    const n = body[i];
    if (!t.isImportDeclaration(n) || !n.source.value.startsWith(".")) continue;
    const add = [];
    n.specifiers = n.specifiers.filter((sp) => {
      if (!t.isImportSpecifier(sp)) return true;
      const imported = t.isIdentifier(sp.imported) ? sp.imported.name : sp.imported.value;
      const h = hubs(n.source.value, imported, sp.local.name);
      if (!h) return true;
      const local = sp.local.name;
      if (h.type === "ns") {
        add.push(t.importDeclaration([t.importNamespaceSpecifier(t.identifier(local))], t.stringLiteral(h.source)));
      } else {
        made.push(local);
        add.push(...shimDeclarations(local, h, fresh(local + "Package")));
      }
      return false;
    });
    if (!add.length) continue;
    if (n.specifiers.length) body.splice(i + 1, 0, ...add);
    else body.splice(i, 1, ...add);
    i += add.length - (n.specifiers.length ? 0 : 1);
  }
  return made;
}

export function transformSource(code, hubs = null) {
  const ast = parse(code, { sourceType: "module", plugins: ["jsx"] });
  let program;
  traverse(ast, {
    Program(p) {
      program = p;
      p.stop();
    },
  });
  const body = program.node.body;
  const scope = program.scope;
  const stats = { shims: 0, namespaces: 0, skipped: 0 };

  // Every identifier spelling in the file: new local names must avoid all of them.
  const used = new Set();
  traverse(ast, {
    Identifier(p) {
      if (p.isReferencedIdentifier() || p.isBindingIdentifier()) used.add(p.node.name);
    },
    JSXIdentifier(p) {
      if (!p.parentPath.isJSXAttribute()) used.add(p.node.name);
    },
  });

  // 0. Shims that another module owns and this one imports (hub exports) become local
  //    declarations first, so the passes below can rewrite them like any other shim.
  const mat = hubs ? materialise(body, used, hubs) : [];

  // 1. Classify top-level declarations.
  const { nsSource, kind, declOf } = classify(body);
  if (!nsSource.size) return null;
  scope.crawl();

  // 2. Rewrite shims.
  const importNames = new Map(); // `${source}\0${imported}` -> local name
  const wanted = new Map(); // source -> Map(imported -> local)
  const claim = (source, imported, jsx) => {
    const k = source + "\0" + imported;
    if (importNames.has(k)) return importNames.get(k);
    const base = imported === "default" ? pascal(source.split("/").pop().replace(/\.[cm]?js$/, "")) : imported;
    const pkg = pascal(source.replace(/^@[^/]+\//, "").split("/")[0]);
    const cap = (n) => (jsx && /^[a-z]/.test(n) ? n[0].toUpperCase() + n.slice(1) : n);
    const candidates = [cap(base), cap(pkg + pascal(base))];
    let local = candidates.find((c) => validId(c) && !used.has(c));
    for (let i = 2; !local; i++) {
      const c = candidates[1] + i;
      if (!used.has(c)) local = c;
    }
    used.add(local);
    importNames.set(k, local);
    if (!wanted.has(source)) wanted.set(source, new Map());
    wanted.get(source).set(imported, local);
    return local;
  };
  const refsOf = (name) => scope.getBinding(name)?.referencePaths || [];
  const memberKey = (r) => {
    const m = r.parent;
    if (t.isMemberExpression(m) && m.object === r.node) {
      if (!m.computed && t.isIdentifier(m.property)) return { key: m.property.name, host: r.parentPath, jsx: false };
      if (m.computed && t.isStringLiteral(m.property)) return { key: m.property.value, host: r.parentPath, jsx: false };
    }
    if (t.isJSXMemberExpression(m) && m.object === r.node) return { key: m.property.name, host: r.parentPath, jsx: true };
    return null;
  };
  const writes = (r) => {
    const p = r.parentPath;
    return (
      (t.isAssignmentExpression(p.parent) && p.parent.left === p.node) ||
      t.isUpdateExpression(p.parent) ||
      (t.isUnaryExpression(p.parent, { operator: "delete" }))
    );
  };
  const shimRoots = [...kind].filter(([, v]) => v.type === "shim").map(([n]) => n);
  const aliasesOf = (root) => {
    const out = [];
    const walk = (n) => {
      for (const [a, v] of kind) if (v.type === "alias" && v.of === n) (out.push(a), walk(a));
    };
    walk(root);
    return out;
  };
  const removedDecls = new Set();
  for (const root of shimRoots) {
    const info = kind.get(root);
    const names = [root, ...aliasesOf(root)];
    const uses = [];
    let ok = true;
    for (const nm of names) {
      for (const r of refsOf(nm)) {
        // the alias declarations themselves are not uses
        const decl = r.parentPath;
        if (t.isVariableDeclarator(decl.node) && decl.node.init === r.node && names.includes(decl.node.id.name)) continue;
        const mk = memberKey(r);
        if (!mk || !info.props.has(mk.key) || writes(r)) {
          ok = false;
          break;
        }
        uses.push({ r, ...mk });
      }
      if (!ok) break;
    }
    if (!ok) {
      stats.skipped++;
      continue;
    }
    for (const u of uses) {
      const local = claim(info.source, info.props.get(u.key), u.jsx);
      u.host.replaceWith(u.jsx ? t.jsxIdentifier(local) : t.identifier(local));
    }
    for (const nm of names) removedDecls.add(declOf.get(nm));
    stats.shims++;
  }
  dropDeclarators(body, removedDecls);
  scope.crawl();

  // 3. Plain namespace aliases: `import * as P; const I = P; var A = I;` -> `import * as A`.
  for (const [nsName, source] of nsSource) {
    const chain = [...kind].filter(([, v]) => v.type === "alias" && v.root === nsName && !v.props);
    if (!chain.length) continue;
    const aliasNames = chain.map(([n]) => n).filter((n) => scope.getBinding(n));
    if (!aliasNames.length) continue;
    // Final aliases: those that are not themselves aliased further.
    const finals = aliasNames.filter((n) => !chain.some(([, v]) => v.of === n));
    const target = finals.sort((a, b) => refsOf(b).length - refsOf(a).length)[0];
    if (!target) continue;
    const tb = scope.getBinding(target);
    const all = [nsName, ...aliasNames];
    let ok = !scope.getBinding(nsName)?.constantViolations.length;
    const direct = refsOf(nsName).filter((r) => !(t.isVariableDeclarator(r.parent) && aliasNames.includes(r.parent.id.name)));
    if (direct.length) ok = false; // namespace used directly: leave as is
    for (const nm of aliasNames) {
      const b = scope.getBinding(nm);
      if (b.constantViolations.length) ok = false;
      for (const r of b.referencePaths) {
        if (t.isVariableDeclarator(r.parent) && aliasNames.includes(r.parent.id.name)) continue;
        if (r.scope.getBinding(target) !== tb) ok = false;
      }
    }
    if (!ok) {
      stats.skipped++;
      continue;
    }
    for (const nm of aliasNames) {
      for (const r of scope.getBinding(nm).referencePaths) {
        if (t.isVariableDeclarator(r.parent) && aliasNames.includes(r.parent.id.name)) continue;
        if (t.isJSXIdentifier(r.node)) r.node.name = target;
        else r.node.name = target;
      }
    }
    const kill = new Set(aliasNames.map((n) => declOf.get(n)));
    dropDeclarators(body, kill);
    for (const n of body)
      if (t.isImportDeclaration(n) && n.specifiers.length === 1 && t.isImportNamespaceSpecifier(n.specifiers[0]) && n.specifiers[0].local.name === nsName)
        n.specifiers[0].local = t.identifier(target);
    stats.namespaces++;
  }

  // 4. Emit the named imports in place of the namespace import of each source and drop
  //    namespace imports nothing uses any more (a bare import stays when nothing else
  //    imports that source, because side effects may matter).
  scope.crawl();
  const out = [];
  const emitted = new Set();
  for (const n of body) {
    if (t.isImportDeclaration(n) && n.specifiers.length === 1 && t.isImportNamespaceSpecifier(n.specifiers[0])) {
      const local = n.specifiers[0].local.name;
      const b = scope.getBinding(local);
      if (!b || b.referenced) {
        out.push(n);
        continue;
      }
      const source = n.source.value;
      if (wanted.has(source) && !emitted.has(source)) {
        const specs = [];
        let def = null;
        for (const [imported, loc] of wanted.get(source)) {
          if (imported === "default") def = t.importDefaultSpecifier(t.identifier(loc));
          else specs.push(t.importSpecifier(t.identifier(loc), validId(imported) ? t.identifier(imported) : t.stringLiteral(imported)));
        }
        out.push(t.importDeclaration([...(def ? [def] : []), ...specs], t.stringLiteral(source)));
        emitted.add(source);
      } else if (!wanted.has(source) && !body.some((x) => x !== n && t.isImportDeclaration(x) && x.source.value === source && x.specifiers.length)) {
        out.push(t.importDeclaration([], t.stringLiteral(source)));
      }
      continue;
    }
    out.push(n);
  }
  program.node.body = out;
  // `(0, fn)(x)` -> `fn(x)` when fn is a plain identifier.
  traverse(ast, {
    CallExpression(p) {
      const c = p.node.callee;
      if (t.isSequenceExpression(c) && c.expressions.length === 2 && t.isNumericLiteral(c.expressions[0], { value: 0 }) && t.isIdentifier(c.expressions[1]))
        p.node.callee = c.expressions[1];
    },
  });
  // A materialised shim that could not be rewritten is not worth a local copy: redo the
  // module leaving those imports alone.
  const stuck = mat.filter((n) => program.node.body.some((x) => t.isVariableDeclaration(x) && x.declarations.some((d) => t.isIdentifier(d.id, { name: n }))));
  if (stuck.length) return transformSource(code, (src, imp, local) => (stuck.includes(local) ? null : hubs(src, imp, local)));
  if (!stats.shims && !stats.namespaces) return null;
  return { code: gen(ast, { jsescOption: { minimal: true } }).code + "\n", stats };
}

const importedName = (x) => (t.isIdentifier(x) ? x.name : x.value);

// What each module exports that is really a package: export name -> {type, source, props}.
function packageExports(body) {
  const { kind } = classify(body);
  const out = new Map();
  for (const n of body) {
    if (!t.isExportNamedDeclaration(n) || n.source || n.declaration) continue;
    for (const sp of n.specifiers) {
      const k = kind.get(sp.local.name);
      if (!k || k.source.startsWith(".")) continue; // only packages can move between modules
      out.set(importedName(sp.exported), k.props ? { type: "shim", source: k.source, props: k.props } : { type: "ns", source: k.source });
    }
  }
  return out;
}

// Rewrite a whole modules directory: shims imported from hub modules become package
// imports in their consumers, hub exports nobody imports any more are dropped, and then
// every module is simplified once more so the hubs lose their now-unused shims.
export function transformDir(dir) {
  const files = fs.readdirSync(dir, { recursive: true }).filter((x) => x.endsWith(".jsx")).map((x) => x.split(path.sep).join("/"));
  const total = { files: 0, shims: 0, namespaces: 0, skipped: 0, hubImports: 0, prunedExports: 0 };
  const parseBody = (code) => parse(code, { sourceType: "module", plugins: ["jsx"] }).program.body;
  const exportsOf = new Map();
  for (const f of files) {
    const e = packageExports(parseBody(fs.readFileSync(path.join(dir, f), "utf8")));
    if (e.size) exportsOf.set(f, e);
  }
  const resolve = (from, spec) => path.posix.normalize(path.posix.join(path.posix.dirname(from), spec));
  const apply = (f, hubs) => {
    const file = path.join(dir, f);
    const r = transformSource(fs.readFileSync(file, "utf8"), hubs);
    if (!r) return;
    fs.writeFileSync(file, r.code);
    total.files++;
    for (const k of ["shims", "namespaces", "skipped"]) total[k] += r.stats[k];
  };
  for (const f of files)
    apply(f, (spec, name) => {
      const hit = exportsOf.get(resolve(f, spec))?.get(name);
      if (hit) total.hubImports++;
      return hit || null;
    });
  // Which exports of the hubs are still imported anywhere?
  const stillUsed = new Map(); // file -> Set(names) | "all"
  const mark = (target, name) => {
    if (!exportsOf.has(target)) return;
    if (name === "*") stillUsed.set(target, "all");
    else if (stillUsed.get(target) !== "all") (stillUsed.get(target) || stillUsed.set(target, new Set()).get(target)).add(name);
  };
  for (const f of files) {
    for (const n of parseBody(fs.readFileSync(path.join(dir, f), "utf8"))) {
      if (!(t.isImportDeclaration(n) || t.isExportNamedDeclaration(n) || t.isExportAllDeclaration(n)) || !n.source || !n.source.value.startsWith(".")) continue;
      const target = resolve(f, n.source.value);
      if (t.isExportAllDeclaration(n)) mark(target, "*");
      else if (!n.specifiers.length) continue;
      else
        for (const sp of n.specifiers) {
          if (t.isImportSpecifier(sp) || t.isExportSpecifier(sp)) mark(target, importedName(t.isImportSpecifier(sp) ? sp.imported : sp.local));
          else mark(target, "*");
        }
    }
  }
  // Modules reached by a dynamic import() keep every export.
  for (const f of files) {
    const code = fs.readFileSync(path.join(dir, f), "utf8");
    for (const m of code.matchAll(/import\(\s*["'](\.[^"']+)["']\s*\)/g)) mark(resolve(f, m[1]), "*");
  }
  for (const [f, e] of exportsOf) {
    const used = stillUsed.get(f);
    if (used === "all") continue;
    const file = path.join(dir, f);
    const ast = parse(fs.readFileSync(file, "utf8"), { sourceType: "module", plugins: ["jsx"] });
    let changed = false;
    ast.program.body = ast.program.body.filter((n) => {
      if (!t.isExportNamedDeclaration(n) || n.source || n.declaration) return true;
      n.specifiers = n.specifiers.filter((sp) => {
        const keep = !e.has(importedName(sp.exported)) || used?.has(importedName(sp.exported));
        if (!keep) (total.prunedExports++, (changed = true));
        return keep;
      });
      return n.specifiers.length > 0;
    });
    if (changed) fs.writeFileSync(file, gen(ast, { jsescOption: { minimal: true } }).code + "\n");
  }
  for (const f of files) apply(f, null);
  return total;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log("native-imports:", JSON.stringify(transformDir(process.argv[2])));
}
