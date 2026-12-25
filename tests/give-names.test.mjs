import test from "node:test";
import assert from "node:assert/strict";
import { giveNames, renameGroupKeys, renameProps, sameButNames } from "../scripts/give-names.mjs";

const files = (o) => new Map(Object.entries(o));

test("a hand-made name is applied to the binding and nothing else", () => {
  const before = 'export function f(o) {\n  let value = o.value;\n  return { value, text: "value" };\n}\n';
  const result = giveNames(files({ "a/F.jsx": before }), { fixed: { "a/F.jsx": { value: "amount" } } });
  const code = [...(result.files || result.sources || result).entries()].find(([k]) => k === "a/F.jsx")[1];
  const text = typeof code === "string" ? code : code.code;
  assert.match(text, /amount = o\.value/);
  assert.match(text, /value: amount/);
  assert.match(text, /text: "value"/);
});

test("sameButNames accepts a rename and rejects any other change", () => {
  assert.equal(sameButNames("let a = 1; f(a);", "let b = 1; f(b);"), null);
  assert.match(sameButNames("let a = 1; f(a);", "let b = 2; f(b);"), /part \d+/);
  assert.match(sameButNames("let a = 1, c = 2; f(a, c);", "let a = 1, c = 2; f(a, a);"), /another one/);
});

test("a generated key is renamed through its whole group", () => {
  const out = renameGroupKeys(
    files({ "P/Box.jsx": "let x = useBox(); g(x.value26);", "P/BoxHooks/useBox.jsx": "export const useBox = () => ({ value26: 1 });" }),
    { "P/Box": { value26: "limit" } },
  );
  assert.match(out.get("P/Box.jsx"), /x\.limit/);
  assert.match(out.get("P/BoxHooks/useBox.jsx"), /limit: 1/);
});

test("a key that is already in use, or used by a neighbour, stops the run", () => {
  const keys = { "P/Box": { value26: "limit" } };
  assert.throws(() => renameGroupKeys(files({ "P/Box.jsx": "g(x.value26, x.limit);" }), keys), /give-names: keys of P\/Box/);
  assert.throws(() => renameGroupKeys(files({ "P/Box.jsx": "g(x.value26);", "P/Other.jsx": 'import { x } from "./Box.jsx"; g(x.value26);' }), keys), /give-names: keys of P\/Box/);
});

const propFiles = (tag) => files({
  "Page.jsx": `import { useState } from "react"; import { Box } from "./Box.jsx"; export const Page = () => { const [flag2, setFlag2] = useState(false); f({ flag2 }); return ${tag}; };`,
  "Box.jsx": "export function Box({ W10, h: value2 = 1 }) { return W10 ? <b title={value2}>{f({ W10 })}</b> : null; }",
});

test("a minified prop is renamed in the component and where it is rendered", () => {
  const out = renameProps(propFiles("<Box W10={flag2} h={3} onClick={() => setFlag2(true)} />"), { "Box.jsx": { W10: "isBusy", h: "limit" } });
  assert.match(out.get("Box.jsx"), /Box\(\{ isBusy, limit = 1 \}\) \{ return isBusy \? <b title=\{limit\}>\{f\(\{ W10: isBusy \}\)\}/);
  assert.match(out.get("Page.jsx"), /\[isBusy, setIsBusy\] = useState\(false\); f\(\{ flag2: isBusy \}\); return <Box isBusy=\{isBusy\} limit=\{3\} onClick=\{\(\) => setIsBusy\(true\)\} \/>/);
});

test("a prop that cannot be followed, or a name already taken, stops the run", () => {
  assert.throws(() => renameProps(propFiles("<Box {...flag2} />"), { "Box.jsx": { W10: "isBusy" } }), /cannot follow/);
  assert.throws(() => renameProps(propFiles("<Box W10={flag2} />"), { "Box.jsx": { W10: "h" } }), /h is taken/);
  assert.throws(() => renameProps(propFiles("<Box W10={flag2} />"), { "Box.jsx": { gone: "isBusy" } }), /0 functions take it/);
});
