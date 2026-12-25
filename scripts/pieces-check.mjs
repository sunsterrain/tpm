#!/usr/bin/env node
// Proof for scripts/pieces.mjs: puts every named piece back in place of its call and compares the result, element by
// element, with the tree the pass started from. Same tags, same props with the same values, same order of elements.
//
//   node scripts/pieces-check.mjs <modules before> <modules after>
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import * as t from "@babel/types";
import { fixedValue, TABLE } from "./pieces.mjs";
import { jsxFiles } from "./presets.mjs";

const traverse = traverseModule.default || traverseModule;

export function shapeOf(code, expand = {}) {
  const list = [];
  traverse(parse(code, { sourceType: "module", plugins: ["jsx"] }), {
    JSXOpeningElement(p) {
      const tag = code.slice(p.node.name.start, p.node.name.end);
      const piece = expand[tag];
      const props = { ...piece?.looks };
      let spreads = 0;
      for (const a of p.node.attributes) {
        if (!t.isJSXAttribute(a)) {
          props["..." + spreads++] = true;
          continue;
        }
        // An attribute that holds elements is compared through those elements.
        let holdsElements = false;
        if (a.value) p.get("attributes")[p.node.attributes.indexOf(a)].traverse({ JSXElement: () => void (holdsElements = true) });
        const v = fixedValue(a);
        props[code.slice(a.name.start, a.name.end)] = v !== undefined ? v : holdsElements ? "elements" : "code " + code.slice(a.value.start, a.value.end).replace(/[\s,;()]+/g, "");
      }
      list.push((piece?.of || tag) + " " + JSON.stringify(Object.entries(props).sort(([a], [b]) => (a < b ? -1 : 1))));
    },
  });
  return list;
}

export function check(before, after, table) {
  const shared = Object.fromEntries(table.shared.map((s) => [s.name, s]));
  const result = { files: 0, elements: 0, different: [] };
  for (const rel of jsxFiles(before)) {
    const own = Object.fromEntries((table.own[rel] || []).map((s) => [s.name, s]));
    const a = shapeOf(fs.readFileSync(path.join(before, rel), "utf8"));
    const b = shapeOf(fs.readFileSync(path.join(after, rel), "utf8"), { ...shared, ...own });
    result.files++;
    result.elements += a.length;
    const at = a.findIndex((x, i) => x !== b[i]);
    if (at !== -1 || a.length !== b.length) result.different.push({ rel, before: a[at], after: b[at] });
  }
  return result;
}

if (import.meta.url === pathToFileURL(process.argv[1] || "").href) {
  const r = check(process.argv[2], process.argv[3], JSON.parse(fs.readFileSync(TABLE, "utf8")));
  console.log(JSON.stringify({ files: r.files, elements: r.elements, different: r.different.length }));
  for (const d of r.different.slice(0, 5)) console.log(d.rel, "\n  before", d.before, "\n  after ", d.after);
  if (r.different.length) process.exit(1);
}
