// Write the English text beside every translation id: `<Trans id="Orqrxx" /* Save */ />`.
//
// The bundle keeps only the ids. The text comes from catalogs/English.json, so it is what the app shows in English.
// Comments only: nothing that runs changes, and other languages fall back exactly as before.
//   node scripts/message-comments.mjs <modules dir>
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import * as t from "@babel/types";

const traverse = traverseModule.default || traverseModule;
const LONGEST = 90;

// ["Added ", ["addedDate"]] -> "Added {addedDate}"
export function readable(message) {
  const text = (parts) =>
    parts
      .map((x) => {
        if (typeof x === "string") return x;
        const [name, , options] = x;
        return options && typeof options === "object" && options.other ? text(options.other).replaceAll("#", `{${name}}`) : `{${name}}`;
      })
      .join("");
  const line = (typeof message === "string" ? message : text(message)).replace(/\s+/g, " ").replaceAll("*/", "* /").trim();
  return line.length > LONGEST ? `${line.slice(0, LONGEST).trimEnd()}...` : line;
}

export function commentMessages(code, messages) {
  const ast = parse(code, { sourceType: "module", plugins: ["jsx"] });
  const at = [];
  const note = (node) => {
    if (!t.isStringLiteral(node) || !Object.hasOwn(messages, node.value)) return;
    const text = readable(messages[node.value]);
    if (text && !/^\s*\/\*/.test(code.slice(node.end))) at.push([node.end, ` /* ${text} */`]);
  };
  traverse(ast, {
    JSXAttribute(p) {
      if (p.node.name.name === "id" && p.parent.name.name === "Trans") note(p.node.value);
    },
    ObjectProperty(p) {
      if (!t.isIdentifier(p.node.key, { name: "id" }) || p.node.computed) return;
      if (/^[\w+/-]{6}$/.test(p.node.value.value ?? "")) note(p.node.value);
    },
    CallExpression(p) {
      const { callee, arguments: args } = p.node;
      if (t.isIdentifier(callee, { name: "_" }) || (t.isMemberExpression(callee) && t.isIdentifier(callee.property, { name: "_" }))) note(args[0]);
    },
  });
  let out = code;
  for (const [end, text] of at.sort((a, b) => b[0] - a[0])) out = out.slice(0, end) + text + out.slice(end);
  return { code: out, count: at.length };
}

export function run(dir) {
  const catalog = JSON.parse(fs.readFileSync(path.join(dir, "catalogs/English.json"), "utf8"));
  const total = { files: 0, messages: 0 };
  for (const rel of fs.readdirSync(dir, { recursive: true }).filter((x) => x.endsWith(".jsx")).sort()) {
    const file = path.join(dir, rel);
    const { code, count } = commentMessages(fs.readFileSync(file, "utf8"), catalog.messages || catalog);
    if (!count) continue;
    fs.writeFileSync(file, code);
    total.files++;
    total.messages += count;
  }
  return total;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) console.log("message-comments:", JSON.stringify(run(process.argv[2])));
