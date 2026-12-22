import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { nsCallsFile, nsCallsDir } from "../scripts/ns-calls.mjs";

const squash = (s) => s.replace(/\s+/g, " ").trim();

test("a default member call becomes a default import in place of the namespace", () => {
  const { code, stats } = nsCallsFile('import * as C from "classnames";\nexport const a = (0, C.default)("x", "y");\nexport const b = (0, C.default)("z");\n');
  assert.equal(stats.calls, 2);
  assert.equal(squash(code), 'import classNames from "classnames"; export const a = classNames("x", "y"); export const b = classNames("z");');
});

test("named members become named imports; other namespace uses keep the namespace", () => {
  const { code } = nsCallsFile('import * as R from "next/router";\nexport const a = () => (0, R.useRouter)();\nexport const b = R.Router;\n');
  assert.equal(squash(code), 'import * as R from "next/router"; import { useRouter } from "next/router"; export const a = () => useRouter(); export const b = R.Router;');
});

test("an existing import of the member is reused and the namespace stays as a bare import", () => {
  const { code } = nsCallsFile('import * as D from "next/dynamic";\nimport dyn from "next/dynamic";\nexport const a = (0, D.default)(() => 1, {});\n');
  assert.equal(squash(code), 'import "next/dynamic"; import dyn from "next/dynamic"; export const a = dyn(() => 1, {});');
});

test("stale loadableGenerated module ids are dropped from dynamic() options only in that exact shape", () => {
  const { code, stats } = nsCallsFile(
    'import * as D from "next/dynamic";\nexport const a = (0, D.default)(() => 1, { loadableGenerated: { modules: [12] }, ssr: false });\nexport const b = (0, D.default)(() => 2, { loadableGenerated: { webpack: w } });\n',
  );
  assert.equal(stats.loadable, 1);
  assert.match(squash(code), /dynamic\(\(\) => 1, \{ ssr: false \}\)/);
  assert.match(squash(code), /dynamic\(\(\) => 2, \{ loadableGenerated: \{ webpack: w \} \}\)/);
});

test("names in use, shadowed call sites, unknown members and unknown packages are left alone", () => {
  for (const src of [
    'import * as C from "classnames";\nconst classNames = 1;\nexport const a = (0, C.default)("x");',
    'import * as C from "classnames";\nexport const a = (classNames) => (0, C.default)(classNames);',
    'import * as R from "react";\nexport const a = (0, R.useState)();',
    'import * as X from "left-pad";\nexport const a = (0, X.default)();',
    'import X from "./local.jsx";\nexport const a = (0, X.f)();',
  ]) {
    const { code } = nsCallsFile(src + "\n");
    assert.match(code, /\(0, [A-Z]\.\w+\)/, src);
  }
});

test("a call shadowed in one place still converts elsewhere, and the import is added once", () => {
  const { code } = nsCallsFile('import * as M from "md5";\nexport const a = (0, M.default)("x");\nexport function b(md5) { return (0, M.default)(md5); }\n');
  assert.equal(squash(code), 'import * as M from "md5"; import md5 from "md5"; export const a = md5("x"); export function b(md5) { return (0, M.default)(md5); }');
});

test("nsCallsDir rewrites only files that change", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "nscalls-"));
  fs.writeFileSync(path.join(dir, "a.jsx"), 'import * as L from "lodash/pick";\nexport const a = (0, L.default)({}, ["x"]);\n');
  fs.writeFileSync(path.join(dir, "b.jsx"), "export const b = (0, 1);\n");
  assert.deepEqual(nsCallsDir(dir), { files: 1, calls: 1, loadable: 0 });
  assert.match(fs.readFileSync(path.join(dir, "a.jsx"), "utf8"), /^import pick from "lodash\/pick";/);
  assert.deepEqual(nsCallsDir(dir), { files: 0, calls: 0, loadable: 0 });
  fs.rmSync(dir, { recursive: true });
});
