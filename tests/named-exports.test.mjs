import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { namedExportsDir } from "../scripts/named-exports.mjs";

const fixture = (files) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "ne-"));
  for (const [name, src] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(dir, name)), { recursive: true });
    fs.writeFileSync(path.join(dir, name), src);
  }
  return dir;
};
const read = (dir, name) => fs.readFileSync(path.join(dir, name), "utf8");

const OWNER = `function joinClassNames(...a) { return a.filter(Boolean).join(" "); }
let JoinApi;
JoinApi = { get joinClassNames() { return joinClassNames; } };
export { JoinApi };
`;

test("a consumer reads the real named export and the bag disappears", () => {
  const dir = fixture({
    "util/Join.jsx": OWNER,
    "View.jsx": `import { JoinApi as JoinApiImport } from "./util/Join.jsx";
var JoinApi = JoinApiImport;
export const x = (0, JoinApi.joinClassNames)("a", "b");
`,
  });
  const stats = namedExportsDir(dir);
  assert.equal(stats.uses, 1);
  assert.match(read(dir, "View.jsx"), /import \{ joinClassNames \} from "\.\/util\/Join\.jsx"/);
  assert.match(read(dir, "View.jsx"), /joinClassNames\("a", "b"\)/);
  assert.doesNotMatch(read(dir, "View.jsx"), /JoinApi/);
  assert.match(read(dir, "util/Join.jsx"), /export \{ joinClassNames \}/);
  assert.doesNotMatch(read(dir, "util/Join.jsx"), /JoinApi/);
});

test("a hub re-export is followed to the owner and dropped when nobody imports it", () => {
  const dir = fixture({
    "util/Join.jsx": OWNER,
    "Hub.jsx": `import { JoinApi as JoinApiImport } from "./util/Join.jsx";
var JoinApi = JoinApiImport;
export const h = 1;
export { JoinApi };
`,
    "View.jsx": `import { JoinApi as JoinApiImport } from "./Hub.jsx";
var JoinApi = JoinApiImport;
export const x = (0, JoinApi.joinClassNames)("a");
`,
  });
  namedExportsDir(dir);
  assert.match(read(dir, "View.jsx"), /from "\.\/util\/Join\.jsx"/);
  assert.doesNotMatch(read(dir, "Hub.jsx"), /JoinApi/);
});

test("a bag that is passed around whole is left alone", () => {
  const dir = fixture({
    "util/Join.jsx": OWNER,
    "View.jsx": `import { JoinApi as JoinApiImport } from "./util/Join.jsx";
var JoinApi = JoinApiImport;
export const x = Object.keys(JoinApi);
`,
  });
  namedExportsDir(dir);
  assert.match(read(dir, "util/Join.jsx"), /JoinApi/);
  assert.match(read(dir, "View.jsx"), /Object\.keys\(JoinApi\)/);
});

test("a Section bag is converted like an Api bag", () => {
  const dir = fixture({
    "util/Join.jsx": `function joinClassNames() { return "x"; }
let JoinSection1;
JoinSection1 = { get joinClassNames() { return joinClassNames; } };
export { JoinSection1 };
`,
    "View.jsx": `import { JoinSection1 as JoinSection1Import } from "./util/Join.jsx";
var JoinSection1 = JoinSection1Import;
export const x = (0, JoinSection1.joinClassNames)();
`,
  });
  namedExportsDir(dir);
  assert.match(read(dir, "View.jsx"), /import \{ joinClassNames \} from/);
  assert.doesNotMatch(read(dir, "util/Join.jsx"), /JoinSection1/);
});

test("data modules with a default key and spread keys go through the default import", () => {
  const dir = fixture({
    "data/Cat.jsx": `import catalogData from "../catalogs/Cat.json";
const t = { exports: {} };
t.exports = catalogData;
const Cat = t.exports;
const CatApi = { ...t.exports, default: Cat };
export { CatApi };
export { Cat as default };
`,
    "View.jsx": `import { CatApi as CatApiImport } from "./data/Cat.jsx";
var CatApi = CatApiImport;
export const x = CatApi.plugins;
`,
  });
  namedExportsDir(dir);
  const view = read(dir, "View.jsx");
  assert.match(view, /import Cat from "\.\/data\/Cat\.jsx"/);
  assert.match(view, /Cat\.plugins/);
  assert.doesNotMatch(view, /CatApi/);
});
