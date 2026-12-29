import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import ts from "typescript";
import { parse } from "@babel/parser";
import traverse from "@babel/traverse";
import { auditContracts, auditSelfCalls } from "./api-contract.mjs";
const dir = process.argv[2] || "source";
const requireFrom = createRequire(path.resolve("package.json"));
/** Drops the types from TypeScript files, so type names aren't reported as missing variables. */
function withoutTypes(file, code) {
  if (!/\.tsx?$/.test(file)) return code;
  return ts.transpileModule(code, {
    fileName: file,
    compilerOptions: {
      target: "ESNext",
      module: "ESNext",
      jsx: "preserve",
      verbatimModuleSyntax: true,
    },
  }).outputText;
}

const pkgJson = JSON.parse(fs.readFileSync("package.json", "utf8"));
const declared = new Set([
  ...Object.keys(pkgJson.dependencies || {}),
  ...Object.keys(pkgJson.devDependencies || {}),
]);
const files = fs
  .readdirSync(dir, { recursive: true })
  .filter(
    (x) =>
      /\.[jt]sx?$/.test(x) &&
      !x.endsWith(".d.ts") &&
      !/^(out|\.next|node_modules|public)\//.test(x),
  )
  .sort();
const fileSet = new Set(files);
// Every name a file uses must be declared, imported, or listed here.
const KNOWN_GLOBALS = new Set([
  ...Object.getOwnPropertyNames(globalThis),
  ..."window document navigator localStorage sessionStorage location history self indexedDB".split(
    " ",
  ),
  ..."alert confirm prompt getSelection matchMedia getComputedStyle requestAnimationFrame".split(
    " ",
  ),
  ..."cancelAnimationFrame speechSynthesis screen CSS Image Audio AudioContext MediaRecorder".split(
    " ",
  ),
  ..."MediaSource FileReader DOMParser HTMLElement Node Element Notification ClipboardItem".split(
    " ",
  ),
  ..."XMLHttpRequest MutationObserver ResizeObserver IntersectionObserver FileSystemObserver".split(
    " ",
  ),
  ..."gtag require process arguments undefined".split(" "),
]);
const errors = [];
const info = {
  defaultImports: 0,
  namespaceImports: 0,
  reExports: 0,
  dynamicImports: 0,
  packageImports: 0,
  cycles: 0,
};

// Case-sensitive, extension-aware resolution. Returns the real file or null.
const lower = new Map();
for (const f of files) {
  const k = f.toLowerCase();
  if (lower.has(k)) errors.push(["case-collision", lower.get(k), f]);
  lower.set(k, f);
}
function resolveLocal(from, spec) {
  const base = path.normalize(path.join(path.dirname(from), spec));
  for (const cand of [
    base,
    base + ".tsx",
    base + ".ts",
    base + ".jsx",
    base + ".js",
    base + "/index.tsx",
    base + "/index.ts",
    base + "/index.jsx",
    base + "/index.js",
  ])
    if (fileSet.has(cand)) return cand;
  if (/\.(json|css)$/.test(spec) && fs.existsSync(path.join(dir, base))) return { json: base };
  return null;
}
function exactCase(file) {
  // The requested spelling must match the on-disk spelling.
  let cur = dir;
  for (const part of file.split("/")) {
    if (!fs.readdirSync(cur).includes(part)) return false;
    cur = path.join(cur, part);
  }
  return true;
}
const pkgCache = new Map();
function checkPackage(from, spec) {
  info.packageImports++;
  const root = spec.startsWith("@") ? spec.split("/").slice(0, 2).join("/") : spec.split("/")[0];
  if (!declared.has(root)) errors.push([from, "undeclared package", spec]);
  if (pkgCache.has(spec)) return;
  let ok = true;
  try {
    requireFrom.resolve(spec);
  } catch (e) {
    // ESM-only exports maps reject require(): fall back to the import condition.
    try {
      import.meta.resolve(spec);
    } catch {
      ok = false;
    }
    if (!ok) {
      try {
        const base = path.dirname(requireFrom.resolve(root + "/package.json"));
        ok = !!base;
      } catch {
        ok = false;
      }
    }
  }
  pkgCache.set(spec, ok);
  if (!ok) errors.push([from, "package not resolvable", spec]);
}

const meta = {}; // file -> { names:Set, stars:[files], hasDefault, deps:Set }
const pending = [];
for (const f of files) {
  let ast;
  try {
    ast = parse(withoutTypes(f, fs.readFileSync(path.join(dir, f), "utf8")), {
      sourceType: "module",
      plugins: ["jsx", "typescript"],
    });
  } catch (e) {
    errors.push([f, e.message]);
    continue;
  }
  const m = (meta[f] = { names: new Set(), stars: [], deps: new Set(), starSpecs: [] });
  const add = (n, node) => {
    if (!n) return;
    if (m.names.has(n)) errors.push([f, "duplicate export", n]);
    m.names.add(n);
  };
  const patternNames = (p, out = []) => {
    if (!p) return out;
    if (p.type === "Identifier") out.push(p.name);
    else if (p.type === "ObjectPattern")
      p.properties.forEach((q) => patternNames(q.value || q.argument, out));
    else if (p.type === "ArrayPattern") p.elements.forEach((q) => patternNames(q, out));
    else if (p.type === "AssignmentPattern") patternNames(p.left, out);
    else if (p.type === "RestElement") patternNames(p.argument, out);
    return out;
  };
  for (const node of ast.program.body) {
    if (node.type === "ImportDeclaration") {
      const spec = node.source.value;
      if (spec.startsWith(".")) {
        const wants = node.specifiers.map((s) =>
          s.type === "ImportDefaultSpecifier"
            ? "default"
            : s.type === "ImportNamespaceSpecifier"
              ? "*"
              : (s.imported.name ?? s.imported.value),
        );
        info.defaultImports += wants.filter((w) => w === "default").length;
        info.namespaceImports += wants.filter((w) => w === "*").length;
        pending.push({ from: f, spec, wants, kind: "import" });
      } else checkPackage(f, spec);
    } else if (node.type === "ExportNamedDeclaration") {
      if (node.source) {
        info.reExports++;
        const spec = node.source.value;
        if (spec.startsWith("."))
          pending.push({
            from: f,
            spec,
            wants: node.specifiers.map((s) => s.local.name),
            kind: "re-export",
          });
        else checkPackage(f, spec);
      }
      node.specifiers.forEach((s) => add(s.exported.name ?? s.exported.value));
      const d = node.declaration;
      if (d) {
        if (d.id) add(d.id.name);
        d.declarations?.forEach((x) => patternNames(x.id).forEach((n) => add(n)));
      }
    } else if (node.type === "ExportDefaultDeclaration") add("default");
    else if (node.type === "ExportAllDeclaration") {
      info.reExports++;
      const spec = node.source.value;
      if (spec.startsWith(".")) {
        pending.push({ from: f, spec, wants: [], kind: "export-all" });
        m.starSpecs.push(spec);
      } else checkPackage(f, spec);
    }
  }
  traverse.default(ast, {
    Program(p) {
      const missing = Object.keys(p.scope.globals).filter(
        (name) => !KNOWN_GLOBALS.has(name),
      );
      if (missing.length) errors.push([f, missing]);
    },
    JSXOpeningElement(p) {
      const { name } = p.node;
      if (
        name.type === "JSXIdentifier" &&
        p.scope.getBinding(name.name)?.path.isImportNamespaceSpecifier()
      )
        errors.push([f, `<${name.name}> is a whole module, not a component`]);
    },
    CallExpression(p) {
      if (p.node.callee.type !== "Import") return;
      const a = p.node.arguments[0];
      info.dynamicImports++;
      if (
        a?.type === "StringLiteral" ||
        (a?.type === "TemplateLiteral" && a.expressions.length === 0)
      ) {
        const spec = a.value ?? a.quasis[0].value.cooked;
        if (spec.startsWith("."))
          pending.push({ from: f, spec, wants: [], kind: "dynamic-import" });
        else checkPackage(f, spec);
      }
    },
  });
}
function exportsOf(file, seen = new Set()) {
  if (seen.has(file)) return new Set();
  seen.add(file);
  const m = meta[file];
  const out = new Set(m?.names);
  for (const s of m?.starSpecs || []) {
    const t = resolveLocal(file, s);
    if (typeof t === "string") for (const n of exportsOf(t, seen)) if (n !== "default") out.add(n);
  }
  return out;
}
const edges = new Map();
for (const { from, spec, wants, kind } of pending) {
  const target = resolveLocal(from, spec);
  if (!target) {
    errors.push([from, kind, spec, "unresolved"]);
    continue;
  }
  if (typeof target === "object") continue; // JSON file exists
  const resolvedSpelling = target;
  if (!exactCase(resolvedSpelling)) errors.push([from, "case mismatch", resolvedSpelling]);
  const names = exportsOf(target);
  const bad = wants.filter((w) => w !== "*" && !names.has(w));
  if (bad.length) errors.push([from, spec, bad]);
  if (kind !== "dynamic-import")
    (edges.get(from) || edges.set(from, new Set()).get(from)).add(target);
}
// Object-level API contract: static accesses on export tables must name real keys.
const contract = auditContracts(dir, files, resolveLocal);
errors.push(...contract.errors);
Object.assign(info, contract.info);
// A wrapper that only calls itself (a local hiding the function it was meant to call).
const selfCalls = auditSelfCalls(dir, files);
errors.push(...selfCalls.errors);
Object.assign(info, selfCalls.info);
// Tarjan SCCs on static edges. Retain the historical DFS back-edge count
// (cycles) for comparison; it does not count distinct cycles or components.
const index = new Map(),
  low = new Map(),
  stack = [],
  active = new Set();
const cyclic = [],
  visiting = new Set();
function dfs(n) {
  index.set(n, index.size);
  low.set(n, index.get(n));
  stack.push(n);
  active.add(n);
  visiting.add(n);
  for (const t of edges.get(n) || []) {
    if (visiting.has(t)) info.cycles++;
    if (!index.has(t)) {
      dfs(t);
      low.set(n, Math.min(low.get(n), low.get(t)));
    } else if (active.has(t)) {
      low.set(n, Math.min(low.get(n), index.get(t)));
    }
  }
  visiting.delete(n);
  if (low.get(n) !== index.get(n)) return;
  const members = [];
  do {
    const member = stack.pop();
    active.delete(member);
    members.push(member);
  } while (members.at(-1) !== n);
  if (members.length > 1 || edges.get(n)?.has(n)) cyclic.push(members.sort());
}
for (const f of files) if (!index.has(f)) dfs(f);
cyclic.sort((a, b) => b.length - a.length);
info.cyclicComponentSizes = cyclic.map((members) => members.length);
if (process.argv.includes("--scc")) console.log("static SCCs:", JSON.stringify(cyclic));
console.log(files.length, "files", errors.length, "issues", errors.slice(0, 14));
console.log("checked:", JSON.stringify(info));
if (errors.length) process.exitCode = 1;
