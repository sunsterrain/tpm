import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { buildSync } from "esbuild";
import { objectifyCode, describeExport } from "../scripts/objectify.mjs";

const require = createRequire(import.meta.url);
const { renderToStaticMarkup } = require("react-dom/server");

function load(dir, entry = "Hub.jsx") {
  const out = buildSync({ entryPoints: [path.join(dir, entry)], bundle: true, write: false, format: "cjs", jsx: "automatic", external: ["react", "react/jsx-runtime"] });
  const module = { exports: {} };
  new Function("require", "module", "exports", out.outputFiles[0].text)(require, module, module.exports);
  return module.exports;
}
function write(files) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "objectify-"));
  for (const [name, text] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(dir, name)), { recursive: true });
    fs.writeFileSync(path.join(dir, name), text);
  }
  return dir;
}

const HOOK = `import { useState } from "react";
export function useHubThing({ start }) {
  const [count, setCount] = useState(start);
  const double = count * 2;
  const bump = () => setCount(count + 1);
  const Label = ({ text }) => <i>{text}</i>;
  return { count, setCount, double, bump, Label, name: "thing", extra: 1 };
}
`;
const VIEW = `export function View({ count, double, name, note, bump }) {
  return <p data-n={String(bump !== undefined)}>{count}:{double}:{name}:{note}</p>;
}
`;
const OPEN_VIEW = `export function Open(props) {
  return <p>{props.count}</p>;
}
`;
const HUB = (view) => `import { useHubThing } from "./HubHooks/useHubThing.jsx";
import { View } from "./View.jsx";
import { Open } from "./Open.jsx";
export function Hub({ start }) {
  const { count, setCount, double, bump, Label, name } = useHubThing({ start });
  const twice = () => { bump(); setCount(count + 10); return { count, double }; };
  const info = { count, double, fn: twice };
  return (
    <div>
      <Label text={name} />
      ${view}
      <Open count={count} />
      <b>{info.count}:{info.double}</b>
    </div>
  );
}
export const out = <Hub start={2} />;
`;
const files = (view) => ({ "Hub.jsx": HUB(view), "HubHooks/useHubThing.jsx": HOOK, "View.jsx": VIEW, "Open.jsx": OPEN_VIEW });
const opts = { minFunctionLines: 3, minNames: 4 };

test("describeExport reads return keys, a closed parameter and risky values", () => {
  const info = describeExport(HOOK, "useHubThing");
  assert.deepEqual([...info.keys].sort(), ["Label", "bump", "count", "double", "extra", "name", "setCount"]);
  assert.equal(info.closed, true);
  assert.equal(describeExport(OPEN_VIEW, "Open").closed, false);
  assert.equal(describeExport(VIEW, "View").closed, true);
});

test("the returned object is kept whole and the page renders the same", () => {
  const view = `<View count={count} double={double} name={name} note="n" bump={bump} />`;
  const dir = write(files(view));
  const before = renderToStaticMarkup(load(dir).out);
  const read = (f) => (fs.existsSync(path.join(dir, f)) ? fs.readFileSync(path.join(dir, f), "utf8") : null);
  const r = objectifyCode(read("Hub.jsx"), "Hub.jsx", read, opts);
  assert.equal(r.stats.calls, 1);
  assert.ok(r.stats.names >= 5);
  assert.match(r.code, /const thing = useHubThing\(/);
  assert.doesNotMatch(r.code, /const \{[^}]*count/);
  fs.writeFileSync(path.join(dir, "Hub.jsx"), r.code);
  assert.equal(renderToStaticMarkup(load(dir).out), before);
});

test("a group of pass-through attributes becomes one spread for a closed component only", () => {
  const view = `<View count={count} double={double} name={name} bump={bump} note="n" />`;
  const dir = write(files(view));
  const read = (f) => (fs.existsSync(path.join(dir, f)) ? fs.readFileSync(path.join(dir, f), "utf8") : null);
  const before = renderToStaticMarkup(load(dir).out);
  const r = objectifyCode(read("Hub.jsx"), "Hub.jsx", read, opts);
  assert.equal(r.stats.jsxSpreads, 1);
  assert.match(r.code, /<View \{\.\.\.thing\}/);
  assert.match(r.code, /<Open count=\{thing\.count\}/, "a component that reads props keeps explicit attributes");
  fs.writeFileSync(path.join(dir, "Hub.jsx"), r.code);
  assert.equal(renderToStaticMarkup(load(dir).out), before);
});

test("an explicit attribute with a returned name blocks the spread", () => {
  const view = `<View count={count} double={double} name={name} bump={bump} note="n" extra="own" />`;
  const dir = write(files(view));
  const read = (f) => (fs.existsSync(path.join(dir, f)) ? fs.readFileSync(path.join(dir, f), "utf8") : null);
  const r = objectifyCode(read("Hub.jsx"), "Hub.jsx", read, opts);
  assert.equal(r.stats.jsxSpreads, 0);
});

test("a JSX tag stays a residual destructure and a bare call keeps its meaning", () => {
  const view = `<View count={count} double={double} name={name} bump={bump} note="n" />`;
  const dir = write(files(view));
  const read = (f) => (fs.existsSync(path.join(dir, f)) ? fs.readFileSync(path.join(dir, f), "utf8") : null);
  const r = objectifyCode(read("Hub.jsx"), "Hub.jsx", read, opts);
  assert.match(r.code, /thing\.bump\(\)/);
  assert.match(r.code, /<thing\.Label|const \{\s*Label\s*\} = thing/);
});

test("a hook that can see this gets (0, x.f)() calls", () => {
  const thisHook = HOOK.replace("const double = count * 2;", "const double = count * 2; const who = function () { return this; };");
  const dir = write({ ...files("<View count={count} double={double} name={name} bump={bump} note=\"n\" />"), "HubHooks/useHubThing.jsx": thisHook });
  const read = (f) => (fs.existsSync(path.join(dir, f)) ? fs.readFileSync(path.join(dir, f), "utf8") : null);
  const r = objectifyCode(read("Hub.jsx"), "Hub.jsx", read, opts);
  assert.match(r.code, /\(0, thing\.bump\)\(\)/);
});

test("a name that is assigned later is left alone", () => {
  const code = HUB("<View count={count} double={double} name={name} bump={bump} note=\"n\" />").replace("const info = { count, double, fn: twice };", "const info = { count, double, fn: twice }; count = 5;");
  const dir = write({ ...files(""), "Hub.jsx": code });
  const read = (f) => (fs.existsSync(path.join(dir, f)) ? fs.readFileSync(path.join(dir, f), "utf8") : null);
  const r = objectifyCode(read("Hub.jsx"), "Hub.jsx", read, opts);
  assert.match(r.code, /count/);
  assert.ok(r.stats.kept >= 1);
});
