// The object-level contract gate in check-tree: every static access on an
// export table (a getter object such as ChatUtilitiesApi) must name a key the
// table really has, across imports, re-exports and constant alias chains.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

function audit(files) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "tpm-contract-"));
  for (const [n, c] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(dir, n)), { recursive: true });
    fs.writeFileSync(path.join(dir, n), c);
  }
  const r = spawnSync(process.execPath, ["scripts/check-tree.mjs", dir], { cwd: process.cwd(), encoding: "utf8" });
  fs.rmSync(dir, { recursive: true, force: true });
  return r;
}

const TABLE =
  "var getMessageText = (x) => String(x), resolveApiOrigin = () => 'o', resourceTypes = { BLOB: 'blob' };\n" +
  "let ChatUtilitiesApi;\n" +
  "ChatUtilitiesApi = { get getMessageText() { return getMessageText; }, get resolveApiOrigin() { return resolveApiOrigin; }, get resourceTypes() { return resourceTypes; } };\n" +
  "export { ChatUtilitiesApi };\n";
const IMP = 'import { ChatUtilitiesApi } from "./utilities/ChatUtilities.jsx";\n';
const tree = (consumer, extra = {}) => audit({ "utilities/ChatUtilities.jsx": TABLE, "a.jsx": consumer, ...extra });

test("valid accesses through every form pass", () => {
  const r = tree(
    IMP +
      "var b = ChatUtilitiesApi;\nvar c = b;\nconst { resolveApiOrigin: o } = c;\n" +
      'export const a = [(0, b.getMessageText)(1), c?.resourceTypes.BLOB, b["resolveApiOrigin"], o, b.hasOwnProperty("x")];\n',
  );
  assert.equal(r.status, 0, r.stdout + r.stderr);
});

test("the original bug fails: (0, alias.BU)() on the table", () => {
  const r = tree(IMP + "var undefinedBinding9 = ChatUtilitiesApi;\nexport const a = (0, undefinedBinding9.BU)(1);\n");
  assert.notEqual(r.status, 0);
  assert.match(r.stdout, /invalid table member/);
  assert.match(r.stdout, /\.BU/);
});

test("stale keys fail in direct, optional, computed and destructured form", () => {
  for (const body of ["ChatUtilitiesApi.kk()", "ChatUtilitiesApi?.mC", 'ChatUtilitiesApi["q9"].BLOB', "(({ kk }) => kk)(ChatUtilitiesApi)"]) {
    const code = body.startsWith("((") ? IMP + "const { kk } = ChatUtilitiesApi;\nexport const a = kk;\n" : IMP + `export const a = ${body};\n`;
    const r = tree(code);
    assert.notEqual(r.status, 0, body);
    assert.match(r.stdout, /invalid table member/, body);
  }
});

test("cross-module: a table re-exported under another name is still checked", () => {
  const r = tree('import { ChatUtilitiesApi as U } from "./mid.jsx";\nvar x = U;\nexport const a = x.kk;\n', {
    "mid.jsx": 'export { ChatUtilitiesApi } from "./utilities/ChatUtilities.jsx";\n',
  });
  assert.notEqual(r.status, 0);
  assert.match(r.stdout, /\.kk/);
});

test("cross-module: export * chains are followed", () => {
  const r = tree('import { ChatUtilitiesApi } from "./mid.jsx";\nexport const a = ChatUtilitiesApi.q9;\n', {
    "mid.jsx": 'export * from "./utilities/ChatUtilities.jsx";\n',
  });
  assert.notEqual(r.status, 0);
  assert.match(r.stdout, /\.q9/);
});

test("a shadowing local is not checked against the table", () => {
  const r = tree(IMP + "function f(ChatUtilitiesApi) { return ChatUtilitiesApi.kk; }\nexport const a = [f, ChatUtilitiesApi.getMessageText];\n");
  assert.equal(r.status, 0, r.stdout + r.stderr);
});

test("reassigned aliases and assignment targets are not guessed", () => {
  const r = tree(IMP + "var b = ChatUtilitiesApi;\nb = {};\nexport const a = b.kk;\n");
  assert.equal(r.status, 0, r.stdout + r.stderr);
});

test("tables written through members are treated as open and skipped", () => {
  const r = audit({
    "t.jsx": "let T;\nT = { get a() { return 1; } };\nT.extra = 2;\nexport { T };\n",
    "a.jsx": 'import { T } from "./t.jsx";\nexport const a = T.extra;\n',
  });
  assert.equal(r.status, 0, r.stdout + r.stderr);
});

test("an object that is assigned twice is not treated as a closed table", () => {
  const r = audit({
    "t.jsx": "var T = {};\nT = { get a() { return 1; } };\nexport { T };\n",
    "a.jsx": 'import { T } from "./t.jsx";\nexport const a = T.zz;\n',
  });
  assert.equal(r.status, 0, r.stdout + r.stderr);
});

test("a wrapper that only calls itself fails the gate", () => {
  for (const body of [
    "export function useX(a) {\n  let save = (...args) => save({ a }, ...args);\n  return save;\n}\n",
    "export function useX(a) {\n  const save = async (...args) => await save({ a }, ...args);\n  return save;\n}\n",
    "export function save(x) {\n  return save(x);\n}\n",
  ]) {
    const r = tree(body);
    assert.notEqual(r.status, 0, body);
    assert.match(r.stdout + r.stderr, /calls itself/);
  }
});

test("calling an import of the same spelling from another scope, or real recursion, passes", () => {
  const r = tree(
    'import { save } from "./save.jsx";\n' +
      "export function useX(a) {\n  let run = (...args) => save({ a }, ...args);\n  return run;\n}\n" +
      "export function fact(n) {\n  if (n < 2) return 1;\n  return n * fact(n - 1);\n}\n" +
      "export function useY(a) {\n  let save2 = (x) => { const save2 = (y) => y; return save2(x); };\n  return save2;\n}\n",
    { "save.jsx": "export function save(o, x) {\n  return [o, x];\n}\n" },
  );
  assert.equal(r.status, 0, r.stdout + r.stderr);
});
