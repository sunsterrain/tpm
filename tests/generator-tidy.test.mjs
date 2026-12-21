// Regression fixtures for the tidy stage: side effects and bindings must survive.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const project = process.cwd();
function tidy(files) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "tpm-tidy-"));
  for (const [name, code] of Object.entries(files)) fs.writeFileSync(path.join(dir, name), code);
  const r = spawnSync(process.execPath, ["scripts/tidy.mjs", dir], { cwd: project, encoding: "utf8" });
  assert.equal(r.status, 0, r.stderr);
  const out = Object.fromEntries(Object.keys(files).map((n) => [n, fs.readFileSync(path.join(dir, n), "utf8")]));
  fs.rmSync(dir, { recursive: true, force: true });
  return out;
}

test("bare imports are kept even when every local is unused (registration side effects)", () => {
  const { "a.jsx": a } = tidy({ "a.jsx": 'import { unused } from "./registry.jsx";\nexport const x = 1;\n' });
  assert.match(a, /import\s*(\{\s*\})?\s*from "\.\/registry\.jsx"|import "\.\/registry\.jsx"/);
});

test("unused named imports are dropped, used ones kept", () => {
  const { "a.jsx": a } = tidy({ "a.jsx": 'import { used, unused } from "pkg";\nexport const x = used();\n' });
  assert.match(a, /used/);
  assert.doesNotMatch(a, /unused/);
});

test("calls with side effects inside a sequence statement survive; bare identifiers are removed", () => {
  const { "a.jsx": a } = tidy({ "a.jsx": "let a = 1, b = 2;\na, b, sideEffect();\nexport { a, b };\n" });
  assert.match(a, /sideEffect\(\)/);
  assert.doesNotMatch(a, /a, b, sideEffect/);
});

test("shadowed names are not treated as unused imports", () => {
  const src = 'import { value } from "pkg";\nexport function f(value2) { const value = 3; return value + value2; }\nexport const y = value;\n';
  const { "a.jsx": a } = tidy({ "a.jsx": src });
  assert.match(a, /import \{ value \} from "pkg"/);
});

test("JSX tags count as uses of a binding", () => {
  const { "a.jsx": a } = tidy({ "a.jsx": 'import { Box } from "pkg";\nexport const x = <Box />;\n' });
  assert.match(a, /import \{ Box \} from "pkg"/);
});

test("shorthand properties are produced and kept valid", () => {
  const { "a.jsx": a } = tidy({ "a.jsx": "const v = 1;\nexport const o = { v: v, w: 2 };\n" });
  assert.match(a, /\{\s*v,\s*w: 2\s*\}/);
});

test("circular imports between two files are preserved", () => {
  const out = tidy({
    "a.jsx": 'import { b } from "./b.jsx";\nexport const a = () => b;\n',
    "b.jsx": 'import { a } from "./a.jsx";\nexport const b = () => a;\n',
  });
  assert.match(out["a.jsx"], /from "\.\/b\.jsx"/);
  assert.match(out["b.jsx"], /from "\.\/a\.jsx"/);
});

test("indirect React hook calls are normalised without changing the callee", () => {
  const { "a.jsx": a } = tidy({ "a.jsx": 'import * as React from "react";\nexport const f = () => (0, React.useState)(1);\n' });
  assert.match(a, /React\.useState\(1\)/);
  assert.doesNotMatch(a, /\(0, React\.useState\)/);
});

test("strict mode: output still parses as a module", async () => {
  const { parse } = await import("@babel/parser");
  const { "a.jsx": a } = tidy({ "a.jsx": 'import { x } from "pkg";\nexport function arguments2(){ return x; }\n' });
  assert.doesNotThrow(() => parse(a, { sourceType: "module", plugins: ["jsx"] }));
});
