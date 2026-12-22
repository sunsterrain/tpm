import test from "node:test";
import assert from "node:assert/strict";
import { idioms } from "../scripts/idioms.mjs";

const flat = (code) => idioms(code).code.replace(/\s+/g, " ").trim();

test("a statement written with && becomes an if", () => {
  assert.match(flat("function f(a, b) { a && b(); }"), /if \(a\) \{? ?b\(\);/);
});

test("a ternary used as a statement becomes if and else, in the same order", () => {
  const seen = [];
  const body = "a ? log('yes') : log('no'); a || log('or');";
  for (const a of [true, false])
    for (const code of [`function f(a, log) { ${body} }`, idioms(`function f(a, log) { ${body} }`).code]) {
      const out = [];
      new Function("a", "log", `${code}; f(a, log);`)(a, (x) => out.push(x));
      seen.push(out.join());
    }
  assert.deepEqual(seen, ["yes", "yes", "no,or", "no,or"]);
});

test("a value that is read keeps its && expression", () => {
  assert.match(flat("function f(a, b) { return a && b(); }"), /return a && b\(\)/);
});

test("a name that is assigned again never becomes const", () => {
  const code = flat("function f() { let a = 1; let b = 2; b = 3; return a + b; }");
  assert.match(code, /const a = 1/);
  assert.match(code, /let b = 2/);
});

test("running it twice changes nothing more", () => {
  const once = idioms("function f(a, b, c) { a && (b(), c()); return void 0; }").code;
  assert.equal(idioms(once).code, once);
});
