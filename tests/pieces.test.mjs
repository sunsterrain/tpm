import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { piecesFile, fits, sharesState, readElements, TABLE } from "../scripts/pieces.mjs";
import { shapeOf } from "../scripts/pieces-check.mjs";

const isPrimitive = (tag) => tag === "Stack" || tag === "Row";
const STACK = "components/ui/Stack.jsx#Stack";
const table = {
  shared: [{ name: "ChoiceRow", of: "Stack", from: STACK, folder: "layout", looks: { gap: "2", px: "3", rounded: "lg" } }],
  own: { "a/File.jsx": [{ name: "TitleBox", of: "div", looks: { className: "a b c d" } }] },
};
const head = 'import { Stack } from "../components/ui/Stack.jsx";\n';
const run = (jsx, before = head) => piecesFile(`${before}export const X = (p) => ${jsx};\n`, "a/File.jsx", table, isPrimitive);

test("a shared look becomes a component and behaviour stays at the call", () => {
  const { code } = run('<Stack data-id="x" gap="2" px="3" rounded="lg" onClick={p.go}>hi</Stack>');
  assert.match(code, /<ChoiceRow data-id="x"\s+onClick=\{p\.go\}>hi<\/ChoiceRow>/);
  assert.match(code, /import \{ ChoiceRow \} from "\.\.\/components\/layout\/ChoiceRow\.jsx"/);
  assert.doesNotMatch(code, /ui\/Stack/);
});

test("one different option is passed as a prop, two are not", () => {
  assert.match(run('<Stack gap="2" px="4" rounded="lg" />').code, /<ChoiceRow\s+px="4"\s*\/>/);
  assert.match(run('<Stack gap="1" px="4" rounded="lg" />').code, /<Stack gap/);
  assert.equal(fits({ className: "a", gap: "1", px: "1" }, { className: "b", gap: "1", px: "1" }), false);
});

test("a look used once goes to the elements file next door", () => {
  const { code, own } = run('<div className="a b c d" id="t" />', "");
  assert.match(code, /import \{\s*TitleBox,?\s*\} from "\.\/FileElements\.jsx"/);
  assert.match(own, /export function TitleBox\(props\) \{\n  return <div className="a b c d" \{\.\.\.props\} \/>;/);
});

test("left alone: a spread before an option, a taken name, a transition's child class", () => {
  assert.match(run('<Stack {...p} gap="2" px="3" rounded="lg" />').code, /<Stack \{\.\.\.p\}/);
  assert.match(run('[ChoiceRow, <Stack gap="2" px="3" rounded="lg" />]', head + "const ChoiceRow = 1;\n").code, /<Stack gap/);
  assert.match(run('<Transition><div className="a b c d" /></Transition>').code, /<div className/);
});

test("alternatives at one position keep one component when React could notice", () => {
  const { code, stats } = run('p.a ? <Stack gap="2" px="3" rounded="lg"><i /></Stack> : <Stack gap="9"><i /></Stack>');
  assert.equal(stats.keptTogether, 1);
  assert.doesNotMatch(code, /ChoiceRow/);
  const el = (c) => readElements(`x(${c})`, "f.jsx", isPrimitive).elements[0].node;
  assert.equal(sharesState(el("<p><b/></p>"), el("<p><i/></p>")), false);
});

test("the names in the table are unique and the check sees a lost option", () => {
  const { shared, own } = JSON.parse(fs.readFileSync(TABLE, "utf8"));
  assert.equal(new Set(shared.map((s) => s.name)).size, shared.length);
  const all = new Set(shared.map((s) => s.name));
  for (const list of Object.values(own)) {
    assert.equal(new Set(list.map((s) => s.name)).size, list.length);
    for (const s of list) assert.ok(/^[A-Z][A-Za-z0-9]*$/.test(s.name) && !all.has(s.name), s.name);
  }
  const before = shapeOf('<Stack gap="2" px="3" id="a" />');
  const piece = { ChoiceRow: { of: "Stack", looks: { gap: "2", px: "3" } } };
  assert.deepEqual(shapeOf('<ChoiceRow id="a" />', piece), before);
  assert.notDeepEqual(shapeOf('<ChoiceRow id="b" />', piece), before);
});
