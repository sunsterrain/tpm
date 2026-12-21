import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { exportNamesDir } from "../scripts/export-names.mjs";

const fixture = (files) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "en-"));
  for (const [name, src] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(dir, name)), { recursive: true });
    fs.writeFileSync(path.join(dir, name), src);
  }
  return dir;
};
const read = (dir, name) => fs.readFileSync(path.join(dir, name), "utf8");

test("an exported const alias of a function becomes the function's own name", () => {
  const dir = fixture({
    "icons/Check.jsx": `function Check_f() { return 1; }\nexport const Check = Check_f;\nexport const again = () => Check_f();\n`,
  });
  const stats = exportNamesDir(dir, {});
  assert.equal(stats.aliases, 1);
  const out = read(dir, "icons/Check.jsx");
  assert.match(out, /export function Check\(\)/);
  assert.match(out, /Check\(\)/);
  assert.doesNotMatch(out, /Check_f/);
});

test("a reassigned or shadowed alias target is left alone", () => {
  const dir = fixture({
    "a/Thing.jsx": `let Thing_f = function () {};\nThing_f = 2;\nexport const Thing = Thing_f;\n`,
    "a/Other.jsx": `function Other_f() {}\nexport const Other = Other_f;\nexport function use(Other) { return Other; }\n`,
  });
  const stats = exportNamesDir(dir, {});
  assert.equal(stats.aliases, 0);
  assert.match(read(dir, "a/Thing.jsx"), /Thing_f/);
  assert.match(read(dir, "a/Other.jsx"), /Other_f/);
});

test("the <file>_f export is renamed in the owner and in importers, including aliases and JSX", () => {
  const dir = fixture({
    "ui/Panel.jsx": `function Panel_f() { return <div />; }\nexport { Panel_f };\n`,
    "App.jsx": `import { Panel_f } from "./ui/Panel.jsx";\nexport const App = () => <Panel_f />;\n`,
    "Aliased.jsx": `import { Panel_f as Box } from "./ui/Panel.jsx";\nexport const B = () => <Box />;\n`,
    "Taken.jsx": `import { Panel_f } from "./ui/Panel.jsx";\nconst Panel = 1;\nexport const T = [Panel, <Panel_f />];\n`,
  });
  const stats = exportNamesDir(dir, {});
  assert.equal(stats.owners, 1);
  assert.match(read(dir, "ui/Panel.jsx"), /function Panel\(\)/);
  assert.match(read(dir, "ui/Panel.jsx"), /export \{ Panel \}/);
  assert.match(read(dir, "App.jsx"), /import \{ Panel \} from/);
  assert.match(read(dir, "App.jsx"), /<Panel \/>/);
  assert.match(read(dir, "Aliased.jsx"), /import \{ Panel as Box \}/);
  assert.match(read(dir, "Taken.jsx"), /import \{ Panel as Panel_f \}/);
});

test("an owner that already uses the file name for something else is skipped", () => {
  const dir = fixture({
    "Dialog.jsx": `import { Dialog } from "pkg";\nfunction Dialog_f() { return Dialog; }\nexport { Dialog_f };\n`,
    "Use.jsx": `import { Dialog_f } from "./Dialog.jsx";\nexport const u = Dialog_f;\n`,
  });
  const stats = exportNamesDir(dir, {});
  assert.equal(stats.ownersSkipped, 1);
  assert.match(read(dir, "Use.jsx"), /Dialog_f/);
});

test("a table key is an export key: an aliased export is renamed in the owner and in importers", () => {
  const dir = fixture({
    "state/Clock.jsx": `const q = () => 1;\nexport { q as Q };\nexport const other = () => q();\n`,
    "App.jsx": `import { Q } from "./state/Clock.jsx";\nexport const App = () => Q();\n`,
    "Aliased.jsx": `import { Q as Tick } from "./state/Clock.jsx";\nexport const A = () => Tick();\n`,
    "Taken.jsx": `import { Q } from "./state/Clock.jsx";\nconst readClock = 2;\nexport const T = [readClock, Q()];\n`,
  });
  const stats = exportNamesDir(dir, { "state/Clock.jsx": { Q: "readClock" } });
  assert.equal(stats.owners, 1);
  assert.match(read(dir, "state/Clock.jsx"), /const readClock = /);
  assert.match(read(dir, "state/Clock.jsx"), /export \{ readClock \}/);
  assert.match(read(dir, "state/Clock.jsx"), /readClock\(\)/);
  assert.match(read(dir, "App.jsx"), /import \{ readClock \} from/);
  assert.match(read(dir, "Aliased.jsx"), /import \{ readClock as Tick \}/);
  assert.match(read(dir, "Taken.jsx"), /import \{ readClock as Q \}/);
});

test("a table entry whose new name is already used in the owner is skipped and reported", () => {
  const dir = fixture({
    "a/Mod.jsx": `const x = 1;\nconst taken = 2;\nexport { x as X };\nexport const y = taken;\n`,
  });
  const stats = exportNamesDir(dir, { "a/Mod.jsx": { X: "taken", Missing: "nope" } });
  assert.equal(stats.owners, 0);
  assert.deepEqual(stats.skipped, ["a/Mod.jsx:X->taken"]);
  assert.deepEqual(stats.unmatched, ["a/Mod.jsx:Missing"]);
  assert.match(read(dir, "a/Mod.jsx"), /export \{ x as X \}/);
});

test("a key that names a top-level binding with no export alias still matches", () => {
  const dir = fixture({
    "icons/Pack.jsx": `export function Pack_a() { return 1; }\n`,
    "App.jsx": `import { Pack_a } from "./icons/Pack.jsx";\nexport const A = () => Pack_a();\n`,
  });
  exportNamesDir(dir, { "icons/Pack.jsx": { Pack_a: "StarIcon" } });
  assert.match(read(dir, "icons/Pack.jsx"), /StarIcon/);
  assert.match(read(dir, "App.jsx"), /import \{ StarIcon \} from/);
});

test("an importer's generated local name is renamed too, a hand-written alias is kept", () => {
  const dir = fixture({
    "state/Store.jsx": `const s = () => 1;\nexport { s as T };\n`,
    "A.jsx": `import { T as Store_T } from "./state/Store.jsx";\nexport const a = () => Store_T();\n`,
    "B.jsx": `import { T as pick } from "./state/Store.jsx";\nexport const b = () => pick();\n`,
    "C.jsx": `import { T as Store_T } from "./state/Store.jsx";\nconst readStore = 1;\nexport const c = [readStore, Store_T()];\n`,
  });
  exportNamesDir(dir, { "state/Store.jsx": { T: "readStore" } });
  assert.match(read(dir, "A.jsx"), /import \{ readStore \} from/);
  assert.match(read(dir, "A.jsx"), /readStore\(\)/);
  assert.match(read(dir, "B.jsx"), /import \{ readStore as pick \}/);
  assert.match(read(dir, "C.jsx"), /import \{ readStore as Store_T \}/);
});
