// Guards of scripts/regenerate.mjs: a rejected or interrupted run must never leave verified.sha256.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn, spawnSync } from "node:child_process";

const project = process.cwd();
const input = process.env.TPM_ORIGINAL || path.resolve(project, "../src");
const have = fs.existsSync(path.join(input, "_next"));
const run = (output, args = []) =>
  spawnSync(process.execPath, ["scripts/regenerate.mjs", "--input", input, "--output", output, ...args], {
    cwd: project, encoding: "utf8", timeout: 60000,
  });

test("missing arguments are refused", () => {
  const r = spawnSync(process.execPath, ["scripts/regenerate.mjs"], { cwd: project, encoding: "utf8" });
  assert.notEqual(r.status, 0);
});

test("output inside the project is refused and nothing is created", { skip: !have }, () => {
  const out = path.join(project, "should-not-exist");
  const r = run(out);
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /Refusing to write inside project\/input/);
  assert.equal(fs.existsSync(out), false);
});

test("output inside the input export is refused", { skip: !have }, () => {
  const out = path.join(fs.realpathSync(input), "should-not-exist");
  const r = run(out);
  assert.notEqual(r.status, 0);
  assert.equal(fs.existsSync(out), false);
});

test("an existing directory is refused and left untouched", { skip: !have }, () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "tpm-guard-"));
  const out = path.join(tmp, "existing");
  fs.mkdirSync(out);
  fs.writeFileSync(path.join(out, "mine.txt"), "keep");
  const r = run(out);
  assert.notEqual(r.status, 0);
  assert.deepEqual(fs.readdirSync(out), ["mine.txt"]);
  assert.equal(fs.existsSync(path.join(out, "verified.sha256")), false);
  fs.rmSync(tmp, { recursive: true, force: true });
});

test("a run interrupted early leaves no success marker", { skip: !have || process.env.TPM_SKIP_SLOW }, async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "tpm-guard-"));
  const out = path.join(tmp, "interrupted");
  const child = spawn(process.execPath, ["scripts/regenerate.mjs", "--input", input, "--output", out], {
    cwd: project, stdio: "ignore", detached: true,
  });
  await new Promise((r) => setTimeout(r, 4000));
  try { process.kill(-child.pid, "SIGKILL"); } catch {}
  await new Promise((r) => setTimeout(r, 500));
  assert.equal(fs.existsSync(path.join(out, "verified.sha256")), false);
  fs.rmSync(tmp, { recursive: true, force: true });
});

test("a symlinked parent that points into the project is refused", { skip: !have }, () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "tpm-guard-"));
  const link = path.join(tmp, "alias");
  fs.symlinkSync(project, link, "dir");
  const r = run(path.join(link, "new-out"));
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /Refusing to write inside project\/input/);
  assert.equal(fs.existsSync(path.join(project, "new-out")), false);
});

test("a symlinked parent that points into the input export is refused", { skip: !have }, () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "tpm-guard-"));
  const link = path.join(tmp, "alias");
  fs.symlinkSync(fs.realpathSync(input), link, "dir");
  const r = run(path.join(link, "new-out"));
  assert.notEqual(r.status, 0);
  assert.equal(fs.existsSync(path.join(fs.realpathSync(input), "new-out")), false);
});
