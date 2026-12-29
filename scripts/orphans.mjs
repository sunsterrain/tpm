// Report-only orphan check: walks relative static imports, re-exports and literal
// dynamic imports from every file under <pages> and lists JS/JSX files under
// <modules> that nothing reaches. It never deletes or excludes anything.
//   node scripts/orphans.mjs [sourceDir=source] [--strict]
// --strict exits 1 when orphans exist (use it before promoting a candidate).
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parse } from "@babel/parser";
import traverse from "@babel/traverse";

export function findOrphans(sourceDir) {
  const root = path.resolve(sourceDir);
  const walk = (d) =>
    fs.existsSync(d)
      ? fs.readdirSync(d, { recursive: true }).filter((x) => /\.[jt]sx?$/.test(x)).map((x) => path.join(d, x))
      : [];
  const modules = ["modules", "application", "features", "services", "shared", "i18n"].flatMap((folder) => walk(path.join(root, folder)));
  const pages = walk(path.join(root, "pages"));
  const all = new Set([...modules, ...pages]);
  const resolve = (from, spec) => {
    const base = path.normalize(path.join(path.dirname(from), spec));
    for (const c of [base, base + ".tsx", base + ".ts", base + ".jsx", base + ".js", base + ".d.ts", path.join(base, "index.tsx"), path.join(base, "index.ts"), path.join(base, "index.jsx"), path.join(base, "index.js"), path.join(base, "index.d.ts")])
      if (all.has(c)) return c;
    if (/\.(json|css)$/.test(spec) && fs.existsSync(base)) return null;
    return undefined;
  };
  const seen = new Set();
  const unresolved = [];
  const computed = [];
  const queue = [...pages];
  while (queue.length) {
    const f = queue.pop();
    if (seen.has(f)) continue;
    seen.add(f);
    let ast;
    try {
      ast = parse(fs.readFileSync(f, "utf8"), { sourceType: "module", plugins: ["jsx", "typescript", "dynamicImport"] });
    } catch (e) {
      unresolved.push([path.relative(root, f), "parse error: " + e.message]);
      continue;
    }
    const add = (spec) => {
      if (!spec.startsWith(".")) return;
      const t = resolve(f, spec);
      if (t) queue.push(t);
      else if (t === undefined) unresolved.push([path.relative(root, f), spec]);
    };
    const T = traverse.default || traverse;
    T(ast, {
      ImportDeclaration: (p) => add(p.node.source.value),
      ExportNamedDeclaration: (p) => p.node.source && add(p.node.source.value),
      ExportAllDeclaration: (p) => add(p.node.source.value),
      CallExpression: (p) => {
        if (p.node.callee.type === "Import") {
          const a = p.node.arguments[0];
          if (a && a.type === "StringLiteral") add(a.value);
          else if (a && a.type === "TemplateLiteral" && a.expressions.length === 0) add(a.quasis[0].value.cooked);
          else computed.push(path.relative(root, f));
        }
      },
    });
  }
  // Declaration files hold no running code. TypeScript finds them by itself, so nothing has to import them.
  const orphans = modules.filter((m) => !m.endsWith(".d.ts") && !seen.has(m)).map((m) => path.relative(root, m)).sort();
  return { total: modules.length, reached: [...seen].filter((s) => modules.includes(s)).length, orphans, unresolved, computed: [...new Set(computed)] };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  const strict = args.includes("--strict");
  const dir = args.find((a) => !a.startsWith("--")) || "source";
  const r = findOrphans(dir);
  console.log(`modules: ${r.total}, reached from pages: ${r.reached}, orphans: ${r.orphans.length}, unresolved literal imports: ${r.unresolved.length}, computed dynamic imports: ${r.computed.length}`);
  for (const o of r.orphans) console.log("orphan", o);
  for (const u of r.unresolved) console.log("unresolved", u.join(" -> "));
  for (const c of r.computed) console.log("computed", c);
  if (strict && (r.orphans.length || r.unresolved.length)) process.exit(1);
}
