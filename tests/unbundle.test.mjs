import assert from "node:assert/strict";
import test from "node:test";
import { nameFunctions, replaceByHand, unbundle } from "../scripts/unbundle.mjs";

const flat = (code) => code.replace(/\s+/g, " ").trim();
const run = (code) => flat(unbundle(code, "test.jsx", {}));

test("a comma chain becomes statements in the same order", () => {
  const out = run("function save(a) { (first(a), second(a)); return (third(a), a); }");
  assert.doesNotMatch(out, /\(first\(a\), second/);
  assert.ok(out.indexOf("first(a)") < out.indexOf("second(a)") && out.indexOf("second(a)") < out.indexOf("third(a)"));
  assert.match(out, /return a;/);
});

test("a function called on the spot gets its name, and keeps calling itself", () => {
  const code = "export const total = (list) => { const sum = (function o(items) { return items.length ? items[0] + o(items.slice(1)) : 0; })(list); return sum; };";
  const out = flat(nameFunctions(code, ["addUp"], "test.jsx"));
  assert.match(out, /function addUp\(items\) \{/);
  assert.match(out, /items\[0\] \+ addUp\(items\.slice\(1\)\)/);
  assert.match(out, /const sum = \(?addUp\)?\(list\)/);
});

test("a name that is already used stops the pass", () => {
  assert.throws(() => nameFunctions("const addUp = 1; export const x = ((a) => a + addUp)(2);", ["addUp"], "test.jsx"), /taken/);
});

test("a place done by hand must be there exactly once", () => {
  assert.equal(flat(replaceByHand("const a = b\n  + c;", [["b + c", "sum"]], "test.jsx")), "const a = sum;");
  assert.throws(() => replaceByHand("const a = 1;", [["b + c", "sum"]], "test.jsx"), /found 0 times/);
});

test("a value on the line after an arrow is still returned", () => {
  const code = "export const queue = (last) => (task) =>\n  (last = (async (previous) => { await previous; return task(last); })(last));";
  assert.match(flat(nameFunctions(code, ["runNext"], "test.jsx")), /return \(?last = \(?runNext\)?\(last\)\)?;/);
});
