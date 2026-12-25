import test from "node:test";
import assert from "node:assert/strict";
import { looksFile, matchLooks, mergeTables, optionsOf } from "../scripts/looks.mjs";
import { TABLES } from "../scripts/looks-table.mjs";

test("the largest group of classes is taken first and the rest is left over", () => {
  const options = optionsOf({ align: { center: "items-center" }, layout: { row: "flex", rowCenter: "flex items-center" }, grow: "grow" });
  const { props, left } = matchLooks(["flex", "items-center", "grow", "odd"], options, new Set());
  assert.deepEqual([...props], [["layout", "rowCenter"], ["grow", true]]);
  assert.deepEqual([...left], ["odd"]);
});

test("an axis the call already sets is not set twice", () => {
  const { props, left } = matchLooks(["flex"], optionsOf({ layout: { row: "flex" } }), new Set(["layout"]));
  assert.equal(props.size, 0);
  assert.deepEqual([...left], ["flex"]);
});

test("a name that already stands for other classes is refused", () => {
  assert.throws(() => mergeTables({ tone: { a: "x" } }, { tone: { a: "y" } }));
});

const tables = Object.fromEntries(Object.entries(TABLES).map(([name, table]) => [name, { all: table, added: table, newAxes: new Set(), options: optionsOf(table) }]));
test("shape of the tables", () => {
  for (const [name, { options }] of Object.entries(tables)) for (const o of options) assert.ok(o.set.length, `${name}.${o.axis}.${o.name}`);
});

test("a plain element with named looks becomes the component for its tag", () => {
  const input = 'export const X = () => <a href="/x" className="uppercase underline break-words">x</a>;\n';
  const { code, made } = looksFile(input, "X.jsx", tables);
  assert.match(code, /<Anchor /);
  assert.ok([...made].includes("Anchor"));
  assert.doesNotMatch(code, /className/);
});

test("a themed button takes the classes a call adds as props", () => {
  const { code } = looksFile('import { ThemedButton } from "./ui/ThemedButton.jsx";\nexport const X = () => <ThemedButton theme="red" className="w-full !h-12">x</ThemedButton>;\n', "X.jsx", tables);
  assert.match(code, /fullWidth/);
  assert.match(code, /height="12"|height=\{12\}/);
  assert.doesNotMatch(code, /className/);
});
