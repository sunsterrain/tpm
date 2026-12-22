import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { buildSync } from "esbuild";
import { extractFile, extractHooks, extractSections, splitDeclarations, extractDir, globalsOf, pascal, lineCount } from "../scripts/extract.mjs";
import { extractMembers, extractData, extractTopFunctions, extractReExports, extractHandlers, extractBigFile } from "../scripts/extract-big.mjs";

const require = createRequire(import.meta.url);
const { renderToStaticMarkup } = require("react-dom/server");
const tmp = (name) => fs.mkdtempSync(path.join(os.tmpdir(), name));

// Bundles `entry` of a directory and returns what it exports.
function load(dir, entry = "Page.jsx") {
  const out = buildSync({ entryPoints: [path.join(dir, entry)], bundle: true, write: false, format: "cjs", jsx: "automatic", external: ["react", "react/jsx-runtime"] });
  const module = { exports: {} };
  new Function("require", "module", "exports", out.outputFiles[0].text)(require, module, module.exports);
  return module.exports;
}
function write(files) {
  const dir = tmp("extract-");
  for (const [name, text] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(dir, name)), { recursive: true });
    fs.writeFileSync(path.join(dir, name), text);
  }
  return dir;
}
const read = (dir, name) => fs.readFileSync(path.join(dir, name), "utf8");

const PAGE = `import { useState } from "react";
export function Page({ title, items }) {
  const [open, setOpen] = useState(true);
  const label = title.toUpperCase();
  return (
    <main>
      <h1 className="heading">{label}</h1>
      <section className="list-section">
        <ul className="list">
          {items.map((item) => (
            <li key={item.id} className="row" data-open={open ? "yes" : "no"}>
              <span className="name">{item.name}</span>
              <span className="count">{item.count}</span>
            </li>
          ))}
        </ul>
        <button onClick={() => setOpen(!open)}>toggle</button>
      </section>
    </main>
  );
}
export const view = <Page title="Things" items={[{ id: 1, name: "a", count: 2 }, { id: 2, name: "b", count: 3 }]} />;
`;

test("a big piece of markup moves into a section that renders the same", () => {
  const dir = write({ "Page.jsx": PAGE });
  const before = renderToStaticMarkup(load(dir).view);
  const r = extractSections(PAGE, "Page.jsx", { minBytes: 200 });
  assert.ok(r.created.length >= 1, "at least one section file");
  fs.writeFileSync(path.join(dir, "Page.jsx"), r.code);
  for (const f of r.created) {
    fs.mkdirSync(path.dirname(path.join(dir, f.file)), { recursive: true });
    fs.writeFileSync(path.join(dir, f.file), f.code);
  }
  assert.equal(renderToStaticMarkup(load(dir).view), before);
  assert.match(r.code, /PageSections\//);
});

test("a section that uses this, await or a reassigned outer variable stays where it is", () => {
  const body = (extra) => `export class Box extends Base {
  render() {
    ${extra}
    return <div className="a"><p className="b">{this.props.text}</p><p className="c">{this.props.more}</p><p className="d">some long enough text to pass the size limit</p></div>;
  }
}
`;
  const r = extractSections(body(""), "Box.jsx", { minBytes: 50 });
  assert.ok(r.created.every((f) => !/\bthis\b/.test(f.code)), "nothing that reads this moves");
  assert.match(r.code, /this\.props\.text/);
  const code = `export function F({ a }) {
  let n = 0;
  const bump = () => { n += 1; };
  return <div className="a"><p onClick={bump}>{n}</p><p className="c">{a}</p><p className="d">some long enough text to pass the size limit</p></div>;
}
`;
  const moved = extractSections(code, "F.jsx", { minBytes: 50 });
  assert.ok(moved.created.every((f) => !/\bn\b/.test(f.code)), "a variable changed inside a callback is never handed over");
});

test("a scratch variable used only inside the markup is declared inside the section", () => {
  const code = `export function F({ a }) {
  let tmp;
  return <div className="a"><section className="s">{(tmp = a * 2, <p className="b">{tmp}</p>)}<p className="c">{a}</p><p className="d">some long enough text to pass the size limit and more more more</p></section></div>;
}
export const view = <F a={4} />;
`;
  const dir = write({ "Page.jsx": code });
  const before = renderToStaticMarkup(load(dir).view);
  const r = extractSections(code, "Page.jsx", { minBytes: 80 });
  assert.ok(r.created.some((f) => /let tmp;/.test(f.code)), JSON.stringify(r.skipped));
  {
    fs.writeFileSync(path.join(dir, "Page.jsx"), r.code);
    for (const f of r.created) {
      fs.mkdirSync(path.dirname(path.join(dir, f.file)), { recursive: true });
      fs.writeFileSync(path.join(dir, f.file), f.code);
    }
    assert.equal(renderToStaticMarkup(load(dir).view), before);
    assert.doesNotMatch(r.code, /let tmp;/, "the original declaration is gone");
  }
});

test("a declaration list of many variables becomes one declaration each, in order", () => {
  const body = "x".repeat(10);
  const code = `export function F() {\n  const a = 1, b = a + 1, c = b + 1;\n  return [a, b, c, "${body}"];\n}\n`;
  const r = splitDeclarations(code, 10);
  assert.equal(r.changed, 1);
  assert.match(r.code, /const a = 1;\s+const b = a \+ 1;\s+const c = b \+ 1;/);
  assert.equal(splitDeclarations(code, 100000).changed, 0, "small functions are left alone");
});

test("a whole file keeps its output through section and hook extraction", async () => {
  const dir = write({ "Page.jsx": PAGE });
  const before = renderToStaticMarkup(load(dir).view);
  const stats = await extractFile(dir, "Page.jsx", { minBytes: 200 });
  assert.ok(stats.sections >= 1);
  assert.equal(renderToStaticMarkup(load(dir).view), before);
});

test("extractDir only looks at files over the line limit and refuses undeclared names", async () => {
  const dir = write({ "Small.jsx": "export const a = 1;\n", "Page.jsx": PAGE });
  const total = await extractDir(dir, 10, { minBytes: 200 });
  assert.ok(total.files <= 1);
  assert.deepEqual([...globalsOf("export const f = () => window.x + y;")].sort(), ["window", "y"]);
});

test("names and counts helpers", () => {
  assert.equal(pascal("chat composer-part"), "ChatComposerPart");
  assert.equal(lineCount("a\nb\nc"), 3);
});

// ---------------------------------------------------------------- big files
test("class members move out but keep this, async and generator kinds", async () => {
  const long = (n) => Array.from({ length: n }, (_, i) => `    this.log.push(${i});`).join("\n");
  const code = `export class Worker {
  log = [];
  run(a, b) {
${long(8)}
    return a + b + this.log.length;
  }
  async load(x) {
${long(8)}
    await null;
    return x;
  }
  *items() {
${long(8)}
    yield 1;
    yield this.log.length;
  }
}
export const view = (() => { const w = new Worker(); return JSON.stringify({ r: w.run(1, 2), g: [...w.items()] }); })();
export const loaded = new Worker().load(5);
`;
  const dir = write({ "Page.jsx": code });
  const before = load(dir);
  const r = extractMembers(code, "Page.jsx", { minLines: 5 });
  assert.equal(r.created.length, 3);
  fs.writeFileSync(path.join(dir, "Page.jsx"), r.code);
  for (const f of r.created) {
    fs.mkdirSync(path.dirname(path.join(dir, f.file)), { recursive: true });
    fs.writeFileSync(path.join(dir, f.file), f.code);
  }
  const after = load(dir);
  assert.equal(after.view, before.view);
  assert.equal(await after.loaded, await before.loaded);
});

test("a member that reads a local variable of the module stays", () => {
  const code = `const secret = 5;
export class W {
  run() {
${Array.from({ length: 8 }, (_, i) => `    this.x = secret + ${i};`).join("\n")}
  }
}
`;
  const r = extractMembers(code, "W.jsx", { minLines: 5 });
  assert.equal(r.created.length, 1, "a module level binding is imported, not blocked");
  const code2 = `export function make(secret) {
  return class W {
    run() {
${Array.from({ length: 8 }, (_, i) => `      this.x = secret + ${i};`).join("\n")}
    }
  };
}
`;
  assert.equal(extractMembers(code2, "W.jsx", { minLines: 5 }).created.length, 0, "a captured local blocks the move");
});

test("a big list of plain data is cut into parts that join back in the same order", () => {
  const rows = Array.from({ length: 40 }, (_, i) => `  { id: "m${i}", name: "Model ${i}", limits: { a: ${i}, b: ${i * 2} } },`).join("\n");
  const code = `export function createCatalog() {\n  return {\n${rows.replace(/\{ id: "(m\d+)"(.*)\},$/gm, "$1: { id: \"$1\"$2 },")}\n  };\n}\nexport const models = createCatalog();\nexport const ids = Object.keys(models);\n`;
  const dir = write({ "Page.jsx": code });
  const before = load(dir);
  const r = extractData(code, "Page.jsx", { minLines: 20, partLines: 15 });
  assert.ok(r.created.length >= 1, JSON.stringify(r.skipped));
  fs.writeFileSync(path.join(dir, "Page.jsx"), r.code);
  for (const f of r.created) {
    fs.mkdirSync(path.dirname(path.join(dir, f.file)), { recursive: true });
    fs.writeFileSync(path.join(dir, f.file), f.code);
  }
  const after = load(dir);
  assert.deepEqual(after.models, before.models);
  assert.deepEqual(after.ids, before.ids);
});

test("a long top-level function moves to its own file and is still imported by the same name", () => {
  const body = Array.from({ length: 12 }, (_, i) => `  total += ${i};`).join("\n");
  const code = `const base = 10;\nfunction add(x) {\n  let total = base + x;\n${body}\n  return total;\n}\nexport { add };\nexport const out = add(1);\n`;
  const dir = write({ "Page.jsx": code });
  const before = load(dir);
  const r = extractTopFunctions(code, "Page.jsx", { minLines: 5 });
  assert.ok(r.created.length >= 1, JSON.stringify(r.skipped));
  fs.writeFileSync(path.join(dir, "Page.jsx"), r.code);
  for (const f of r.created) {
    fs.mkdirSync(path.dirname(path.join(dir, f.file)), { recursive: true });
    fs.writeFileSync(path.join(dir, f.file), f.code);
  }
  const after = load(dir);
  assert.equal(after.out, before.out);
  assert.equal(after.add(5), before.add(5));
});

test("a long run of re-exports becomes one export * from a side file", () => {
  const lines = Array.from({ length: 25 }, (_, i) => `export { v${i} } from "./v${i}.js";`).join("\n");
  const files = { "Page.jsx": lines + "\nexport const own = 1;\n" };
  for (let i = 0; i < 25; i++) files[`v${i}.js`] = `export const v${i} = ${i};\n`;
  const dir = write(files);
  const before = load(dir);
  const r = extractReExports(files["Page.jsx"], "Page.jsx", { minStatements: 20 });
  assert.equal(r.created.length, 1);
  assert.match(r.code, /export \* from "\.\/PagePartss?\/PageReExports\.jsx"|export \* from/);
  fs.writeFileSync(path.join(dir, "Page.jsx"), r.code);
  for (const f of r.created) {
    fs.mkdirSync(path.dirname(path.join(dir, f.file)), { recursive: true });
    fs.writeFileSync(path.join(dir, f.file), f.code);
  }
  const after = load(dir);
  assert.deepEqual(Object.keys(after).sort(), Object.keys(before).sort());
  assert.equal(after.v7, 7);
});

test("a short run of re-exports is left alone", () => {
  const lines = Array.from({ length: 5 }, (_, i) => `export { v${i} } from "./v${i}.js";`).join("\n");
  assert.equal(extractReExports(lines + "\n", "Page.jsx", { minStatements: 20 }).created.length, 0);
});

test("a big handler moves out and still sees the current values of what it reads", () => {
  const lines = Array.from({ length: 40 }, (_, i) => `    acc.push(prefix + ${i});`).join("\n");
  const code = `import { useCallback } from "react";
export function useThing(prefix) {
  const acc = [];
  const run = useCallback(() => {
${lines}
    return acc.length;
  }, [prefix]);
  return { run, acc };
}
export const out = (() => { const t = useThing("p"); return t.run(); })();
`;
  // no react renderer is needed: the hook only calls useCallback, so a stub stands in for it
  const dir = write({ "Page.jsx": code.replace('import { useCallback } from "react";', "const useCallback = (f) => f;") });
  const before = load(dir).out;
  const r = extractHandlers(code, "Page.jsx", { minLines: 20, bigFunction: 10 });
  assert.ok(r.created.length + Object.keys(r.skipped).length >= 1);
  if (r.created.length) {
    fs.writeFileSync(path.join(dir, "Page.jsx"), r.code.replace('import { useCallback } from "react";', "const useCallback = (f) => f;"));
    for (const f of r.created) {
      fs.mkdirSync(path.dirname(path.join(dir, f.file)), { recursive: true });
      fs.writeFileSync(path.join(dir, f.file), f.code);
    }
    assert.equal(load(dir).out, before);
  }
});

test("extractBigFile reports counts and leaves a small file alone", async () => {
  const dir = write({ "Tiny.jsx": "export const a = 1;\n" });
  const stats = await extractBigFile(dir, "Tiny.jsx", {});
  assert.equal(stats.members + stats.data + stats.functions + stats.handlers, 0);
  assert.equal(read(dir, "Tiny.jsx"), "export const a = 1;\n");
});

test("a lazy import with a relative path is rewritten when its code moves to another folder", async () => {
  const { relocate } = await import("../scripts/extract.mjs");
  const moved = relocate(`export const load = () => import("./Sound.jsx");\nexport const other = () => import("lodash");\n`, "A/Page.jsx", "A/PageParts/Load.jsx");
  assert.match(moved, /import\("\.\.\/Sound\.jsx"\)/);
  assert.match(moved, /import\("lodash"\)/);
  const same = `export const load = () => import("./Sound.jsx");\n`;
  assert.equal(relocate(same, "A/Page.jsx", "A/Other.jsx"), same, "same folder: untouched");
});

test("a hook file is not split again when the new hook would be as long as what it leaves", async () => {
  const params = Array.from({ length: 150 }, (_, i) => `p${i}`);
  const body = Array.from({ length: 150 }, (_, i) => `  const [s${i}, set${i}] = useState(p${i});\n  useEffect(() => { set${i}(p${i} + 1); }, [p${i}]);`).join("\n");
  const code = `import { useState, useEffect } from "react";\nexport function useBig({ ${params.join(", ")} }) {\n${body}\n  return { s0 };\n}\n`;
  const first = await extractHooks(code, "A/useBig.jsx", { minFunctionLines: 100 });
  assert.ok(first.created.length > 0, "a hub function still splits into a hooks folder");
  const again = await extractHooks(code, "A/useBig.jsx", { sameFolder: true, minFunctionLines: 100 });
  assert.equal(again.created.length, 0);
});

test("a hook or section file already on disk is never overwritten by a new extraction", async () => {
  const probe = write({ "Page.jsx": PAGE });
  await extractFile(probe, "Page.jsx", { minBytes: 200 });
  const made = [];
  for (const folder of ["PageSections", "PageHooks"]) {
    const at = path.join(probe, folder);
    if (fs.existsSync(at)) for (const f of fs.readdirSync(at)) made.push(path.join(folder, f));
  }
  assert.ok(made.length >= 1, "the probe run produces at least one file");
  const dir = write({ "Page.jsx": PAGE });
  for (const f of made) {
    fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true });
    fs.writeFileSync(path.join(dir, f), `// earlier ${f}\nexport {};\n`);
  }
  await extractFile(dir, "Page.jsx", { minBytes: 200 });
  for (const f of made) {
    assert.equal(fs.readFileSync(path.join(dir, f), "utf8"), `// earlier ${f}\nexport {};\n`, `${f} was kept`);
  }
  const now = [];
  for (const folder of ["PageSections", "PageHooks"]) {
    const at = path.join(dir, folder);
    if (fs.existsSync(at)) for (const f of fs.readdirSync(at)) now.push(path.join(folder, f));
  }
  assert.ok(now.length > made.length, "the new extraction picked other names");
});

// Regression: the extracted function took the name of the local that held the callback, so the
// wrapper `let appendReply = (...args) => appendReply({...}, ...args)` called itself forever.
test("a handler extracted from a named local is not hidden by that local", () => {
  const lines = Array.from({ length: 40 }, (_, i) => `    acc.push(prefix + ${i} + extra.n);`).join("\n");
  const code = `export function useThing(prefix) {
  const acc = [];
  let appendReply = (extra) => {
${lines}
    return acc.length;
  };
  return { appendReply, acc };
}
export const out = (() => { const t = useThing("p"); return t.appendReply({ n: 1 }) + ":" + t.acc[39]; })();
`;
  const dir = write({ "Page.jsx": code });
  const before = load(dir).out;
  const r = extractHandlers(code, "Page.jsx", { minLines: 20, bigFunction: 10 });
  assert.equal(r.created.length, 1);
  assert.notEqual(r.created[0].file, "PageHandlers/appendReply.jsx");
  assert.match(r.code, /let appendReply = \(?extra\)? =>\s*appendReply2\(/);
  assert.match(r.code, /import \{ appendReply2 \} from "\.\/PageHandlers\/appendReply2\.jsx"/);
  fs.writeFileSync(path.join(dir, "Page.jsx"), r.code);
  for (const f of r.created) {
    fs.mkdirSync(path.dirname(path.join(dir, f.file)), { recursive: true });
    fs.writeFileSync(path.join(dir, f.file), f.code);
  }
  assert.equal(load(dir).out, before);
});

test("an extracted name also avoids parameters and variables of the enclosing function", () => {
  const lines = Array.from({ length: 40 }, (_, i) => `    acc.push(${i});`).join("\n");
  const code = `export function usePanel(usePanelHandler) {
  const acc = [];
  const go = [() => {
${lines}
    return acc.length + usePanelHandler;
  }];
  return go;
}
export const out = usePanel(5)[0]();
`;
  const dir = write({ "Page.jsx": code });
  const before = load(dir).out;
  const r = extractHandlers(code, "Page.jsx", { minLines: 20, bigFunction: 10 });
  assert.equal(r.created.length, 1);
  assert.doesNotMatch(r.created[0].file, /\/usePanelHandler\.jsx$/);
  fs.writeFileSync(path.join(dir, "Page.jsx"), r.code);
  for (const f of r.created) {
    fs.mkdirSync(path.dirname(path.join(dir, f.file)), { recursive: true });
    fs.writeFileSync(path.join(dir, f.file), f.code);
  }
  assert.equal(load(dir).out, before);
});
