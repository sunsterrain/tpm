#!/usr/bin/env node
// Texts for translation are kept as `{ id: "fWsBTs" /* Something went wrong. */ }`. The compiler left them
// names made of that id, one copy per file it was used in. Here each gets a name made of its text
// (`somethingWentWrongMessage`), and copies inside one folder become one.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { renameExports } from "./unbundle.mjs";

const ONE = /^(export )?const (message[A-Z0-9_$][\w$]*) = \{\s*id:\s*"([^"]+)" \/\* ([^*]*?) \*\/,?\s*\};\n/gm;
const SMALL = new Set("a an the your our please have has been was were".split(" "));

/** Texts that start alike and need telling apart. */
const BY_ID = { x2knav: "networkTroubleMessage", lkE00_: "tryAgainLaterMessage" };

/** The first words that matter, in camelCase, ending in `Message`. */
export function nameOfText(text, id = "") {
  if (BY_ID[id]) return BY_ID[id];
  const first = text.split(/(?<=\w{3,}.*)[.:!?](\s|$)/)[0].replace(/\{[^}]*\}/g, " ").replace(/['’]/g, "");
  const words = first.split(/[^A-Za-z0-9]+/).filter((w) => w && !SMALL.has(w.toLowerCase())).slice(0, 6);
  if (!words.length || /^\d/.test(words[0])) return null;
  return `${words.map((w, i) => (i ? w[0].toUpperCase() + w.slice(1).toLowerCase() : w.toLowerCase())).join("")}Message`.replace(/MessageMessage$/, "Message");
}

const files = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(path.join(dir, e.name)) : /\.jsx$/.test(e.name) ? [path.join(dir, e.name)] : []));
const swap = (code, from, to) => code.replace(new RegExp(`(?<![\\w$.])${from.replace(/\$/g, "\\$")}(?![\\w$])`, "g"), to);

const load = (root) => new Map(files(root).map((f) => [f, fs.readFileSync(f, "utf8")]));

/** `data/messageFWsBTs2.jsx` and its six copies: one file named after the text. */
function sharedFiles(root) {
  const all = load(root);
  const names = new Map(); // old name -> { name, from, to }
  const byText = new Map();
  for (const [from, code] of all) {
    const [one] = code.matchAll(ONE);
    const old = path.basename(from, ".jsx");
    if (!one || !one[1] || one[2] !== old || one[0].trim() !== code.trim()) continue;
    const key = `${path.dirname(from)}|${one[3]}`;
    let name = byText.get(key);
    if (!name) {
      name = nameOfText(one[4], one[3]);
      if (!name) continue;
      while ([...byText.values()].includes(name)) name = name.replace(/Message$/, "AgainMessage");
      names.set(old, { name, from, to: path.join(path.dirname(from), `${name}.jsx`) });
    } else names.set(old, { name, from });
    byText.set(key, name);
  }
  for (const { from, to } of names.values()) {
    if (to) all.set(to, all.get(from));
    all.delete(from);
    fs.rmSync(from);
  }
  for (const [f, code] of all) {
    let text = code;
    for (const [old, { name }] of names) {
      // Paths first (`data/messageFWsBTs.jsx`), then the name itself.
      // A file that declares the same name for itself is not talking about this one.
      if (text.includes(old) && !(text.includes(`const ${old} =`) && !text.startsWith(`export const ${old} =`))) text = swap(text.replaceAll(`/${old}.jsx"`, `/${name}.jsx"`), old, name);
    }
    if (text !== code || !fs.existsSync(f)) fs.writeFileSync(f, once(text));
  }
  return [byText.size, names.size - byText.size];
}

const listAt = /^export \{([^}]*)\};/gm;
const inList = (code) => [...code.matchAll(listAt)].flatMap((m) => m[1].split(",").map((x) => x.trim())).filter(Boolean);
const outside = (entry) => entry.split(" as ").at(-1);

/** One file, one copy of each text. Names it passes on stay available until `passedOn` renames them. */
function oneEach(root) {
  let merged = 0;
  for (const [f, code] of load(root)) {
    const first = new Map();
    let text = code;
    for (const [whole, isExported, old, id] of code.matchAll(ONE)) {
      if (isExported) continue;
      if (!first.has(id)) {
        first.set(id, old);
        continue;
      }
      const one = first.get(id);
      text = text.replace(whole, "").replace(listAt, (list) => swap(list, old, `${one} as @@`));
      text = swap(text, old, one).replaceAll("@@", old);
      merged++;
    }
    if (text !== code) fs.writeFileSync(f, text);
  }
  return merged;
}

/** Names passed on by the list at the end of a file, here and wherever they are imported. */
function passedOn(root) {
  const table = {};
  for (const [f, code] of load(root)) {
    const list = inList(code);
    for (const [, , old, id, words] of code.matchAll(ONE)) {
      const name = nameOfText(words, id);
      for (const entry of list) if (name && entry.split(" as ")[0] === old) (table[path.relative(root, f)] ||= {})[outside(entry)] = name;
    }
  }
  if (Object.keys(table).length) renameExports(root, table);
  for (const [f, code] of load(root)) {
    const text = once(code);
    if (text !== code) fs.writeFileSync(f, text);
  }
}

/** The name inside the file. */
function ownOnes(root) {
  let named = 0;
  for (const [f, code] of load(root)) {
    let text = code;
    for (const [, isExported, old, id, words] of code.matchAll(ONE)) {
      let name = nameOfText(words, id);
      if (isExported || !name || old === name) continue;
      text = text.replace(listAt, (list) => list.replace(new RegExp(`${old.replace(/\$/g, "\\$")} as ${name}\\b`), old));
      if (new RegExp(`\\b${name}\\b`).test(text)) name = `own${name[0].toUpperCase()}${name.slice(1)}`;
      text = swap(text, old, name);
      named++;
    }
    if (text !== code) fs.writeFileSync(f, text);
  }
  return named;
}

export function run(root) {
  const [files1, copies1] = sharedFiles(root);
  const copies2 = oneEach(root);
  passedOn(root);
  const report = { named: files1 + ownOnes(root), merged: copies1 + copies2 };
  console.log(`${report.named} messages named after their text, ${report.merged} copies dropped`);
  return report;
}

/** After merging, a name may be imported or passed on twice. */
function once(text) {
  const seen = new Set();
  return text.replace(/^(import|export) \{([^}]*)\}( from "[^"]+")?;\n/gm, (whole, kind, list, from = "") => {
    const names = list.split(",").map((x) => x.trim()).filter(Boolean);
    const left = names.filter((n) => !/Message$/.test(n) || (!seen.has(`${kind} ${n}`) && seen.add(`${kind} ${n}`)));
    return left.length === names.length ? whole : left.length ? `${kind} { ${left.join(", ")} }${from};\n` : "";
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) run(path.resolve(process.argv[2] || "source/modules"));
