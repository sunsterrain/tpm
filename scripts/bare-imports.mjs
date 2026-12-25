// The bundle lists every file it had loaded, used or not, so the source was full of `import "../ChatPage.jsx"`
// lines that fetch a file for nothing and tie features into loops. This removes the ones that do nothing.
//   node scripts/bare-imports.mjs source            report
//   node scripts/bare-imports.mjs source --write    remove
// A line stays when the file does something as it loads and nothing else would load it. Loading order is
// replayed before and after: no file may use a name from a loop before that name exists.
import fs from "node:fs";
import path from "node:path";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
const traverse = traverseModule.default || traverseModule;
const root = path.resolve(process.argv[2] || "source");
const write = process.argv.includes("--write");
const files = fs.readdirSync(root, { recursive: true }).filter((f) => /\.jsx?$/.test(f) && !/^(out|\.next|node_modules|public)\//.test(f));
const present = new Set(files);
const idlePackages = new Set(["react", "react-dom", "lodash", "react-hot-toast", "@lingui/core", "@lingui/react", "clsx", "framer-motion", "@headlessui/react", "js-cookie", "next/dynamic", "next/router", "next/link", "next/head", "next/script", "@sentry/browser", "date-fns", "fast-json-stable-stringify", "react-textarea-autosize", "object-sizeof", "@heroicons/react/24/outline", "lodash/range", "lodash/merge", "lodash/sortBy", "lodash/snakeCase", "lodash/pick", "lodash/omit", "@radix-ui/react-scroll-area", "@dnd-kit/sortable", "@dnd-kit/core", "react-icons", "react-color", "prop-types", "classnames", "@simplewebauthn/browser"]);
const resolve = (from, spec) => {
  if (!spec.startsWith(".")) return null;
  const base = path.normalize(path.join(path.dirname(from), spec));
  return [base, ...[".jsx", ".js", "/index.jsx", "/index.js"].map((e) => base + e)].find((f) => present.has(f)) ?? null;
};
const modules = new Map();
for (const file of files) {
  const code = fs.readFileSync(path.join(root, file), "utf8");
  const ast = parse(code, { sourceType: "module", plugins: ["jsx"] });
  const imports = [], dynamic = [], eager = new Set(), locals = new Map();
  let active = false;
  for (const node of ast.program.body) {
    if (node.source) {
      const target = resolve(file, node.source.value);
      const bare = node.type === "ImportDeclaration" && !node.specifiers.length;
      imports.push({ target, spec: node.source.value, bare, start: node.start, end: node.end });
      for (const s of node.specifiers || []) if (target && node.type === "ImportDeclaration") locals.set(s.local.name, target + "|" + (s.imported ? s.imported.name ?? s.imported.value : "*"));
    } else if (!/^(Function|Class|Variable|ExportNamed|ExportDefault)Declaration$/.test(node.type)) {
      const e = node.expression;
      const ownProperty = e?.type === "AssignmentExpression" && e.left.type === "MemberExpression" && e.left.object.type === "Identifier" && e.left.object.name !== "window" && e.left.object.name !== "globalThis";
      if (!ownProperty && !(e?.type === "StringLiteral")) active = true;
    }
  }
  traverse(ast, {
    Import(p) { const a = p.parent.arguments?.[0]; if (a?.type === "StringLiteral") { const t = resolve(file, a.value); if (t) dynamic.push(t); } },
    ImportExpression(p) { if (p.node.source.type === "StringLiteral") { const t = resolve(file, p.node.source.value); if (t) dynamic.push(t); } },
    ReferencedIdentifier(p) {
      const hit = locals.get(p.node.name);
      if (!hit || p.scope.getBinding(p.node.name)?.kind !== "module") return;
      const fn = p.getFunctionParent();
      if (!fn || (fn.parentPath.isCallExpression() && fn.key === "callee" && !fn.getFunctionParent())) eager.add(hit);
    },
  });
  // packages loaded for their effect only (styles, language packs) count as doing something
  if (imports.some((i) => i.bare && !i.target && !idlePackages.has(i.spec))) active = true;
  modules.set(file, { code, imports, dynamic, eager, active });
}
const pages = files.filter((f) => f.startsWith("pages/"));
const replay = (skip) => {
  const early = new Set(), loaded = new Map();
  for (const page of pages) {
    const done = new Set(), visiting = new Set(), queue = [page];
    const visit = (file) => {
      if (visiting.has(file)) return;
      visiting.add(file);
      const module = modules.get(file);
      for (const i of module.imports) if (i.target && !skip.has(i)) visit(i.target);
      for (const hit of module.eager) { const from = hit.split("|")[0]; if (!done.has(from) && from !== file) early.add(file + " <- " + hit); }
      done.add(file); queue.push(...module.dynamic);
    };
    if (modules.has("pages/_app.jsx")) visit("pages/_app.jsx");
    while (queue.length) visit(queue.shift());
    loaded.set(page, new Set([...done].filter((f) => modules.get(f).active)));
  }
  return { early, loaded };
};
const loops = (skip) => {
  let n = 0; const index = new Map(), low = new Map(), stack = [], on = new Set(), sizes = [];
  const go = (v) => {
    index.set(v, n); low.set(v, n++); stack.push(v); on.add(v);
    for (const i of modules.get(v).imports) { if (!i.target || skip.has(i)) continue; const w = i.target;
      if (!index.has(w)) { go(w); low.set(v, Math.min(low.get(v), low.get(w))); } else if (on.has(w)) low.set(v, Math.min(low.get(v), index.get(w))); }
    if (low.get(v) === index.get(v)) { let c = 0, w; do { w = stack.pop(); on.delete(w); c++; } while (w !== v); if (c > 1) sizes.push(c); }
  };
  for (const f of files) if (!index.has(f)) go(f);
  return sizes.sort((a, b) => b - a);
};
const none = new Set(), before = replay(none), skip = new Set();
for (const m of modules.values()) for (const i of m.imports) if (i.bare && (i.target || idlePackages.has(i.spec))) skip.add(i);
const total = skip.size;
// put back the lines without which an active file would no longer load, then those that would load it too late
for (;;) {
  const after = replay(skip), lost = new Set();
  for (const page of pages) for (const f of before.loaded.get(page)) if (!after.loaded.get(page).has(f)) lost.add(f);
  if (!lost.size) break;
  let restored = 0;
  for (const i of [...skip]) if (lost.has(i.target)) { skip.delete(i); restored++; console.log("kept", i.target); lost.delete(i.target); }
  if (!restored) { console.log("still lost", [...lost]); break; }
}
const after = replay(skip), worse = [...after.early].filter((e) => !before.early.has(e));
console.log({ idle: total, removed: skip.size, active: [...modules].filter(([, m]) => m.active).length, earlyBefore: before.early.size, earlyAfter: after.early.size, worse: worse.slice(0, 15), loopsBefore: loops(none).slice(0, 12), loopsAfter: loops(skip).slice(0, 12), groups: [loops(none).length, loops(skip).length] });
if (process.argv.includes("--active")) for (const [f, m] of modules) if (m.active) console.log(f);
if (write && !worse.length)
  for (const [file, m] of modules) {
    let code = m.code;
    for (const i of m.imports.filter((i) => skip.has(i)).sort((a, b) => b.start - a.start)) code = code.slice(0, i.start) + code.slice(i.end).replace(/^[ \t]*\n/, "");
    if (code !== m.code) fs.writeFileSync(path.join(root, file), code);
  }
