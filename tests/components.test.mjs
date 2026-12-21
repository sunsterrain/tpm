import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { buildSync } from "esbuild";
import { componentsDir, cover, loadSpec, featureOf } from "../scripts/components.mjs";

const require = createRequire(import.meta.url);
const { renderToStaticMarkup } = require("react-dom/server");
const spec = loadSpec();
const prim = (name) => spec.primitives.find((p) => p.name === name);

// The class SET of every element is what must survive; the order of tokens may change.
const normalise = (html) =>
  html.replace(/<([a-z0-9]+)((?:\s+[^\s=>]+(?:="[^"]*")?)*)\s*>/g, (_, tag, attrs) => {
    const list = (attrs.match(/[^\s=]+(?:="[^"]*")?/g) || []).map((a) => a.replace(/^class="([^"]*)"/, (_, c) => `class="${c.split(/\s+/).sort().join(" ")}"`));
    return `<${tag}${list.sort().map((a) => " " + a).join("")}>`;
  });
const tmp = (name) => fs.mkdtempSync(path.join(os.tmpdir(), name));

// Writes the sources, runs the pass, bundles the result and returns { before, after } markup of `view`.
function run(files, table = []) {
  const dir = tmp("components-");
  const render = (root) => {
    const out = buildSync({ entryPoints: [path.join(root, "Page.jsx")], bundle: true, write: false, format: "cjs", jsx: "automatic", external: ["react", "react/jsx-runtime"] });
    const module = { exports: {} };
    new Function("require", "module", "exports", out.outputFiles[0].text)(require, module, module.exports);
    return normalise(renderToStaticMarkup(module.exports.view));
  };
  for (const [name, text] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(dir, name)), { recursive: true });
    fs.writeFileSync(path.join(dir, name), text);
  }
  const before = render(dir);
  const tablePath = path.join(dir, "table.json");
  fs.writeFileSync(tablePath, JSON.stringify(table));
  const total = componentsDir(dir, tablePath);
  const after = render(dir);
  const read = (name) => fs.readFileSync(path.join(dir, name), "utf8");
  return { dir, before, after, total, read, exists: (n) => fs.existsSync(path.join(dir, n)) };
}

test("buttons that differ only in colour, shape and state become one Button", () => {
  const primary = "inline-flex items-center px-4 py-2 border border-transparent text-base font-semibold rounded-full shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2";
  const danger = primary.replaceAll("blue", "red");
  const r = run({
    "Page.jsx": `export const view = <div><button data-element-id="a" className="${primary}" onClick={() => {}}>Go</button><button data-element-id="b" className="${danger}" disabled>Stop</button></div>;\n`,
  });
  assert.equal(r.after, r.before);
  const page = r.read("Page.jsx");
  assert.match(page, /<Button/);
  assert.match(page, /variant="primary"/);
  assert.match(page, /variant="danger"/);
  assert.match(page, /data-element-id="a"/);
  assert.equal(r.total.components, 0, "used once each, so no wrapper component is written");
  assert.deepEqual(fs.readdirSync(path.join(r.dir, "components/ui")).sort(), ["Button.jsx", "cx.js"]);
});

test("a class that is not fully covered keeps the rest in className", () => {
  const r = run({ "Page.jsx": `export const view = <button className="bg-white hover:bg-gray-50 ring-1 ring-gray-300 ring-inset shadow-sm text-gray-900 rounded-md px-4 py-2 z-50 backdrop-blur">x</button>;\n` });
  assert.equal(r.after, r.before);
  assert.match(r.read("Page.jsx"), /className="z-50 backdrop-blur"/);
});

test("cover() uses each token once and leaves the unknown ones", () => {
  const c = cover(prim("Button"), "rounded-md font-medium px-4 py-2 text-sm hover:underline text-blue-500 weird-x");
  assert.deepEqual(Object.fromEntries(c.props), { variant: "link", scale: "sm", padding: "md", rounded: "md", weight: "medium" });
  assert.equal(c.rest, "weird-x");
  assert.equal(cover(prim("Button"), "weird-x weird-y"), null);
  assert.equal(cover(prim("Button"), "rounded-md rounded-md"), null, "duplicate tokens are not touched");
});

test("a full-cover primitive refuses a class it cannot carry whole", () => {
  assert.ok(cover({ ...prim("Stack"), full: true }, "flex flex-col gap-2"));
  assert.equal(cover({ ...prim("Stack"), full: true }, "flex flex-col gap-2 bg-red-500"), null);
});

test("the same element used twice with a data-element-id becomes one feature component", () => {
  const cls = "absolute -end-2 -top-2 z-20 rounded-full bg-white p-1";
  const r = run({
    "Page.jsx": `import { A } from "./A.jsx"; export const view = <div><A /><section><span data-element-id="chat-remove-chip" className="${cls}" title="one">x</span></section></div>;\n`,
    "A.jsx": `export const A = () => <span data-element-id="chat-remove-chip" className="${cls}" title="two">y</span>;\n`,
  });
  assert.equal(r.after, r.before);
  assert.equal(r.total.components, 1);
  assert.ok(r.exists("components/Chat/ChatRemoveChip.jsx"));
  assert.match(r.read("A.jsx"), /<ChatRemoveChip title="two">/);
  assert.doesNotMatch(r.read("A.jsx"), /data-element-id/);
});

test("a hand-named table shape used twice keeps its name, used once it is inlined", () => {
  const table = [{ tag: "dl", className: "xx yy", name: "TermList", file: "x/y" }, { tag: "dt", className: "only-once", name: "OnlyOnce", file: "x/y" }];
  const r = run(
    { "Page.jsx": `export const view = <div><dl className="xx yy"/><dl className="xx yy"/><dt className="only-once"/></div>;\n` },
    table,
  );
  assert.equal(r.after, r.before);
  assert.ok(r.exists("components/common/TermList.jsx"));
  assert.ok(!r.exists("components/common/OnlyOnce.jsx"));
  assert.match(r.read("Page.jsx"), /<dt className="only-once"/);
});

test("spreads, computed classes and name clashes leave the element alone", () => {
  const r = run({
    "Page.jsx": `const extra = { className: "later" }; const Button = () => null; const c = "rounded-md font-medium";
export const view = <div><a {...extra} className="hover:underline text-blue-500">a</a><a className={c}>b</a><span className="font-medium text-sm">c</span></div>;\n`,
  });
  assert.equal(r.after, r.before);
  const page = r.read("Page.jsx");
  assert.match(page, /<a \{\.\.\.extra\} className="hover:underline text-blue-500"/);
  assert.match(page, /className=\{c\}/);
});

test("one primitive covers several tags through `as`", () => {
  const r = run({ "Page.jsx": `export const view = <div><p className="text-sm font-medium">a</p><span className="text-sm font-medium">b</span></div>;\n` });
  assert.equal(r.after, r.before);
  assert.match(r.read("Page.jsx"), /<Text as="p"/);
  assert.match(r.read("Page.jsx"), /<Text as="span"/);
});

test("key, children, ref-like props and boolean props pass through", () => {
  const r = run({ "Page.jsx": `export const view = <ul>{[1, 2].map((n) => <li key={n}><button className="bg-blue-600 hover:bg-blue-700 text-white rounded-md" disabled type="button" key={n}>{n}</button></li>)}</ul>;\n` });
  assert.equal(r.after, r.before);
});

test("feature folder is the longest matching prefix on a word boundary", () => {
  const f = { Cloud: "CloudSync", CloudFiles: "CloudFiles" };
  assert.equal(featureOf("CloudFilesOpenButton", f), "CloudFiles");
  assert.equal(featureOf("CloudSyncStatus", f), "CloudSync");
  assert.equal(featureOf("CloudyThing", f), "common");
  assert.equal(featureOf("Other", f), "common");
});

test("the shipped spec has no option token claimed by two options of one axis with the same name", () => {
  for (const p of spec.primitives) for (const a of p.axisList) assert.equal(new Set(a.options.map((o) => o.name)).size, a.options.length);
});
