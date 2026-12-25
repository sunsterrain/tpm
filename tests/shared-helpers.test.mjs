import test from "node:test";
import assert from "node:assert/strict";
import { shareHelpers } from "../scripts/shared-helpers.mjs";

const joiner = "(...names) {\n  return names.filter(Boolean).join(\" \");\n}\n";
const share = (o) => {
  const files = new Map(Object.entries(o));
  const result = shareHelpers(files, new Map());
  return { ...result, read: (f) => (result.files.get(f) ?? files.get(f)).replace(/\s+/g, " ") };
};

test("copies of the class joiner become one shared function", () => {
  const r = share({
    "a/A.jsx": `function cx${joiner}export const A = (p) => <i className={cx("x", p.on && "y")} />;\n`,
    "b/B.jsx": `function join${joiner}export const B = (p) => <b className={join("x", p.on && "y")} />;\n`,
  });
  for (const f of ["a/A.jsx", "b/B.jsx"]) {
    assert.match(r.read(f), /import \{ joinClassNames \} from "\.\.\/ui\/joinClassNames\.jsx"/);
    assert.doesNotMatch(r.read(f), /filter\(Boolean\)/);
  }
});

test("a file that only held the joiner goes, with every way of importing it", () => {
  const r = share({
    "a/cx.jsx": `export function cx${joiner}`,
    "a/all.jsx": 'export * from "./cx.jsx";\nexport const other = 1;\n',
    "a/A.jsx": 'import { cx } from "./all.jsx";\nexport const A = (p) => cx("x", p.y);\n',
    "a/B.jsx": 'import "./cx.jsx";\nexport const B = 1;\n',
  });
  assert.ok([...r.gone].includes("a/cx.jsx"));
  for (const f of ["a/all.jsx", "a/A.jsx", "a/B.jsx"]) assert.doesNotMatch(r.read(f), /\.\/cx\.jsx/);
  assert.match(r.read("a/A.jsx"), /joinClassNames\("x", p\.y\)/);
});

test("a function that joins differently is left alone", () => {
  const code = 'function cx(...names) {\n  return names.filter(Boolean).join(",");\n}\nexport const A = cx("a", "b");\n';
  assert.match(share({ "a/A.jsx": code }).read("a/A.jsx"), /join\(","\)/);
});

test("the bundler's `process` import becomes the plain global", () => {
  const r = share({
    "Env.jsx": 'import * as P from "process";\nexport const env = { get APP_ENV() { return P.default.env.APP_ENV; } };\n',
    "Taken.jsx": 'import * as P from "process";\nexport const run = (process) => process(P.default.env.APP_ENV);\n',
    "Whole.jsx": 'import * as P from "process";\nexport const all = P;\n',
  });
  assert.match(r.read("Env.jsx"), /^export const env = .* return process\.env\.APP_ENV; /);
  assert.equal(r.stats.process, 1);
  for (const f of ["Taken.jsx", "Whole.jsx"]) assert.match(r.read(f), /import \* as P from "process"/);
});
