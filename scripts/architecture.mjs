// Architecture report for the hand-maintained source.
//   npm run architecture            readable summary
//   npm run architecture -- --json  full lists (loops, single-importer files, wide calls, re-export chains)
//   npm run architecture -- --max-loop 260 --max-props 246   exit 1 when a limit is exceeded
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
const traverse = traverseModule.default || traverseModule;

export function analyse(sourceDir = "source") {
  const root = path.resolve(sourceDir);
  const files = fs
    .readdirSync(root, { recursive: true })
    .filter((name) => /\.(jsx?|tsx?)$/.test(name) && !/^(out|\.next|node_modules|public)\//.test(name))
    .sort();
  const known = new Set(files);
  const resolve = (from, spec) => {
    const base = path.normalize(path.join(path.dirname(from), spec));
    return [base, ...[".jsx", ".js", ".tsx", ".ts", "/index.js", "/index.jsx", "/index.ts"].map((end) => base + end)].find((name) => known.has(name));
  };
  const modules = new Map();
  const calls = [];
  for (const file of files) {
    const code = fs.readFileSync(path.join(root, file), "utf8");
    const info = { deps: new Set(), importers: new Set(), lines: code.split("\n").length, jsx: false, reExports: 0, factories: [], forwarded: 0 };
    const link = (spec) => {
      const target = spec?.startsWith?.(".") && resolve(file, spec);
      if (target) info.deps.add(target);
    };
    const ast = parse(code, { sourceType: "module", plugins: ["jsx", ...(/\.tsx?$/.test(file) ? ["typescript"] : [])] });
    traverse(ast, {
      ImportDeclaration: ({ node }) => link(node.source.value),
      ExportNamedDeclaration: ({ node }) => {
        if (node.source) { link(node.source.value); info.reExports++; }
      },
      ExportAllDeclaration: ({ node }) => { link(node.source.value); info.reExports++; },
      CallExpression: ({ node }) => node.callee.type === "Import" && link(node.arguments[0].value),
      JSXFragment: () => { info.jsx = true; },
      JSXOpeningElement: ({ node }) => {
        info.jsx = true;
        const passed = node.attributes.filter((a) => a.type === "JSXAttribute" && a.value?.expression?.type === "Identifier" && a.value.expression.name === a.name.name).length;
        calls.push({ props: node.attributes.length, passedThrough: passed, component: code.slice(node.name.start, node.name.end), at: `${file}:${node.loc.start.line}` });
      },
      FunctionDeclaration: ({ node, parent }) => {
        if (parent.type === "ExportNamedDeclaration" && /^create[A-Z]/.test(node.id.name) && !node.params.length) info.factories.push(node.id.name);
      },
    });
    modules.set(file, info);
  }
  for (const [file, info] of modules) for (const dep of info.deps) modules.get(dep).importers.add(file);

  // Circular groups (strongly connected components).
  const loops = [], index = new Map(), low = new Map(), stack = [], active = new Set();
  const visit = (file) => {
    index.set(file, index.size); low.set(file, index.get(file)); stack.push(file); active.add(file);
    for (const dep of modules.get(file).deps) {
      if (!index.has(dep)) { visit(dep); low.set(file, Math.min(low.get(file), low.get(dep))); }
      else if (active.has(dep)) low.set(file, Math.min(low.get(file), index.get(dep)));
    }
    if (low.get(file) !== index.get(file)) return;
    const group = [];
    let member;
    do { member = stack.pop(); active.delete(member); group.push(member); } while (member !== file);
    if (group.length > 1) loops.push(group.sort());
  };
  for (const file of files) if (!index.has(file)) visit(file);
  loops.sort((a, b) => b.length - a.length);

  const entries = [...modules];
  const names = (test) => entries.filter(test).map(([file]) => file);
  return {
    totals: {
      files: files.length,
      lines: entries.reduce((sum, [, info]) => sum + info.lines, 0),
      circularGroups: loops.length,
      largestCircularGroup: loops[0]?.length ?? 0,
      jsxFilesWithoutJsx: names(([file, info]) => /\.[jt]sx$/.test(file) && !info.jsx).length,
      shortSingleImporterFiles: names(([, info]) => info.lines < 50 && info.importers.size === 1).length,
      callsWithOver30Props: calls.filter((call) => call.props > 30).length,
      widestCall: calls.reduce((max, call) => Math.max(max, call.props), 0),
      factories: entries.reduce((sum, [, info]) => sum + info.factories.length, 0),
      reExportStatements: entries.reduce((sum, [, info]) => sum + info.reExports, 0),
    },
    folders: folderTotals(entries),
    hubs: entries.map(([file, info]) => ({ file, deps: info.deps.size, importers: info.importers.size, lines: info.lines })).sort((a, b) => b.deps + b.importers - a.deps - a.importers).slice(0, 15),
    wideCalls: calls.filter((call) => call.props > 30).sort((a, b) => b.props - a.props),
    loops,
    utilityCandidates: names(([file, info]) => /\.[jt]sx$/.test(file) && !info.jsx),
    singleImporter: names(([, info]) => info.lines < 50 && info.importers.size === 1),
    reExportChains: names(([, info]) => info.reExports > 0),
    factories: entries.flatMap(([file, info]) => info.factories.map((name) => `${file}: ${name}`)),
  };
}

function folderTotals(entries) {
  const totals = {};
  for (const [file, info] of entries) {
    const parts = file.split("/");
    const key = parts.slice(0, Math.min(2, parts.length - 1)).join("/") || ".";
    totals[key] ??= { files: 0, lines: 0 };
    totals[key].files++;
    totals[key].lines += info.lines;
  }
  return totals;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const report = analyse("source");
  const flag = (name) => { const at = process.argv.indexOf(name); return at < 0 ? Infinity : Number(process.argv[at + 1]); };
  if (process.argv.includes("--json")) console.log(JSON.stringify(report, null, 2));
  else {
    console.table(report.totals);
    console.table(Object.fromEntries(Object.entries(report.folders).sort((a, b) => b[1].lines - a[1].lines).slice(0, 25)));
    console.table(report.hubs);
    console.table(report.wideCalls.slice(0, 15));
    console.log("Circular groups:", report.loops.map((loop) => loop.length).join(", "));
    console.log("Factories:", report.factories.join("; "));
  }
  if (report.totals.largestCircularGroup > flag("--max-loop") || report.totals.widestCall > flag("--max-props")) process.exit(1);
}
