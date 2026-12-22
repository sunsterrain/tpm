import test from "node:test";
import assert from "node:assert/strict";
import { unwrap } from "../scripts/unwrap-cjs.mjs";

const squash = (s) => s.replace(/\s+/g, " ").trim();

test("a reassigned record becomes one declaration", () => {
  const r = unwrap(`import data from "./a.json";
const options = { exports: {} };
const exports = options.exports;
options.exports = { messages: data };
const Name = options.exports;
const NameApi = { ...options.exports, default: Name };
export { NameApi };
export { Name as default };
`);
  assert.equal(r.changed, true);
  assert.equal(squash(r.code), squash(`import data from "./a.json";
const Name = { messages: data };
const NameApi = { ...Name, default: Name };
export { NameApi };
export { Name as default };`));
});

test("a record built through the alias keeps one object", () => {
  const r = unwrap(`const options = { exports: {} }, exports = options.exports;
exports.__esModule = true;
exports.default = function (a) { return a; };
const Name = options.exports;
export { Name as default };
`);
  assert.equal(r.changed, true);
  assert.equal(r.built, true);
  assert.equal(squash(r.code), squash(`const Name = {};
Name.__esModule = true;
Name.default = function (a) { return a; };
export { Name as default };`));
});

test("uses that would change meaning are left alone", () => {
  // the alias still points at the first object after reassignment
  assert.equal(unwrap(`const options = { exports: {} }, exports = options.exports;
exports.a = 1;
options.exports = { b: 2 };
const Name = options.exports;
export { Name as default };`).changed, false);
  // a read before the assignment sees the old object
  assert.equal(unwrap(`const options = { exports: {} }, exports = options.exports;
const early = options.exports;
options.exports = { b: 2 };
const Name = options.exports;
export { Name as default, early };`).changed, false);
  // the record escapes
  assert.equal(unwrap(`const options = { exports: {} };
options.exports = 1;
const Name = options.exports;
use(options);
export { Name as default };`).changed, false);
  // two assignments
  assert.equal(unwrap(`const options = { exports: {} };
options.exports = 1;
options.exports = 2;
const Name = options.exports;
export { Name as default };`).changed, false);
  // a nested assignment
  assert.equal(unwrap(`const options = { exports: {} };
if (x) options.exports = 1;
const Name = options.exports;
export { Name as default };`).changed, false);
});

test("evaluation of the value stays where it was", () => {
  const r = unwrap(`const options = { exports: {} };
before();
options.exports = make();
after();
const Name = options.exports;
export { Name as default };`);
  assert.equal(squash(r.code), squash(`before();
const Name = make();
after();
export { Name as default };`));
});
