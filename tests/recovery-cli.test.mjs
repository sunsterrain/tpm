import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

// The script path, not just its input, must require URL escaping.
test("native passes execute and strict orphan checks fail in escaped paths", (t) => {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "recovery #100% "));
  t.after(() => fs.rmSync(cwd, { recursive: true, force: true }));
  fs.cpSync("scripts", path.join(cwd, "scripts"), { recursive: true });
  fs.symlinkSync(
    path.resolve("node_modules"),
    path.join(cwd, "node_modules"),
    "junction",
  );
  fs.mkdirSync(path.join(cwd, "pages"));
  fs.mkdirSync(path.join(cwd, "modules"));
  fs.writeFileSync(
    path.join(cwd, "pages/index.jsx"),
    "export default function Page() { return null; }",
  );
  fs.writeFileSync(
    path.join(cwd, "modules/Stale.jsx"),
    "export const stale = true;",
  );
  const run = (name, ...args) =>
    spawnSync(process.execPath, [`scripts/${name}.mjs`, ...args], {
      cwd,
      encoding: "utf8",
    });
  for (const name of ["unbag", "native-imports", "named-exports"]) {
    const result = run(name, "modules");
    assert.equal(result.status, 0, result.stderr);
    assert.ok(result.stdout.startsWith(`${name}: {`), `${name} did not run`);
  }
  const result = run("orphans", ".", "--strict");
  assert.equal(result.status, 1, result.stderr);
  assert.match(result.stdout, /orphan modules[\\/]Stale\.jsx/);
});
