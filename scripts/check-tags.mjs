import fs from "node:fs";
import { parse } from "@babel/parser";
import walk from "@babel/traverse";
import assert from "node:assert/strict";
function inventory(root) {
  const tags = {};
  for (const file of fs
    .readdirSync(root, { recursive: true })
    .filter((x) => x.endsWith(".jsx"))) {
    let ast = parse(fs.readFileSync(root + "/" + file, "utf8"), {
      sourceType: "module",
      plugins: ["jsx"],
    });
    walk.default(ast, {
      JSXOpeningElement(p) {
        let tag = p.node.name.name;
        if (typeof tag === "string" && /^[a-z]/.test(tag))
          tags[tag] = (tags[tag] || 0) + 1;
      },
    });
  }
  return tags;
}
const expected = inventory(process.argv[2]),
  actual = inventory(process.argv[3]);
assert.deepEqual(actual, expected);
console.log(
  "Matched intrinsic JSX tags:",
  Object.values(actual).reduce((a, b) => a + b, 0),
);
