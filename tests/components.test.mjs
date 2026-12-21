import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { transformSync } from "esbuild";
import { componentise, componentsDir, deriveElements } from "../scripts/components.mjs";

const require = createRequire(import.meta.url);
const { renderToStaticMarkup } = require("react-dom/server");

const table = [
  { tag: "button", className: "link text-xs", name: "LinkButton", file: "buttons/TextButtons" },
  { tag: "div", className: "space-y-2", name: "Stack2", file: "layout/Stack" },
  { tag: "input", className: "range", name: "RangeInput", file: "forms/Inputs" },
];
const definitions = table
  .map((c) => `function ${c.name}(props) { return <${c.tag} className=${JSON.stringify(c.className)} {...props} />; }`)
  .join("\n");
const render = (code) => {
  const { code: js } = transformSync(code, { loader: "jsx", format: "cjs", jsx: "automatic" });
  const module = { exports: {} };
  new Function("require", "module", "exports", js)(require, module, module.exports);
  return renderToStaticMarkup(module.exports.view);
};
const same = (source) => {
  const used = new Set();
  const { code, stats } = componentise(source, "Page.jsx", table, used);
  const body = code.replace(/^import .*$/gm, "");
  assert.equal(render(definitions + "\n" + body), render(source));
  return { code, stats, used };
};

test("a matching element becomes the component, other props and children stay", () => {
  const { code, stats, used } = same(
    `export const view = <div className="space-y-2"><button className="link text-xs" id="go" onClick={() => {}} disabled>Go</button></div>;`,
  );
  assert.equal(stats.elements, 2);
  assert.match(code, /<LinkButton id="go"/);
  assert.match(code, /<Stack2>/);
  assert.deepEqual([...used].sort(), ["LinkButton", "Stack2"]);
  assert.match(code, /import \{ LinkButton \} from "\.\/components\/buttons\/TextButtons\.jsx"/);
});

test("the import path is relative to the file", () => {
  const { code } = componentise(`export const view = <div className="space-y-2" />;`, "Parts/Deep/View.jsx", table, new Set());
  assert.match(code, /from "\.\.\/\.\.\/components\/layout\/Stack\.jsx"/);
});

test("a spread after className still overrides it the same way", () => {
  same(`const extra = { className: "later", id: "x" }; export const view = <div className="space-y-2" {...extra} />;`);
});

test("a spread before className leaves the element alone", () => {
  const source = `const extra = { className: "early" }; export const view = <div {...extra} className="space-y-2" />;`;
  const { code, stats } = same(source);
  assert.equal(stats.elements, 0);
  assert.equal(stats.skipped, 1);
  assert.ok(!code.includes("Stack2"));
});

test("a different class string or a computed class is not touched", () => {
  const { stats } = same(`const c = "space-y-2"; export const view = <div><div className="space-y-3" /><div className={c} /></div>;`);
  assert.equal(stats.elements, 0);
});

test("a name already bound in the file is not reused", () => {
  const source = `const Stack2 = () => null; export const view = <div className="space-y-2">{<Stack2 />}</div>;`;
  const { stats } = componentise(source, "Page.jsx", table, new Set());
  assert.equal(stats.elements, 0);
  assert.equal(stats.skipped, 1);
});

test("key, children and self-closing elements are kept", () => {
  same(`export const view = <ul>{[1, 2].map((n) => <div className="space-y-2" key={n}>{n}</div>)}<input className="range" type="range" defaultValue="3" /></ul>;`);
});

test("componentsDir writes only the components that are used", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "components-"));
  fs.mkdirSync(path.join(dir, "Parts"));
  fs.writeFileSync(path.join(dir, "Parts/View.jsx"), `export const View = () => <div className="space-y-2" />;\n`);
  const tablePath = path.join(dir, "table.json");
  fs.writeFileSync(tablePath, JSON.stringify(table));
  const total = componentsDir(dir, tablePath);
  assert.equal(total.components, 1);
  assert.ok(fs.existsSync(path.join(dir, "components/layout/Stack.jsx")));
  assert.ok(!fs.existsSync(path.join(dir, "components/buttons")));
  assert.match(fs.readFileSync(path.join(dir, "components/layout/Stack.jsx"), "utf8"), /export function Stack2\(props\)/);
  fs.rmSync(dir, { recursive: true });
});

test("an element with a literal data-element-id and className gets a component named from the id", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "derive-"));
  fs.writeFileSync(
    path.join(dir, "Page.jsx"),
    `export const view = <div><button data-element-id="stop-chat-button" className="a b" onClick={() => {}}>Stop</button><button data-element-id="stop-chat-button" className="a b">Again</button></div>;\n`,
  );
  const derived = deriveElements(dir, []);
  assert.deepEqual(derived.map((c) => [c.tag, c.name, c.file, c.attrs]), [
    ["button", "StopChatButton", "buttons/StopChatButton", { "data-element-id": "stop-chat-button" }],
  ]);
  const source = fs.readFileSync(path.join(dir, "Page.jsx"), "utf8");
  const used = new Set();
  const { code, stats } = componentise(source, "Page.jsx", derived, used);
  assert.equal(stats.elements, 2);
  assert.match(code, /<StopChatButton onClick=/);
  assert.doesNotMatch(code, /data-element-id/);
  const definitions = `function StopChatButton(props) { return <button data-element-id="stop-chat-button" className="a b" {...props} />; }`;
  assert.equal(render(definitions + "\n" + code.replace(/^import .*$/gm, "")), render(source));
});

test("an element with the same className but another data-element-id is left alone", () => {
  const table2 = [{ tag: "button", className: "a b", attrs: { "data-element-id": "x" }, name: "X", file: "buttons/X" }];
  const { stats } = componentise(`export const v = <button data-element-id="y" className="a b" />;`, "P.jsx", table2, new Set());
  assert.equal(stats.elements, 0);
});
