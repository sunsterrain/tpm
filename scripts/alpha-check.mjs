// Prove that a renaming pass only renamed things: two trees are "alpha-equivalent" when, after every local
// binding is renamed to a canonical name by order of appearance, the files generate identical code.
// Bindings named the same in both trees stay equal; a pass that changed anything but names fails here.
//   node scripts/alpha-check.mjs <before dir> <after dir>
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import generate from "@babel/generator";
import * as t from "@babel/types";

const traverse = traverseModule.default || traverseModule;
const gen = generate.default || generate;

// A module-level name that is exported, or re-exported, is part of the API and is never renamed.
const leavesFile = (b) =>
  !!b.path.parentPath?.isExportNamedDeclaration() ||
  !!b.path.parentPath?.isExportDefaultDeclaration() ||
  b.referencePaths.some((r) => r.parentPath.isExportSpecifier() || r.parentPath.isExportDefaultDeclaration()) ||
  b.constantViolations.some((v) => v.parentPath?.isExportNamedDeclaration());

export function canonical(code) {
  const ast = parse(code, { sourceType: "module", plugins: ["jsx"] });
  const all = [];
  traverse(ast, {
    Program(p) { p.scope.crawl(); },
    Scopable(p) {
      if (p.scope.path !== p) return;
      for (const b of Object.values(p.scope.bindings)) if (!all.includes(b)) all.push(b);
    },
  });
  all.sort((a, b) => a.identifier.start - b.identifier.start);
  const fresh = all.map((b, i) => ({ b, from: b.identifier.name, to: `__b${i}` }));
  // imports and exported names are API: keep them; every other binding is canonicalised
  for (const { b, from, to } of fresh) {
    if (b.scope.path.isProgram() && (b.kind === "module" || leavesFile(b))) continue;
    if (b.scope.bindings[from] === b) b.scope.rename(from, to);
  }
  traverse(ast, {
    ObjectProperty(p) { if (p.node.shorthand) { p.node.shorthand = false; if (p.node.extra) p.node.extra.shorthand = false; } },
  });
  return gen(ast, { comments: false, jsescOption: { minimal: true } }).code;
}

export function alphaCheck(beforeDir, afterDir) {
  const result = { files: 0, differ: [] };
  for (const rel of fs.readdirSync(beforeDir, { recursive: true }).filter((x) => x.endsWith(".jsx"))) {
    const after = path.join(afterDir, rel);
    if (!fs.existsSync(after)) { result.differ.push(rel + " (missing)"); continue; }
    result.files++;
    const a = fs.readFileSync(path.join(beforeDir, rel), "utf8");
    const b = fs.readFileSync(after, "utf8");
    if (a === b) continue;
    if (canonical(a) !== canonical(b)) result.differ.push(rel);
  }
  return result;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const r = alphaCheck(process.argv[2], process.argv[3]);
  console.log(`alpha-check: ${r.files} files, ${r.differ.length} differ`, r.differ.slice(0, 20));
  process.exitCode = r.differ.length ? 1 : 0;
}
