import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { buildSync } from "esbuild";
import { convertRenderHelpers } from "../scripts/render-components.mjs";

const require = createRequire(import.meta.url);
const { renderToStaticMarkup } = require("react-dom/server");

function render(files, entry = "Hub.jsx") {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "render-components-"));
  for (const [name, text] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(dir, name)), { recursive: true });
    fs.writeFileSync(path.join(dir, name), text);
  }
  const out = buildSync({ entryPoints: [path.join(dir, entry)], bundle: true, write: false, format: "cjs", jsx: "automatic", external: ["react", "react/jsx-runtime"] });
  const module = { exports: {} };
  new Function("require", "module", "exports", out.outputFiles[0].text)(require, module, module.exports);
  const React = require("react");
  return renderToStaticMarkup(React.createElement(module.exports.Hub));
}
const merged = (files, result) => ({ ...files, ...result.changed });

const VIEW = `export function renderRow({ label, count = 2, onPick, ...rest }) {
  return <li data-count={count} data-pick={String(typeof onPick)} {...rest}>{label}</li>;
}
`;
const HUB = `import { renderRow } from "./Views/Row.jsx";
export function Hub() {
  const rest = { title: "t" };
  const on = false;
  return <ul>{renderRow({ label: "a", onPick: () => 1 })}{on ? renderRow({ label: "b", count: 5, ...rest }) : null}{on || renderRow({ label: "c" })}</ul>;
}
`;

test("converts calls in child position and keeps the markup the same", () => {
  const files = { "Hub.jsx": HUB, "Views/Row.jsx": VIEW };
  const before = render(files);
  const result = convertRenderHelpers(files);
  assert.equal(result.stats.converted, 1);
  assert.equal(result.stats.sites, 3);
  assert.match(result.changed["Hub.jsx"], /<Row\b/);
  assert.match(result.changed["Hub.jsx"], /label="a"/);
  assert.match(result.changed["Views/Row.jsx"], /export function Row\(/);
  assert.doesNotMatch(result.changed["Hub.jsx"], /renderRow/);
  assert.equal(render(merged(files, result)), before);
});

test("handles an aliased import and a plain props parameter", () => {
  const files = {
    "Hub.jsx": `import { renderNote as show } from "./Note.jsx";\nexport function Hub() { return <div>{show({ text: "x", n: 3 })}</div>; }\n`,
    "Note.jsx": `export function renderNote(props) { return <b>{props.text}{props.n}</b>; }\n`,
  };
  const before = render(files);
  const result = convertRenderHelpers(files);
  assert.equal(result.stats.converted, 1);
  assert.match(result.changed["Hub.jsx"], /import \{ Note \} from/);
  assert.equal(render(merged(files, result)), before);
});

test("a helper without a parameter becomes a bare element", () => {
  const files = {
    "Hub.jsx": `import { renderFooter } from "./Footer.jsx";\nexport function Hub() { return <div>{renderFooter()}</div>; }\n`,
    "Footer.jsx": `export function renderFooter() { return <footer>end</footer>; }\n`,
  };
  const result = convertRenderHelpers(files);
  assert.match(result.changed["Hub.jsx"], /<Footer \/>/);
  assert.equal(render(merged(files, result)), render(files));
});

const skipCase = (name, files, reason) =>
  test(`skips: ${name}`, () => {
    const result = convertRenderHelpers(files);
    assert.equal(result.stats.converted, 0, JSON.stringify(result.stats));
    assert.deepEqual(result.changed, {});
    if (reason) assert.ok(result.stats.skipped[reason], JSON.stringify(result.stats.skipped));
  });

const ROW = `export function renderRow({ a }) { return <i>{a}</i>; }\n`;
skipCase("a use that is not a JSX child", {
  "Hub.jsx": `import { renderRow } from "./Row.jsx";\nexport function Hub() { const x = renderRow({ a: 1 }); return <p>{x}</p>; }\n`,
  "Row.jsx": ROW,
});
skipCase("the helper passed as a value", {
  "Hub.jsx": `import { renderRow } from "./Row.jsx";\nexport function Hub() { return <p>{[1].map(renderRow)}</p>; }\n`,
  "Row.jsx": ROW,
});
skipCase("a call inside an array literal", {
  "Hub.jsx": `import { renderRow } from "./Row.jsx";\nexport function Hub() { return <p>{[renderRow({ a: 1 })]}</p>; }\n`,
  "Row.jsx": ROW,
});
skipCase("a key prop", {
  "Hub.jsx": `import { renderRow } from "./Row.jsx";\nexport function Hub() { return <p>{renderRow({ a: 1, key: "k" })}</p>; }\n`,
  "Row.jsx": ROW,
});
skipCase("a computed or quoted odd prop name", {
  "Hub.jsx": `import { renderRow } from "./Row.jsx";\nexport function Hub() { return <p>{renderRow({ a: 1, [k]: 2 })}</p>; }\n`,
  "Row.jsx": ROW,
});
for (const [name, files] of Object.entries({
  "a name collision in the calling file": {
    "Hub.jsx": `import { renderRow } from "./Row.jsx";\nconst Row = () => <u>x</u>;\nexport function Hub() { return <p>{renderRow({ a: 1 })}<Row /></p>; }\n`,
    "Row.jsx": ROW,
  },
  "a name collision in a nested scope": {
    "Hub.jsx": `import { renderRow } from "./Row.jsx";\nexport function Hub() { const Row = (p) => <u>{p.n}</u>; return <p>{renderRow({ a: 1 })}<Row n={2} /></p>; }\n`,
    "Row.jsx": ROW,
  },
  "a name collision in the declaring file": {
    "Hub.jsx": `import { renderRow } from "./Row.jsx";\nexport function Hub() { return <p>{renderRow({ a: 1 })}</p>; }\n`,
    "Row.jsx": `const Row = 2;\nexport function renderRow({ a }) { return <i>{a + Row}</i>; }\n`,
  },
})) {
  test(`uses the View suffix: ${name}`, () => {
    const result = convertRenderHelpers(files);
    assert.equal(result.stats.converted, 1, JSON.stringify(result.stats));
    assert.match(result.changed["Row.jsx"], /export function RowView\(/);
    assert.equal(render(merged(files, result)), render(files));
  });
}
skipCase("a namespace re-export", {
  "Hub.jsx": `import { renderRow } from "./Row.jsx";\nexport function Hub() { return <p>{renderRow({ a: 1 })}</p>; }\n`,
  "Index.jsx": `export * as rows from "./Row.jsx";\n`,
  "Row.jsx": ROW,
}, "namespace re-export");
skipCase("a hook inside the helper", {
  "Hub.jsx": `import { renderRow } from "./Row.jsx";\nexport function Hub() { return <p>{renderRow({ a: 1 })}</p>; }\n`,
  "Row.jsx": `import { useMemo } from "react";\nexport function renderRow({ a }) { const v = useMemo(() => a, [a]); return <i>{v}</i>; }\n`,
});
skipCase("this inside the helper", {
  "Hub.jsx": `import { renderRow } from "./Row.jsx";\nexport function Hub() { return <p>{renderRow({ a: 1 })}</p>; }\n`,
  "Row.jsx": `export function renderRow({ a }) { return <i>{a}{this && 1}</i>; }\n`,
});
skipCase("a call with a non-object argument", {
  "Hub.jsx": `import { renderRow } from "./Row.jsx";\nexport function Hub(p) { return <p>{renderRow(p)}</p>; }\n`,
  "Row.jsx": ROW,
});
skipCase("a default import", {
  "Hub.jsx": `import * as R from "./Row.jsx";\nexport function Hub() { return <p>{R.renderRow({ a: 1 })}</p>; }\n`,
  "Row.jsx": ROW,
}, "namespace import");

test("one refused use keeps every file unchanged", () => {
  const files = {
    "Hub.jsx": `import { renderRow } from "./Row.jsx";\nexport function Hub() { return <p>{renderRow({ a: 1 })}{[renderRow({ a: 2 })]}</p>; }\n`,
    "Row.jsx": ROW,
  };
  const result = convertRenderHelpers(files);
  assert.deepEqual(result.changed, {});
});

test("a returned call in a component converts, and an async callback inside the helper is fine", () => {
  const files = {
    "Hub.jsx": `import { renderPanel } from "./Panel.jsx";\nexport function Hub() { const $ = 3; return renderPanel({ $, _: "u" }); }\n`,
    "Panel.jsx": `export function renderPanel({ $, _ }) { const go = async () => { await Promise.resolve(); }; return <button onClick={go}>{$}{_}</button>; }\n`,
  };
  const result = convertRenderHelpers(files);
  assert.equal(result.stats.converted, 1, JSON.stringify(result.stats));
  assert.match(result.changed["Hub.jsx"], /return <Panel /);
  assert.equal(render(merged(files, result)), render(files));
});

test("a call returned from a plain function converts too", () => {
  const files = {
    "Hub.jsx": `import { renderRow } from "./Row.jsx";\nconst make = () => { return renderRow({ a: 1 }); };\nexport function Hub() { return <p>{make()}</p>; }\n`,
    "Row.jsx": ROW,
  };
  const result = convertRenderHelpers(files);
  assert.equal(result.stats.converted, 1);
  assert.equal(render(merged(files, result)), render(files));
});

test("a call returned from an async function is left alone", () => {
  const files = {
    "Hub.jsx": `import { renderRow } from "./Row.jsx";\nconst make = async () => { return renderRow({ a: 1 }); };\nexport function Hub() { make(); return <p />; }\n`,
    "Row.jsx": ROW,
  };
  assert.equal(convertRenderHelpers(files).stats.converted, 0);
});

test("a taken name falls back to the View suffix", () => {
  const files = {
    "Hub.jsx": `import { renderRow } from "./Row.jsx";\nexport function Row() { return <b>own</b>; }\nexport function Hub() { return <p>{renderRow({ a: 1 })}<Row /></p>; }\n`,
    "Row.jsx": ROW,
  };
  const result = convertRenderHelpers(files);
  assert.equal(result.stats.converted, 1);
  assert.match(result.changed["Hub.jsx"], /<RowView /);
  assert.match(result.changed["Row.jsx"], /export function RowView/);
  assert.equal(render(merged(files, result)), render(files));
});

test("a ref prop is passed as an ordinary prop", () => {
  const files = {
    "Hub.jsx": `import { renderRow } from "./Row.jsx";\nexport function Hub() { const ref = { current: null }; return <p>{renderRow({ a: 1, ref })}</p>; }\n`,
    "Row.jsx": `export function renderRow({ a, ref }) { return <i data-r={String(typeof ref)}>{a}</i>; }\n`,
  };
  const result = convertRenderHelpers(files);
  assert.equal(result.stats.converted, 1);
  assert.equal(render(merged(files, result)), render(files));
});

test("an await that belongs to the helper blocks the conversion", () => {
  const files = {
    "Hub.jsx": `import { renderRow } from "./Row.jsx";\nexport function Hub() { return <p>{renderRow({ a: 1 })}</p>; }\n`,
    "Row.jsx": `export async function renderRow({ a }) { await 1; return <i>{a}</i>; }\n`,
  };
  assert.equal(convertRenderHelpers(files).stats.converted, 0);
});

const POSITIONAL_FILES = {
  "Hub.jsx": `import { Other, renderTitle } from "./Barrel.jsx";\nexport function Hub() { const l = { up: (s) => s.toUpperCase() }; return <div><Other />{renderTitle(["a", "b"], l)}{renderTitle("c", l)}</div>; }\n`,
  "Barrel.jsx": `export * from "./Mid.jsx";\n`,
  "Mid.jsx": `export { Other, renderTitle } from "./Title.jsx";\n`,
  "Title.jsx": `export const Other = () => <i>o</i>;\nexport function renderTitle(items, l) { return Array.isArray(items) ? items.map((x, k) => <b key={k}>{l.up(x)}</b>) : l.up(items); }\n`,
};

test("follows named re-exports and export * to the uses, with named positional values", () => {
  const before = render(POSITIONAL_FILES);
  const result = convertRenderHelpers(POSITIONAL_FILES, { renderTitle: ["items", "l"] });
  assert.equal(result.stats.converted, 1);
  assert.equal(result.stats.sites, 2);
  assert.match(result.changed["Hub.jsx"], /<Title items=\{\["a", "b"\]\} l=\{l\} \/>/);
  assert.doesNotMatch(result.changed["Hub.jsx"], /\{<Title/);
  assert.match(result.changed["Mid.jsx"], /export \{ Other, Title \} from/);
  assert.match(result.changed["Title.jsx"], /export function Title\(\{\s*items,\s*l\s*\}\)/);
  assert.equal(render(merged(POSITIONAL_FILES, result)), before);
});

test("positional helpers without configured names are left alone", () => {
  const result = convertRenderHelpers(POSITIONAL_FILES, {});
  assert.equal(result.stats.converted, 0);
});

test("a renamed re-export or a namespace import of a hub refuses the helper", () => {
  const renamed = { ...POSITIONAL_FILES, "Mid.jsx": `export { Other, renderTitle as renderHeading } from "./Title.jsx";\n`, "Hub.jsx": `import { Other, renderHeading } from "./Barrel.jsx";\nexport function Hub() { return <div><Other />{renderHeading("c", { up: (s) => s })}</div>; }\n` };
  assert.equal(convertRenderHelpers(renamed, { renderTitle: ["items", "l"] }).stats.converted, 0);
  const star = { ...POSITIONAL_FILES, "Hub.jsx": `import * as B from "./Barrel.jsx";\nexport function Hub() { return <div>{B.renderTitle("c", { up: (s) => s })}</div>; }\n` };
  assert.equal(convertRenderHelpers(star, { renderTitle: ["items", "l"] }).stats.converted, 0);
});

test("a call with the wrong number of values refuses the helper", () => {
  const files = { ...POSITIONAL_FILES, "Hub.jsx": `import { renderTitle } from "./Barrel.jsx";\nexport function Hub() { return <div>{renderTitle("c")}</div>; }\n` };
  assert.equal(convertRenderHelpers(files, { renderTitle: ["items", "l"] }).stats.converted, 0);
});

test("a prop name that is already bound in the helper refuses it", () => {
  const files = { ...POSITIONAL_FILES, "Title.jsx": `const items = 1;\nexport function renderTitle(a, b) { return <b>{items}{b.up(a)}</b>; }\n`, "Hub.jsx": `import { renderTitle } from "./Barrel.jsx";\nexport function Hub() { return <div>{renderTitle("c", { up: (s) => s })}</div>; }\n` };
  assert.equal(convertRenderHelpers(files, { renderTitle: ["items", "l"] }).stats.converted, 0);
});
