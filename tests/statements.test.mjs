import test from "node:test";
import assert from "node:assert/strict";
import { statementsFromSequences } from "../scripts/statements.mjs";

// Run a function body that logs what it does; the log and the result must not change.
const run = (code, ...args) => {
  const log = [];
  const L = (x) => (log.push(x), x);
  const result = new Function("L", `${code}\nreturn typeof f === "function" ? f(...arguments[1]) : undefined;`)(L, args);
  return { log, result };
};
const check = (source, argsList) => {
  const { code, stats } = statementsFromSequences(source);
  for (const args of argsList) assert.deepEqual(run(code, ...args), run(source, ...args), JSON.stringify(args));
  return { code, stats };
};

test("comma statements, returns and throws are split in order", () => {
  const { code, stats } = check(`function f(x) { L(1), L(2), L(3); return L("a"), L("b"), x + 1; }`, [[1]]);
  assert.equal(stats.statements, 1);
  assert.equal(stats.returns, 1);
  assert.doesNotMatch(code, /,\s*L\(/);
  const thrown = statementsFromSequences(`function f() { throw L(1), new Error("x"); }`);
  assert.match(thrown.code, /L\(1\);\s*throw new Error/);
});

test("conditions, arrows and declarations keep their value", () => {
  const { code } = check(
    `function f(x) { if (L("t"), x) { L("yes"); } else if (L("e"), !x) { L("no"); }
       const g = (y) => (L("g"), y * 2);
       const z = (L("z"), g(x));
       return z; }`,
    [[1], [0]],
  );
  assert.doesNotMatch(code, /\(L\("(t|e|g|z)"\),/);
});

test("conditional and logical statements become if statements", () => {
  const { code } = check(
    `function f(a, b) { a && (L(1), L(2)); a || (L(3), L(4)); b ? (L(5), L(6)) : (L(7), L(8)); a ? L(9) : (L(10), L(11)); return 1; }`,
    [[true, true], [false, false], [true, false], [false, true]],
  );
  assert.match(code, /if \(a\)/);
  assert.match(code, /if \(!a\)/);
});

test("unbraced branches get a block and labels are left alone", () => {
  const { code } = check(`function f(a) { if (a) L(1), L(2); else L(3), L(4); for (const i of [1, 2]) L(i), L(i * 10); return a; }`, [[true], [false]]);
  assert.match(code, /if \(a\) \{/);
  const labelled = `function f() { out: L(1), L(2); return 1; }`;
  assert.match(statementsFromSequences(labelled).code, /out:\s*L\(1\), L\(2\)/);
});

test("indirect calls and sequences inside bigger expressions stay", () => {
  const src = `function f(o) { return (0, o.fn)(L(1)) + (L(2), L(3)); }`;
  const { code } = statementsFromSequences(src);
  assert.match(code, /\(0, o\.fn\)/);
  assert.match(code, /\(L\(2\), L\(3\)\)/);
});

test("no-effect tails are dropped", () => {
  const { code } = check(`function f(a) { a && (L(1), void 0); return (L(2), 0), 5; }`, [[true], [false]]);
  assert.doesNotMatch(code, /void 0/);
});
