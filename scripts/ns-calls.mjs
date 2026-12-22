#!/usr/bin/env node
// Bundler-style calls on package namespaces become ordinary imports.
//
// The bundle reached package exports through a namespace object and called them as `(0, NS.name)(...)` so that
// `this` is undefined. Written by hand that is just an imported function: `import dynamic from "next/dynamic"` and
// `dynamic(...)`, or `import { useRouter } from "next/router"` and `useRouter()`. A plain call of an imported binding
// also runs with `this` undefined, and named imports are live bindings like namespace members, so the calls behave the
// same. Only the packages and members in TABLE are rewritten; `.default` on a namespace is the package's default
// export (module.exports for CommonJS packages), exactly what a default import gives.
//
// For next/dynamic the call also carried `loadableGenerated: { modules: [<numbers>] }`, the bundle's own module ids
// that Next's compiler adds to every dynamic() call. Those ids mean nothing in this tree; with a default import Next
// adds its own, so the stale entry is dropped (only when it is exactly that shape).
//
// A name already bound or referenced in the file is never reused: an existing named import of the same member is
// used as is, otherwise the call is left alone. When the namespace is no longer referenced its declaration is turned
// into the new import in place, so module evaluation order is unchanged; otherwise the new import goes right after it.
//
//   node scripts/ns-calls.mjs <modules dir>
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import generate from "@babel/generator";
import * as t from "@babel/types";

const traverse = traverseModule.default || traverseModule;
const gen = generate.default || generate;

// package -> { default: local name for the default export, named: [members imported by their own name] }
export const TABLE = {
  classnames: { default: "classNames" },
  "crypto-js/sha256": { default: "sha256" },
  "fast-json-stable-stringify": { default: "stableStringify" },
  md5: { default: "md5" },
  "next/dynamic": { default: "dynamic" },
  "object-sizeof": { default: "sizeof" },
  "next/router": { named: ["useRouter"] },
  react: { named: ["createContext", "useCallback", "useMemo"] },
  "react-dom": { named: ["createPortal", "preconnect"] },
  "react-dom/server": { named: ["renderToStaticMarkup"] },
};
for (const m of ["capitalize", "merge", "omit", "pick", "range", "snakeCase", "sortBy", "uniqBy"]) TABLE[`lodash/${m}`] = { default: m };

const isStaleLoadable = (q) =>
  t.isObjectProperty(q) &&
  !q.computed &&
  t.isIdentifier(q.key, { name: "loadableGenerated" }) &&
  t.isObjectExpression(q.value) &&
  q.value.properties.length === 1 &&
  t.isObjectProperty(q.value.properties[0]) &&
  t.isIdentifier(q.value.properties[0].key, { name: "modules" }) &&
  t.isArrayExpression(q.value.properties[0].value) &&
  q.value.properties[0].value.elements.every((e) => t.isNumericLiteral(e));

export function nsCallsFile(code) {
  const ast = parse(code, { sourceType: "module", plugins: ["jsx"] });
  const stats = { calls: 0, loadable: 0 };
  const program = ast.program;
  // Existing named / default imports per source, so a member already imported is reused.
  const existing = new Map();
  for (const n of program.body) {
    if (!t.isImportDeclaration(n) || n.importKind === "type") continue;
    for (const s of n.specifiers) {
      const key = t.isImportDefaultSpecifier(s) ? "default" : t.isImportSpecifier(s) ? (t.isIdentifier(s.imported) ? s.imported.name : s.imported.value) : null;
      if (key) existing.set(`${n.source.value}\0${key}`, s.local.name);
    }
  }
  const added = new Map(); // namespace decl -> Map(member -> local)
  const touched = new Set();
  const reserved = new Set();
  traverse(ast, {
    CallExpression(p) {
      let callee = p.node.callee;
      if (!(t.isSequenceExpression(callee) && callee.expressions.length === 2 && t.isNumericLiteral(callee.expressions[0], { value: 0 }))) return;
      const m = callee.expressions[1];
      if (!t.isMemberExpression(m) || m.computed || !t.isIdentifier(m.object) || !t.isIdentifier(m.property)) return;
      const b = p.scope.getBinding(m.object.name);
      if (!b || b.kind !== "module" || !t.isImportNamespaceSpecifier(b.path.node)) return;
      const decl = b.path.parent;
      const spec = TABLE[decl.source.value];
      const member = m.property.name;
      if (!spec) return;
      const wanted = member === "default" ? spec.default : spec.named?.includes(member) ? member : null;
      if (!wanted) return;
      let local = existing.get(`${decl.source.value}\0${member}`);
      const pending = !local && added.get(decl)?.get(member);
      if (pending) {
        // Added for an earlier call in this file; nothing in scope here may shadow it.
        if (p.scope.hasBinding(pending)) return;
        local = pending;
      } else if (local) {
        // The existing binding must be what this call site sees.
        const lb = p.scope.getBinding(local);
        if (!lb || lb.kind !== "module") return;
      } else {
        const progScope = p.scope.getProgramParent();
        const taken = (n) => reserved.has(n) || progScope.hasBinding(n) || progScope.hasGlobal(n) || p.scope.hasBinding(n);
        if (taken(wanted)) return;
        local = wanted;
        reserved.add(local);
        if (!added.has(decl)) added.set(decl, new Map());
        added.get(decl).set(member, local);
      }
      if (decl.source.value === "next/dynamic" && member === "default") {
        const opts = p.node.arguments[1];
        if (t.isObjectExpression(opts)) {
          const before = opts.properties.length;
          opts.properties = opts.properties.filter((q) => !isStaleLoadable(q));
          stats.loadable += before - opts.properties.length;
        }
      }
      p.get("callee").replaceWith(t.identifier(local));
      touched.add(m.object.name);
      stats.calls++;
    },
  });
  if (!stats.calls) return { code, stats };
  traverse(ast, {
    Program(p) {
      p.scope.crawl();
      const body = program.body;
      for (const [decl, members] of added) {
        const specs = [...members].map(([member, local]) => (member === "default" ? t.importDefaultSpecifier(t.identifier(local)) : t.importSpecifier(t.identifier(local), t.identifier(member))));
        specs.sort((a, b) => (t.isImportDefaultSpecifier(a) ? -1 : t.isImportDefaultSpecifier(b) ? 1 : 0));
        const ns = decl.specifiers.find((s) => t.isImportNamespaceSpecifier(s));
        const nb = ns && p.scope.getBinding(ns.local.name);
        if (ns && nb && nb.referencePaths.length === 0 && decl.specifiers.length === 1) decl.specifiers = specs;
        else body.splice(body.indexOf(decl) + 1, 0, t.importDeclaration(specs, t.stringLiteral(decl.source.value)));
      }
      // A namespace whose calls all went through an import that already existed: keep the module as a bare import.
      for (const n of body) {
        if (!t.isImportDeclaration(n) || added.has(n)) continue;
        const ns = n.specifiers.find((s) => t.isImportNamespaceSpecifier(s));
        if (!ns || !touched.has(ns.local.name)) continue;
        const nb = p.scope.getBinding(ns.local.name);
        if (nb && nb.referencePaths.length === 0) n.specifiers = n.specifiers.filter((s) => s !== ns);
      }
      p.stop();
    },
  });
  return { code: gen(ast, { jsescOption: { minimal: true } }).code + "\n", stats };
}

function jsxFiles(dir, rel = "") {
  return fs
    .readdirSync(path.join(dir, rel), { withFileTypes: true })
    .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0))
    .flatMap((e) => {
      const r = rel ? `${rel}/${e.name}` : e.name;
      return e.isDirectory() ? jsxFiles(dir, r) : e.name.endsWith(".jsx") ? [r] : [];
    });
}

export function nsCallsDir(dir) {
  const total = { files: 0, calls: 0, loadable: 0 };
  for (const rel of jsxFiles(dir)) {
    const file = path.join(dir, rel);
    const before = fs.readFileSync(file, "utf8");
    if (!before.includes("(0, ")) continue;
    const { code, stats } = nsCallsFile(before);
    if (code === before) continue;
    fs.writeFileSync(file, code);
    total.files++;
    for (const k of Object.keys(stats)) total[k] += stats[k];
  }
  return total;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) console.log("ns-calls:", JSON.stringify(nsCallsDir(process.argv[2])));
