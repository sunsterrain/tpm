import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { transformSync } from "esbuild";
import { naturalise } from "../scripts/jsx-natural.mjs";

const require = createRequire(import.meta.url);
const { renderToStaticMarkup } = require("react-dom/server");

// Compile a snippet that defines `view` and render it, so the check is on what React shows.
const render = (code) => {
  const { code: js } = transformSync(code, { loader: "jsx", format: "cjs", jsx: "automatic" });
  const module = { exports: {} };
  new Function("require", "module", "exports", js)(require, module, module.exports);
  return renderToStaticMarkup(module.exports.view);
};
const same = (source) => {
  const { code, stats } = naturalise(source);
  assert.equal(render(code), render(source));
  return { code, stats };
};

test("a sole child array becomes sibling children", () => {
  const { code, stats } = same(`export const view = <ul>{[<li key="a">One</li>, <li key="b">{"Two"}</li>]}</ul>;`);
  assert.equal(stats.arrays, 1);
  assert.doesNotMatch(code, /\[/);
});

test("an array beside other children, spreads and holes are left alone", () => {
  const src = `const rest = [<i key="r" />];
export const view = <div>text{[<b key="x" />, <b key="y" />]}<p>{[...rest, <u key="u" />]}</p></div>;`;
  const { code, stats } = same(src);
  assert.equal(stats.arrays, 0);
  assert.match(code, /\[\.\.\.rest/);
});

test("single-element containers unwrap", () => {
  const { code, stats } = same(`export const view = <div>{<span>a</span>}{<b />}</div>;`);
  assert.equal(stats.elements, 2);
  assert.doesNotMatch(code, /\{</);
});

test("plain text unwraps only when no text sits beside it", () => {
  const sole = same(`export const view = <p>{"Hello world"}</p>;`);
  assert.equal(sole.stats.text, 1);
  const beside = same(`export const view = <p>{"a"}{"b"}</p>;`);
  assert.equal(beside.stats.text, 0);
  assert.equal(render(beside.code), "<p>ab</p>");
  const spaced = same(`export const view = <p>{"a"} <b /></p>;`);
  assert.equal(spaced.stats.text, 0);
});

test("text with edge spaces, entities, braces or breaks stays an expression", () => {
  for (const text of [" lead", "trail ", "a & b", "{x}", "<b>", "line\\nbreak", "tab\\t", ""]) {
    const { stats } = same(`export const view = <p>{"${text}"}</p>;`);
    assert.equal(stats.text, 0, JSON.stringify(text));
  }
});

test("string attributes unwrap when JSX would read them the same way", () => {
  const { code, stats } = same(`export const view = <a href={"/x?a=1&b=2"} title={"Say \\"hi\\""} data-ok={"yes"} className={"a  b"} data-n={"line\\nbreak"} />;`);
  assert.equal(stats.attrs, 2);
  assert.match(code, /data-ok="yes"/);
  assert.match(code, /className="a {2}b"/);
  assert.match(code, /href=\{"\/x\?a=1&b=2"\}/);
});

test("fragments and nested arrays are handled", () => {
  const { stats } = same(`export const view = <>{[<p key="1">{["x ", <b key="b">y</b>]}</p>]}</>;`);
  assert.equal(stats.arrays, 2);
});
