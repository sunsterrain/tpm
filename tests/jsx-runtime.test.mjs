import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { runtimeFile, runtimeDir } from "../scripts/jsx-runtime.mjs";

const NS = 'import * as R from "react/jsx-runtime";\n';
const run = (src) => runtimeFile(NS + src);
const squash = (s) => s.replace(/\s+/g, " ").trim();

test("plain fragments become <>, the unused namespace stays as a bare import", () => {
  const { code, stats } = run("export const A = () => <R.Fragment><b /></R.Fragment>;");
  assert.equal(stats.fragments, 1);
  assert.match(code, /^import "react\/jsx-runtime";/);
  assert.match(code, /<><b \/><\/>/);
});

test("a fragment with attributes, or from another namespace, is left alone", () => {
  const { code } = run('import * as X from "x";\nexport const A = (k) => [<R.Fragment key={k}><b /></R.Fragment>, <X.Fragment><i /></X.Fragment>];');
  assert.match(code, /<R\.Fragment key=\{k\}>/);
  assert.match(code, /<X\.Fragment>/);
  assert.match(code, /import \* as R/);
});

test("jsx and jsxs calls with a component type become elements, keys become attributes", () => {
  const { code, stats } = run('import { P, Q } from "p";\nexport const A = (n, c) => (0, R.jsxs)(P, { a: 1, "data-x": "y", children: [(0, R.jsx)(Q, {}, n), c] });');
  assert.equal(stats.calls, 2);
  assert.equal(squash(code.split("\n").slice(2).join("\n")), "export const A = (n, c) => <P a={1} data-x=\"y\"><Q key={n} />{c}</P>;");
});

test("calls JSX cannot express as the same call stay calls", () => {
  for (const src of [
    "(0, R.jsx)(P, { children: 1, a: 2 })", // children not last
    "(0, R.jsx)(P, { key: 1 })", // key inside props
    "(0, R.jsxs)(P, { children: c })", // static children that are not an array literal
    "(0, R.jsx)(P, p)", // props not a literal
    "(0, R.jsx)(P, { [k]: 1 })", // computed key
    "(0, R.jsx)(P, {}, f())", // key with a side effect
  ]) {
    const { code } = run(`import { P } from "p";\nexport const A = (c, p, k, f) => ${src};`);
    assert.match(code, /R\.jsxs?\)/, src);
  }
});

test("a conditional tag is hoisted into a const before the return", () => {
  const { code, stats } = run('export function A({ on, x }) {\n  const b = on;\n  return (0, R.jsxs)(b ? "button" : "div", { type: "button", children: [x, "y"] });\n}');
  assert.equal(stats.hoisted, 1);
  assert.match(squash(code), /const b = on; const Tag = b \? "button" : "div"; return <Tag type="button">\{x\}\{"y"\}<\/Tag>;/);
});

test("a type built from a reassigned or later-declared name is not hoisted", () => {
  const a = run('export function A(x) {\n  let b = 1;\n  b = 2;\n  return (0, R.jsx)(b ? "i" : "b", {});\n}');
  assert.match(a.code, /R\.jsx\)/);
  const b = run('export function A(x) {\n  return [() => (0, R.jsx)(c || "b", {}), 1];\n  const c = 1;\n}');
  assert.match(b.code, /R\.jsx\)/);
});

test("an expression arrow gets a block body so the picked icon can be hoisted", () => {
  const { code } = run("export const A = ({ on, icon, activeIcon }) => (0, R.jsx)((on && activeIcon) || icon, { className: \"w\" });");
  assert.match(squash(code), /=> \{ const Icon = on && activeIcon \|\| icon; return <Icon className="w" \/>; \}/);
});

test("an inline function type becomes a named const in the same function", () => {
  const { code } = run('import { S } from "s";\nexport function plans() {\n  return [{ name: "Gold Plus", icon: (0, R.jsx)(function ({ c }) { return <S c={c} />; }, { c: "x" }) }];\n}');
  assert.match(squash(code), /export function plans\(\) \{ const GoldPlusIcon = function \(\{ c \}\) \{ return <S c=\{c\} \/>; \}; return \[\{ name: "Gold Plus", icon: <GoldPlusIcon c="x" \/> \}\];/);
});

test("the hoisted name avoids names already in use", () => {
  const { code } = run('const Tag = 1;\nexport function A(b) {\n  return (0, R.jsx)(b ? "i" : "b", {});\n}');
  assert.match(code, /const Tag2 = b \? "i" : "b";/);
});

test("the namespace import is kept while other references remain", () => {
  const { code } = run("export const A = () => [<R.Fragment />, R.jsx];");
  assert.match(code, /import \* as R from "react\/jsx-runtime";/);
});

test("runtimeDir rewrites only files that change", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "jsxrt-"));
  fs.writeFileSync(path.join(dir, "a.jsx"), NS + "export const A = () => <R.Fragment>a</R.Fragment>;\n");
  fs.writeFileSync(path.join(dir, "b.jsx"), "export const B = 1;\n");
  assert.deepEqual(runtimeDir(dir), { files: 1, fragments: 1, calls: 0, hoisted: 0 });
  assert.deepEqual(runtimeDir(dir), { files: 0, fragments: 0, calls: 0, hoisted: 0 });
  fs.rmSync(dir, { recursive: true });
});
