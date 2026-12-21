import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { splitSource, splitDir } from "../scripts/split.mjs";

const big = (name, n = 60) => `export function ${name}() {\n${"  doWork();\n".repeat(n)}  return "${name}";\n}\n`;

test("an independent declaration moves to its own file and is imported back", () => {
  const code = `import { x } from "./x.jsx";\nfunction Helper() { return x; }\nexport function Page() { return Helper(); }\n${"// filler\n".repeat(40)}`;
  const { code: out, files } = splitSource(code, "Page.jsx", new Set());
  assert.equal(files.length, 1);
  assert.equal(files[0].rel, "PageParts/views/Helper.jsx");
  assert.match(files[0].code, /import \{ x \} from "\.\.\/\.\.\/x\.jsx"/);
  assert.match(files[0].code, /export function Helper/);
  assert.match(out, /import \{ Helper \} from "\.\/PageParts\/views\/Helper\.jsx"/);
  assert.ok(!/function Helper/.test(out));
});

test("declarations that need each other move together, in order", () => {
  const code = `const rows = [1, 2];\nfunction Row() { return rows; }\nexport function Page() { return Row(); }\n${"// filler\n".repeat(40)}`;
  const { files } = splitSource(code, "Page.jsx", new Set());
  assert.equal(files.length, 1);
  assert.match(files[0].code, /const rows = \[1, 2\][\s\S]*function Row/);
});

test("work that runs when the module loads stays where it is", () => {
  const code = `const started = Date.now();\nconst table = makeTable();\nexport function Page() { return started + table; }\n${"// filler\n".repeat(40)}`;
  const { files, code: out } = splitSource(code, "Page.jsx", new Set());
  assert.equal(files.length, 0);
  assert.equal(out, code);
});

test("a name that is reassigned or exported by default does not move", () => {
  const code = `let count = () => 1;\ncount = () => 2;\nfunction Main() { return 1; }\nexport default Main;\n${"// filler\n".repeat(40)}`;
  assert.equal(splitSource(code, "Page.jsx", new Set()).files.length, 0);
});

test("a direct eval keeps the declaration in place", () => {
  const code = `function Peek() { return eval("1"); }\nexport function Page() { return Peek(); }\n${"// filler\n".repeat(40)}`;
  assert.equal(splitSource(code, "Page.jsx", new Set()).files.length, 0);
});

test("an exported declaration moves only when told it is safe, and stays exported", () => {
  const code = `export function Shared() { return 1; }\nexport function Other() { return 2; }\n${"// filler\n".repeat(40)}`;
  assert.equal(splitSource(code, "Page.jsx", new Set()).files.length, 0);
  const { code: out, files } = splitSource(code, "Page.jsx", new Set(), (name) => name === "Shared");
  assert.equal(files.length, 1);
  assert.match(out, /export \{ Shared \} from "\.\/PageParts\/views\/Shared\.jsx"/);
  assert.match(out, /export function Other/);
});

test("a file that is mostly one declaration is left alone", () => {
  const code = big("Everything", 80) + "const tiny = () => 1;\nexport function Page() { return tiny(); }\n";
  assert.equal(splitSource(code.replace("export function Everything", "function Everything"), "Page.jsx", new Set()).files.every((f) => !/Everything/.test(f.rel)), true);
});

test("files are sorted into folders by what they are", () => {
  const code = [
    "function useThing() { return 1; }",
    "function SpinnerIcon() { return <svg />; }",
    "function Panel() { return <div />; }",
    'const labels = ["a", "b"];',
    "function plain() { return 1; }",
    "export function Page() { return [useThing, SpinnerIcon, Panel, labels, plain]; }",
    "// filler\n".repeat(60),
  ].join("\n");
  const rels = splitSource(code, "Page.jsx", new Set()).files.map((f) => f.rel).sort();
  assert.deepEqual(rels, [
    "PageParts/data/labels.jsx",
    "PageParts/helpers/plain.jsx",
    "PageParts/hooks/useThing.jsx",
    "PageParts/icons/SpinnerIcon.jsx",
    "PageParts/views/Panel.jsx",
  ]);
});

test("a module in the same import cycle that calls a name while loading keeps it in place", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "split-"));
  fs.writeFileSync(path.join(dir, "a.jsx"), `import { later } from "./b.jsx";\nexport function early() { return "early"; }\nexport function deferred() { return "deferred"; }\nexport const result = later();\n${"// filler\n".repeat(30)}`);
  fs.writeFileSync(path.join(dir, "b.jsx"), `import { early, deferred } from "./a.jsx";\nexport const boot = early();\nexport function later() { return deferred(); }\n`);
  const r = splitDir(dir, 5);
  const a = fs.readFileSync(path.join(dir, "a.jsx"), "utf8");
  assert.match(a, /export function early/, "used while the cycle loads, must not move");
  assert.ok(!/export function deferred/.test(a), "only used inside a function, may move");
  assert.equal(r.moved, 1);
});

test("running the modules gives the same answer before and after the split", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "split-run-"));
  const files = {
    "main.mjs": `import { Page, answer } from "./page.mjs";\nconsole.log(JSON.stringify([Page(), answer(), answer.name]));\n`,
    "page.mjs": `import { join } from "node:path";\nconst rows = ["a", "b"];\nfunction Row(i) { return rows[i] + join("x", "y"); }\nfunction unused() { return 0; }\nexport function Page() { return [Row(0), Row(1)]; }\nexport function answer() { return Row(1) + unused(); }\n${"// filler\n".repeat(40)}`,
  };
  for (const [name, body] of Object.entries(files)) fs.writeFileSync(path.join(dir, name), body.replaceAll(".mjs", ".mjs"));
  const run = () => execFileSync(process.execPath, [path.join(dir, "main.mjs")], { encoding: "utf8" });
  const before = run();
  // the pass reads .jsx; use that extension for the module under test, then run both versions as .mjs copies
  const page = files["page.mjs"];
  const { code, files: parts } = splitSource(page, "page.mjs", new Set(), () => true);
  assert.ok(parts.length > 0);
  fs.writeFileSync(path.join(dir, "page.mjs"), code);
  for (const p of parts) {
    fs.mkdirSync(path.dirname(path.join(dir, p.rel)), { recursive: true });
    fs.writeFileSync(path.join(dir, p.rel), p.code);
  }
  assert.equal(run(), before);
});
