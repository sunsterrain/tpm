import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { importTables } from "../scripts/import-tables.mjs";
import { retireBindings } from "../scripts/bundled-packages.mjs";
import { createResolver, localCallsFile } from "../scripts/local-calls.mjs";

const table = (files, options) => {
  const sources = new Map(Object.entries(files));
  const out = importTables(sources, options);
  return { ...out, code: (rel) => out.files.get(rel) ?? sources.get(rel) };
};

test("import-tables: a package table and its alias become a named import", () => {
  const { code } = table(
    {
      "A.jsx": `import * as LinguiPackage from "@lingui/react";\nconst LinguiImport = {\n  z: LinguiPackage["useLingui"],\n};\nvar Alias = LinguiImport;\nexport function a() {\n  return (0, Alias.z)();\n}\n`,
    },
    { names: {}, entries: { "A.jsx": true } },
  );
  assert.match(code("A.jsx"), /import \{ useLingui \} from "@lingui\/react"/);
  assert.match(code("A.jsx"), /return useLingui\(\)/);
  assert.doesNotMatch(code("A.jsx"), /LinguiImport|Alias|\* as/);
});

const two = {
  "Api.jsx": `const callback3 = (x) => x + 1;\nexport const Api = { v: callback3 };\n`,
  "B.jsx": `import { Api } from "./Api.jsx";\nexport const b = Api.v(1);\n`,
};
test("import-tables: a table read across files imports the function by its given name", () => {
  const { code } = table(two, { names: { "Api.jsx": { callback3: "addOne" } }, entries: { "B.jsx": true } });
  assert.match(code("B.jsx"), /import \{ addOne \} from "\.\/Api\.jsx"/);
  assert.match(code("B.jsx"), /b = addOne\(1\)/);
  assert.match(code("Api.jsx"), /addOne = x => x \+ 1/);
});

test("import-tables: a name that is taken or unknown stops the build", () => {
  assert.throws(() => table(two, { names: { "Api.jsx": { callback3: "Api" } } }), /Api is taken in Api\.jsx/);
  assert.throws(() => table(two, { names: { "Api.jsx": { nope: "x" } } }), /no nope in Api\.jsx/);
});

test("import-tables: a table that is changed later is still read at run time", () => {
  const { code } = table(
    { ...two, "Api.jsx": `${two["Api.jsx"]}export function swap(f) {\n  Api.v = f;\n}\n` },
    { names: {}, entries: { "B.jsx": true, "Api.jsx": true } },
  );
  assert.match(code("B.jsx"), /Api\.v\(1\)/);
});

test("retireBindings: a library's pieces leave, app code stays, and use of a removed piece stops the build", () => {
  const src = `import { part } from "./lib/part.jsx";\nconst state = {};\nexport const app = 1;\nexport { part, state, app as other };\n`;
  const { code, count } = retireBindings(src, "Page.jsx", ["lib/part.jsx"], ["state"]);
  assert.equal(count, 4);
  assert.match(code, /export const app = 1;\s+export \{ app as other \}/);
  assert.doesNotMatch(code, /part|state/);
  assert.throws(() => retireBindings(`${src}app(part);\n`, "Page.jsx", ["lib/part.jsx"], ["state"]), /part is still in use/);
  const clean = "export const app = 1;\n";
  assert.equal(retireBindings(clean, "Page.jsx", ["lib/part.jsx"]).code, clean);
});

test("local-calls: a table filled in once counts, one filled in twice does not, and forwarding arrows unwrap", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "local-calls-"));
  fs.writeFileSync(path.join(dir, "Once.js"), "let Api;\nconst f = (x) => x;\nApi = { f };\nexport { Api };\n");
  fs.writeFileSync(path.join(dir, "Twice.js"), "let Api;\nconst f = (x) => x;\nApi = { f };\nApi = { f };\nexport { Api };\n");
  const use = (from) => `import { Api } from "./${from}.js";\nexport const r = (0, Api.f)(1);\n`;
  assert.equal(localCallsFile(use("Once"), "A.js", createResolver(dir)).stats.calls, 1);
  assert.deepEqual(localCallsFile(use("Twice"), "A.js", createResolver(dir)).stats.left, ["Api.f"]);
  const arrow = `function f(x) {\n  return x;\n}\nexport const r = (y) => ((...args) => f(...args))(y);\n`;
  assert.match(localCallsFile(arrow, "A.js", createResolver(dir)).code, /=> f\(y\)/);
  fs.rmSync(dir, { recursive: true });
});
