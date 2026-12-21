// The auditor must fail on unresolved imports and missing exports, and pass on a clean tree.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

function audit(files) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "tpm-tree-"));
  for (const [n, c] of Object.entries(files)) fs.writeFileSync(path.join(dir, n), c);
  const r = spawnSync(process.execPath, ["scripts/check-tree.mjs", dir], { cwd: process.cwd(), encoding: "utf8" });
  fs.rmSync(dir, { recursive: true, force: true });
  return r;
}

test("clean tree passes", () => {
  const r = audit({ "a.jsx": 'import { z } from "./b.jsx";\nexport const a = z;\n', "b.jsx": "export const z = 1;\n" });
  assert.equal(r.status, 0, r.stdout + r.stderr);
});
test("unresolved relative import fails", () => {
  const r = audit({ "a.jsx": 'import { q } from "./missing.jsx";\nexport const a = q;\n' });
  assert.notEqual(r.status, 0);
  assert.match(r.stdout, /unresolved/);
});
test("importing a name that is not exported fails", () => {
  const r = audit({ "a.jsx": 'import { y } from "./b.jsx";\nexport const a = y;\n', "b.jsx": "export const z = 1;\n" });
  assert.notEqual(r.status, 0);
});
