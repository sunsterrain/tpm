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

function auditNested(files) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "tpm-tree-"));
  for (const [n, c] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(dir, n)), { recursive: true });
    fs.writeFileSync(path.join(dir, n), c);
  }
  const r = spawnSync(process.execPath, ["scripts/check-tree.mjs", dir], { cwd: process.cwd(), encoding: "utf8" });
  fs.rmSync(dir, { recursive: true, force: true });
  return r;
}
test("pages next to modules are audited too, and build output is skipped", () => {
  const ok = auditNested({
    "modules/b.jsx": "export const z = 1;\n",
    "pages/index.jsx": 'import { z } from "../modules/b.jsx";\nimport "../styles/s.css";\nexport default z;\n',
    "styles/s.css": "a{}\n",
    "out/junk.js": 'import "./nope.js";\n',
  });
  assert.equal(ok.status, 0, ok.stdout);
  const bad = auditNested({
    "modules/b.jsx": "export const z = 1;\n",
    "pages/index.jsx": 'import { q } from "../modules/b.jsx";\nexport default q;\n',
  });
  assert.notEqual(bad.status, 0);
});

test("static SCCs include self-loops and re-exports but exclude lazy return edges", () => {
  const result = auditNested({
    "a.js": 'import "./b"; import "./c";',
    "b.js": 'export * from "./a";',
    "c.js": 'import "./b"; import "./d";',
    "d.js": 'import "./d"; export const load = () => import("./a");',
  });
  assert.equal(result.status, 0, result.stdout);
  const stats = JSON.parse(result.stdout.split("checked: ")[1]);
  assert.deepEqual(stats.cyclicComponentSizes, [3, 1]);
  assert.equal(stats.cycles, 2);
});
