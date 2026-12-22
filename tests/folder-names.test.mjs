// The rebuild must work from any folder name. A folder such as `my app%203` is written differently in a file URL,
// and passes that compared the two forms by hand skipped their work without an error.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";

const root = path.resolve(import.meta.dirname, "..");
const passes = [...fs.readFileSync(path.join(root, "scripts/regenerate.mjs"), "utf8").matchAll(/^step\("([\w-]+)", "source\/modules"/gm)].map((m) => m[1]);

test("every pass that runs on source/modules compares file URLs safely", () => {
  assert.ok(passes.includes("extract-big") && passes.includes("blocks"));
  for (const name of ["scripts", "tests"].flatMap((d) => fs.readdirSync(path.join(root, d)).filter((x) => x.endsWith(".mjs") && x !== "folder-names.test.mjs").map((x) => `${d}/${x}`))) {
    const code = fs.readFileSync(path.join(root, name), "utf8");
    assert.doesNotMatch(code, /import\.meta\.url\)\.pathname|`file:\/\/\$\{|import\(path\./, name);
  }
});

test("the splitting passes run from a folder with a space and a percent sign", () => {
  const top = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "folder names%203-")));
  try {
    fs.cpSync(path.join(root, "scripts"), path.join(top, "scripts"), { recursive: true });
    fs.symlinkSync(path.join(root, "node_modules"), path.join(top, "node_modules"), "dir");
    fs.mkdirSync(path.join(top, "modules"));
    fs.writeFileSync(path.join(top, "modules/One.jsx"), "export const one = 1;\n");
    for (const name of ["extract-big", "extract", "objectify", "render-components"]) {
      const out = execFileSync(process.execPath, [`scripts/${name}.mjs`, "modules", "1000"], { cwd: top, encoding: "utf8" });
      assert.match(out, new RegExp(`${name}: \\{`), name);
    }
  } finally {
    fs.rmSync(top, { recursive: true, force: true });
  }
});
