// Give exported functions the name their module and its importers already use.
//
// Two compiler leftovers are fixed, both with scope-aware renames:
//   1. `function Check_f() {}  export const Check = Check_f;`
//      becomes `export function Check() {}`. Function and class declarations are hoisted, so an
//      export that used to be a `const` alias only becomes available earlier, never later.
//   2. `Check_f` in `Check.jsx` (the `_f` is the original export key `f`) becomes `Check` in the
//      owner and in every file that imports it, when `Check` is free in each of those files.
//      Where `Check` is taken in an importer, the import keeps its local name:
//      `import { Check as Check_f }`.
//   3. scripts/icon-names.json maps `file: { generated name: real name }` for names chosen from evidence
//      (the 80 icon components were named by looking at what they draw; see docs/EVIDENCE.md).
// Only the exact name `<file name>_f` is touched automatically; numbered variants (`_f2`) need an entry in the table.
//   node scripts/export-names.mjs <modules dir>
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import generate from "@babel/generator";
import * as t from "@babel/types";

const traverse = traverseModule.default || traverseModule;
const gen = generate.default || generate;
const posix = path.posix;
const VALID = /^[A-Za-z_$][\w$]*$/;
const GENERATED_LOCAL = /^[A-Za-z0-9]+_[A-Za-z0-9$]{1,5}$/;

// scripts/icon-names.json (icons named by what they draw) and scripts/export-names.json (functions, hooks, classes and
// constants named from what they do) share one shape: `{ file: { exportKey: newName } }`.
const readTable = (name) => JSON.parse(fs.readFileSync(new URL("./" + name, import.meta.url), "utf8"));
const defaultTable = () => {
  const table = {};
  for (const name of ["icon-names.json", "export-names.json"]) {
    for (const [rel, names] of Object.entries(readTable(name))) table[rel] = { ...table[rel], ...names };
  }
  return table;
};

function identifierNames(ast) {
  const names = new Map();
  traverse(ast, {
    "Identifier|JSXIdentifier"(p) {
      names.set(p.node.name, (names.get(p.node.name) || 0) + 1);
    },
  });
  return names;
}

export function exportNamesDir(dir, table = defaultTable()) {
  const root = dir.split(path.sep).join("/");
  const rels = fs.readdirSync(dir, { recursive: true }).filter((x) => x.endsWith(".jsx")).map((x) => x.split(path.sep).join("/"));
  const files = new Map();
  for (const rel of rels) files.set(rel, { ast: parse(fs.readFileSync(posix.join(root, rel), "utf8"), { sourceType: "module", plugins: ["jsx"] }), dirty: false });
  const out = { aliases: 0, aliasesSkipped: 0, owners: 0, importers: 0, importersKept: 0, ownersSkipped: 0, skipped: [], unmatched: [] };

  // 1. `export const A = B;` where B is a plain function or class declaration
  for (const [rel, f] of files) {
    traverse(f.ast, {
      Program(program) {
        for (const node of [...program.node.body]) {
          if (!t.isExportNamedDeclaration(node) || !t.isVariableDeclaration(node.declaration) || node.declaration.kind !== "const" || node.declaration.declarations.length !== 1) continue;
          const [d] = node.declaration.declarations;
          if (!t.isIdentifier(d.id) || !t.isIdentifier(d.init) || d.id.name === d.init.name) continue;
          const A = d.id.name;
          const B = d.init.name;
          const binding = program.scope.getBinding(B);
          if (!binding || !(binding.path.isFunctionDeclaration() || binding.path.isClassDeclaration()) || binding.path.parentPath !== program || binding.constantViolations.length) {
            out.aliasesSkipped++;
            continue;
          }
          const names = identifierNames(f.ast);
          if ((names.get(A) || 0) !== 1) {
            out.aliasesSkipped++;
            continue;
          }
          program.node.body.splice(program.node.body.indexOf(node), 1);
          program.scope.crawl();
          program.scope.rename(B, A);
          // the declaration now carries the exported name
          const decl = program.node.body.find((n) => (t.isFunctionDeclaration(n) || t.isClassDeclaration(n)) && n.id?.name === A);
          const at = program.node.body.indexOf(decl);
          program.node.body[at] = t.exportNamedDeclaration(decl, []);
          program.scope.crawl();
          f.dirty = true;
          out.aliases++;
        }
        program.stop();
      },
    });
  }

  // 2. renames: the `<file>_f` export of every module, plus the evidence-based table (scripts/icon-names.json)
  const plan = new Map(); // file -> Map(from -> to)
  const want = (rel, from, to) => {
    if (!plan.has(rel)) plan.set(rel, new Map());
    plan.get(rel).set(from, to);
  };
  for (const [rel, f] of files) {
    const base = posix.basename(rel, ".jsx");
    const from = base + "_f";
    if (!VALID.test(base) || base === "index") continue;
    for (const node of f.ast.program.body) {
      if (!t.isExportNamedDeclaration(node)) continue;
      if (node.declaration && (t.isFunctionDeclaration(node.declaration) || t.isClassDeclaration(node.declaration)) && node.declaration.id.name === from) want(rel, from, base);
      for (const s of node.specifiers) if (t.isExportSpecifier(s) && s.local.name === from && (s.exported.name || s.exported.value) === from) want(rel, from, base);
    }
  }
  for (const [rel, names] of Object.entries(table)) {
    if (!files.has(rel)) {
      out.unmatched.push(rel);
      continue;
    }
    for (const [from, to] of Object.entries(names)) want(rel, from, to);
  }
  // keep only the renames whose target name is free in the owner (checked again while applying)
  const applied = new Map(); // file -> Map(from -> to), filled while renaming owners
  for (const [rel, f] of files) {
    const renames = plan.get(rel);
    if (!renames) continue;
    traverse(f.ast, {
      Program(program) {
        const done = new Map();
        for (const [key, to] of renames) {
          // A table key is an EXPORT key. `export { y as f }` is found by its exported name `f`; a plain
          // `export function f` or a top-level binding named like the key also match.
          let local = null;
          for (const node of program.node.body) {
            if (!t.isExportNamedDeclaration(node) || node.source) continue;
            for (const sp of node.specifiers) if (t.isExportSpecifier(sp) && (sp.exported.name || sp.exported.value) === key) local = sp.local.name;
          }
          if (local === null) local = key;
          const binding = program.scope.getBinding(local);
          if (!binding || binding.scope !== program.scope) {
            out.unmatched.push(rel + ":" + key);
            continue;
          }
          const names = identifierNames(f.ast);
          if (names.has(to) || !VALID.test(to)) {
            out.ownersSkipped++;
            out.skipped.push(rel + ":" + key + "->" + to);
            continue;
          }
          program.scope.rename(local, to);
          // the exported name follows the new name (`export { to as key }` becomes `export { to }`)
          for (const node of program.node.body) {
            if (!t.isExportNamedDeclaration(node) || node.source) continue;
            for (const sp of node.specifiers) if (t.isExportSpecifier(sp) && sp.local.name === to && (sp.exported.name || sp.exported.value) === key) sp.exported = t.identifier(to);
          }
          done.set(key, to);
          out.owners++;
          f.dirty = true;
        }
        if (done.size) applied.set(rel, done);
        program.stop();
      },
    });
  }

  for (const [rel, f] of files) {
    traverse(f.ast, {
      Program(program) {
        const names = identifierNames(f.ast);
        for (const node of program.node.body) {
          if (!t.isImportDeclaration(node) || !node.source.value.startsWith(".")) continue;
          const target = posix.normalize(posix.join(posix.dirname(rel), node.source.value));
          const o = applied.get(target) || applied.get(target + ".jsx") || applied.get(posix.join(target, "index.jsx"));
          if (!o) continue;
          for (const s of node.specifiers) {
            if (!t.isImportSpecifier(s)) continue;
            const from = s.imported.name || s.imported.value;
            const to = o.get(from);
            if (!to) continue;
            // `import { T as ChatStorage_T }` keeps the generator's local name, so that is renamed like an
            // un-aliased import; a hand-written alias (`import { Panel as Box }`) is left alone.
            const local = s.local.name;
            const alias = local !== from && !GENERATED_LOCAL.test(local);
            if (!alias && !names.has(to)) {
              program.scope.rename(local, to);
              names.set(to, 1);
              out.importers++;
            } else {
              out.importersKept += alias ? 0 : 1;
              out.importers += alias ? 1 : 0;
            }
            s.imported = t.identifier(to);
            f.dirty = true;
          }
        }
        program.stop();
      },
    });
  }

  for (const [rel, f] of files) if (f.dirty) fs.writeFileSync(posix.join(root, rel), gen(f.ast, { jsescOption: { minimal: true } }).code + "\n");
  return out;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) console.log("export-names:", JSON.stringify(exportNamesDir(process.argv[2]), (k, v) => (Array.isArray(v) && v.length > 12 ? [...v.slice(0, 12), `... ${v.length} total`] : v)));
