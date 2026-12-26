import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { findOrphans } from "../scripts/orphans.mjs";

function fixture(files) {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), "orph-"));
  for (const [f, c] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(d, f)), { recursive: true });
    fs.writeFileSync(path.join(d, f), c);
  }
  return d;
}

test("reports files nothing reaches, follows re-exports and literal dynamic imports", () => {
  const d = fixture({
    "pages/index.jsx": 'import A from "../modules/A.jsx"; export default A;',
    "modules/A.jsx": 'export * from "./B"; export const l = () => import("./C.jsx"); export default 1;',
    "modules/B.js": "export const b = 1;",
    "modules/C.jsx": "export default 2;",
    "modules/Old.jsx": "export default 3;",
  });
  const r = findOrphans(d);
  assert.deepEqual(r.orphans, ["modules/Old.jsx"]);
  assert.equal(r.reached, 3);
  assert.equal(r.unresolved.length, 0);
});

test("reports unresolved literal imports and computed dynamic imports", () => {
  const d = fixture({
    "pages/index.jsx": 'import "../modules/A.jsx";',
    "modules/A.jsx": 'import "./Missing.jsx"; export const f = (n) => import("./x/" + n);',
  });
  const r = findOrphans(d);
  assert.equal(r.unresolved.length, 1);
  assert.deepEqual(r.computed, ["modules/A.jsx"]);
});

test("finds the folder of a type import and does not report declaration files", () => {
  const d = fixture({
    "pages/index.jsx": 'import "../shared/a.ts";',
    "shared/a.ts": 'import type { A } from "./types"; export const a: A = 1;',
    "shared/types/index.d.ts": "export type A = number;",
    "shared/types/globals.d.ts": "declare const app: string;",
    "shared/old.ts": "export const old = 1;",
  });
  const r = findOrphans(d);
  assert.deepEqual(r.orphans, ["shared/old.ts"]);
  assert.deepEqual(r.unresolved, []);
});

test("the active tree has no orphans", { skip: !fs.existsSync("source/pages") }, () => {
  const r = findOrphans("source");
  assert.deepEqual(r.orphans, []);
  assert.deepEqual(r.unresolved, []);
});
