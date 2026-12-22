import test from "node:test";
import assert from "node:assert/strict";
import { literals } from "../scripts/literals.mjs";

const run = (code) => literals(code).code.replace(/\s+/g, " ").trim();

test("minified booleans become true and false", () => {
  assert.equal(run("const a = !0, b = !1, c = !!0;"), "const a = true, b = false, c = !true;");
});

test("void 0 becomes undefined unless undefined is shadowed", () => {
  assert.equal(run("let a = void 0;"), "let a = undefined;");
  assert.equal(run("function f(undefined) { return void 0; }"), "function f(undefined) { return void 0; }");
});

test("literal-first equality checks are flipped, other checks are not", () => {
  assert.equal(run('if ("string" == typeof x && void 0 === y.z && null != f()) g();'), 'if (typeof x == "string" && y.z === undefined && f() != null) g();');
  assert.equal(run("if (0 < x || 1 === 2 || a === b) g();"), "if (0 < x || 1 === 2 || a === b) g();");
});

test("indirect calls keep their this binding", () => {
  assert.equal(run("(0, a.b)(c);"), "(0, a.b)(c);");
});

test("unchanged code is returned as is", () => {
  const code = "const x = 1;\n";
  assert.deepEqual(literals(code), { code, changed: false, stats: { booleans: 0, undefineds: 0, swapped: 0 } });
});
