#!/usr/bin/env node
// Regenerates the machine-derived parts of docs/EXPORT-NAMES.md from the name tables and the promoted tree.
//   node scripts/export-names-doc.mjs [--modules source/modules] [--doc docs/EXPORT-NAMES.md]
// Hand-written sections (Result, Method, Deviations) are kept as they are. Replaced sections:
// Status, Not named, Named exports, Icon names.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const arg = (name, fallback) => {
  const i = process.argv.indexOf(name);
  return i > 0 ? process.argv[i + 1] : fallback;
};
const modules = path.resolve(root, arg("--modules", "source/modules"));
const docPath = path.resolve(root, arg("--doc", "docs/EXPORT-NAMES.md"));

const readJson = (name) => JSON.parse(fs.readFileSync(path.join(root, "scripts", name), "utf8"));
const named = readJson("export-names.json");
const icons = readJson("icon-names.json");
const count = (table) => Object.values(table).reduce((n, f) => n + Object.keys(f).length, 0);

const files = [];
(function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith(".jsx")) files.push(full);
  }
})(modules);
const text = new Map(files.map((f) => [f, fs.readFileSync(f, "utf8")]));
const all = [...text.values()].join("\n");

const GENERATED = /^[A-Za-z0-9]+_[A-Za-z0-9$]{1,5}$/;
const escape = (s) => s.replace(/[$]/g, "\\$&");
const uses = (name) => (all.match(new RegExp(`(?<![\\w$])${escape(name)}(?![\\w$])`, "g")) || []).length;

const unnamed = [];
for (const [file, src] of text) {
  const rel = path.relative(modules, file).split(path.sep).join("/");
  const stem = path.basename(file, ".jsx");
  const seen = new Set();
  for (const m of src.matchAll(/^(?:export )?(?:async )?(?:const|let|var|function\*?|class) ([A-Za-z0-9_$]+)/gm)) {
    const name = m[1];
    if (!name.startsWith(stem + "_") || !GENERATED.test(name) || seen.has(name)) continue;
    seen.add(name);
    unnamed.push({ file: rel, binding: name, uses: uses(name) - 1 });
  }
  for (const m of src.matchAll(/^export \{([^}]*)\}/gm)) {
    for (const part of m[1].split(",")) {
      // Exported names of one or two letters (optionally one more character, as in `eO` or `e3`)
      // are minified leftovers, whether aliased (`x as ts`) or bare (`export { eO }`).
      const exp = part.trim().match(/^([\w$]+)(?: as ([\w$]+))?$/);
      if (!exp) continue;
      const key = exp[2] || exp[1];
      if (!/^[A-Za-z$_][A-Za-z0-9$]{0,2}$/.test(key) || /^(?:use|id)$/.test(key)) continue;
      const importers = (all.match(new RegExp(`(?<![\\w$])${escape(key)} as `, "g")) || []).length;
      unnamed.push({ file: rel, binding: exp[2] ? `export key ${key} (local ${exp[1]})` : `short export ${key}`, uses: importers });
    }
  }
}
unnamed.sort((a, b) => a.file.localeCompare(b.file) || a.binding.localeCompare(b.binding));

const sections = {};
sections["Status"] = [
  "| Item | Count |",
  "|---|---|",
  `| Exports hand-named from definitions and call sites (\`scripts/export-names.json\`) | ${count(named)} in ${Object.keys(named).length} files |`,
  `| Icon components named by looking at the drawn shape (\`scripts/icon-names.json\`) | ${count(icons)} in ${Object.keys(icons).length} files |`,
  `| Generated-looking bindings and export keys left in the tree (uncertain, internal constants, importer aliases) | ${unnamed.length} |`,
  "",
  "Translation ids (`<Trans id=\"Ank_43\" />`) look like generated names but are catalogue keys. They are never renamed. The numbers above are counted from the tree by `scripts/export-names-doc.mjs`.",
];
sections[`Not named (${unnamed.length})`] = [
  "| File | Binding | Uses |",
  "|---|---|---|",
  ...unnamed.map((r) => `| ${r.file} | \`${r.binding}\` | ${r.uses} |`),
];
const tableSection = (table) => {
  const out = [];
  for (const file of Object.keys(table).sort((a, b) => (a.includes("/") - b.includes("/")) || a.localeCompare(b))) {
    out.push(`### ${file}`, "");
    for (const key of Object.keys(table[file]).sort((a, b) => a.localeCompare(b))) out.push(`- \`${key}\` to \`${table[file][key]}\``);
    out.push("");
  }
  return out;
};
sections["Named exports"] = ["Key is the generated name or export key before naming. Names are behavioural guesses, see Deviations.", "", ...tableSection(named)];
sections["Icon names"] = ["Named by rendering the shape. Key is the generated name before naming.", "", ...tableSection(icons)];

const old = fs.readFileSync(docPath, "utf8");
const parts = old.split(/^(?=## )/m);
const head = parts.shift();
const byTitle = new Map(parts.map((p) => [p.split("\n", 1)[0].replace(/^## /, ""), p]));
const kept = parts.filter((p) => {
  const title = p.split("\n", 1)[0].replace(/^## /, "");
  return !["Status", "Named exports", "Icon names"].includes(title) && !title.startsWith("Not named");
});
const render = (title) => `## ${title}\n\n${sections[title].join("\n").trimEnd()}\n\n`;
const keep = (prefix) => kept.filter((p) => p.startsWith(`## ${prefix}`));
const doc =
  head.trimEnd() + "\n\n" +
  render("Status") +
  keep("Result").join("") +
  keep("Method").join("") +
  keep("Deviations").join("") +
  render(`Not named (${unnamed.length})`) +
  render("Named exports") +
  render("Icon names");
fs.writeFileSync(docPath, doc.trimEnd() + "\n");
console.log(JSON.stringify({ named: count(named), icons: count(icons), unnamed: unnamed.length, doc: path.relative(root, docPath) }));
void byTitle;
