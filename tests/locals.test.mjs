import test from "node:test";
import assert from "node:assert/strict";
import { renameLocals, isMinified } from "../scripts/locals.mjs";
import { canonical, alphaCheck } from "../scripts/alpha-check.mjs";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const rename = (code) => renameLocals(code).code;

test("isMinified: one or two characters and letter+digits, but not words", () => {
  for (const n of ["e", "t", "oe", "e5", "a_", "$"]) assert.ok(isMinified(n), n);
  for (const n of ["item", "id", "props", "event", "_"]) assert.ok(!isMinified(n), n);
});

test("a callback parameter takes its name from the list it walks", () => {
  const out = rename("function f(tags){ return tags.map(e => e.id); }");
  assert.match(out, /tags\.map\(tag => tag\.id\)/);
});

test("event handler parameters become event", () => {
  const out = rename("function f(){ return <input onChange={e => e.target.value} />; }");
  assert.match(out, /onChange=\{event => event\.target\.value\}/);
});

test("catch binding becomes error", () => {
  assert.match(rename("try { go(); } catch (e) { log(e); }"), /catch \(error\)/);
});

test("useState pair is named from the attribute it feeds", () => {
  const out = rename("function C(){ const [e, t] = React.useState(false); return <button disabled={e} onClick={() => t(true)} />; }");
  assert.match(out, /\[isDisabled, setIsDisabled\]/);
});

test("renaming never captures a name used in the function", () => {
  const out = rename("function f(tags){ let tag = 1; return tags.map(e => e + tag); }");
  assert.match(out, /tags\.map\(tag2 => tag2 \+ tag\)/);
});

test("a free name in the body is not shadowed by a renamed parameter", () => {
  const out = rename("function f(tags){ return tags.map(e => e + tag); }");
  assert.ok(!/tags\.map\(tag =>/.test(out));
});

test("unrelated check", () => {
  const out = rename("function f(tags){ let item = 1; return tags.map(e => e + item); }");
  assert.match(out, /tags\.map\(tag => tag \+ item\)/);
});

test("no rename into an outer variable the inner code reads", () => {
  const out = rename("const item = 5; function f(list){ return list.map(e => e + item); }");
  assert.ok(!/map\(item =>/.test(out));
  assert.match(out, /item \+ item|item2 \+ item/);
});

test("module-level names that are exported keep their names", () => {
  const out = rename("export const e = 1; const t = 2; export { t };");
  assert.match(out, /export const e = 1/);
  assert.match(out, /export \{ ?t ?\}/);
});

test("a direct eval freezes the scopes around it and nothing else", () => {
  const out = rename("function a(){ let e = 1; return eval('e'); } function b(tags){ return tags.map(e => e); }");
  assert.match(out, /let e = 1/);
  assert.match(out, /tags\.map\(tag => tag\)/);
});

test("reserved words are never used as names", () => {
  const out = rename("function f(){ let e = x.arguments; return e; }");
  assert.ok(!/(let|const|var) arguments\b/.test(out));
  assert.ok(!/(let|const|var) eval\b/.test(out));
});

test("output always parses and renames are only renames (alpha-equivalent)", () => {
  const before = "function Foo(e){ const [t, r] = React.useState(0); const n = async (o) => { try { await go(o); } catch (e) { throw e; } }; return <div onClick={n}>{t}{e.title}</div>; }";
  const after = rename(before);
  assert.notEqual(after, before);
  assert.equal(canonical(after), canonical(before));
});

test("alpha-check fails when anything but a name changed", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "alpha-"));
  fs.mkdirSync(path.join(dir, "a")); fs.mkdirSync(path.join(dir, "b"));
  fs.writeFileSync(path.join(dir, "a/x.jsx"), "function f(e){ return e + 1; }\n");
  fs.writeFileSync(path.join(dir, "b/x.jsx"), "function f(value){ return value + 2; }\n");
  assert.deepEqual(alphaCheck(path.join(dir, "a"), path.join(dir, "b")).differ, ["x.jsx"]);
  fs.writeFileSync(path.join(dir, "b/x.jsx"), "function f(value){ return value + 1; }\n");
  assert.deepEqual(alphaCheck(path.join(dir, "a"), path.join(dir, "b")).differ, []);
});

test("a parameter takes the name every caller passes for it", () => {
  const out = rename("function show(e){ return e * 2; }\nexport function a(items){ return show(items); }\nexport function b(){ const items = []; return show(items); }");
  assert.match(out, /function show\(items\)/);
});

test("callers that disagree leave the parameter on the neutral name", () => {
  const out = rename("function show(e){ return e * 2; }\nexport function a(items){ return show(items); }\nexport function b(rows){ return show(rows); }");
  assert.match(out, /function show\(value\)/);
});

test("an exported function is not named from its in-file callers", () => {
  const out = rename("export function show(e){ return e * 2; }\nexport function a(items){ return show(items); }");
  assert.match(out, /function show\(value\)/);
});

test("a function that is also used as a value is not named from its calls", () => {
  const out = rename("function show(e){ return e * 2; }\nexport function a(items){ return [show(items), list.map(show)]; }");
  assert.match(out, /function show\(value\)/);
});

test("an optional-call callback gets its name from the method it is passed to", () => {
  const out = rename("function f(tags){ return tags?.map(e => e.id); }");
  assert.match(out, /tag => tag\.id/);
});
