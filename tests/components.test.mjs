import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { buildSync } from "esbuild";
import { componentsDir, cover, coverSet, classesOf, loadSpec, featureOf, layoutOf } from "../scripts/components.mjs";

const require = createRequire(import.meta.url);
const { renderToStaticMarkup } = require("react-dom/server");
const spec = loadSpec();
const prim = (name) => spec.primitives.find((p) => p.name === name);

// Markup is compared with the attributes sorted (a primitive writes class first) but the class tokens exactly as
// written: they must come back in the same order, not only as the same set.
const normalise = (html) =>
  html.replace(/<([a-z0-9]+)((?:\s+[^\s=>]+(?:="[^"]*")?)*)\s*>/g, (_, tag, attrs) => `<${tag}${(attrs.match(/[^\s=]+(?:="[^"]*")?/g) || []).sort().map((a) => " " + a).join("")}>`);
const tmp = (name) => fs.mkdtempSync(path.join(os.tmpdir(), name));

// Writes the sources, runs the pass, bundles the result and returns { before, after } markup of `view`.
// { ordered: true } runs the pass with class reordering off, as the spec had it before reordering was allowed.
function run(files, table = [], opts = {}) {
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
  let specPath;
  if (opts.ordered) {
    specPath = path.join(dir, "spec.json");
    fs.writeFileSync(specPath, JSON.stringify({ ...JSON.parse(fs.readFileSync(new URL("../scripts/ui-spec.json", import.meta.url), "utf8")), reorder: false }));
  }
  const total = componentsDir(dir, tablePath, specPath);
  const after = render(dir);
  const read = (name) => fs.readFileSync(path.join(dir, name), "utf8");
  return { dir, before, after, total, read, exists: (n) => fs.existsSync(path.join(dir, n)) };
}

test("buttons that differ only in colour, shape and state become one Button", () => {
  const primary = "bg-blue-600 border border-transparent disabled:bg-gray-400 focus:ring-blue-500 hover:bg-blue-700 shadow-sm text-white inline-flex items-center px-4 py-2 text-base font-semibold rounded-full gap-2";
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
  assert.deepEqual(fs.readdirSync(path.join(r.dir, "components/ui")).sort(), ["Button.jsx", "ordered.js"]);
});

test("an option whose tokens are split up by other classes is not used, so the class order is never changed", () => {
  const cls = "text-white inline-flex bg-blue-600 items-center border border-transparent shadow-sm px-4 py-2";
  const r = run({ "Page.jsx": `export const view = <button className="${cls}">x</button>;\n` }, [], { ordered: true });
  assert.equal(r.after, r.before);
  assert.ok(r.after.includes(`class="${cls}"`));
});

test("props are written in class order and the classes come back in that order", () => {
  const r = run({ "Page.jsx": `export const view = <div className="mt-2 grid grid-cols-1 gap-3 @[600px]:grid-cols-3 @[600px]:gap-4 custom mb-4"><div className="@container w-full"><div className="grid grid-cols-1 @[1000px]:grid-cols-2 gap-6">x</div></div></div>;\n` }, [], { ordered: true });
  assert.equal(r.after, r.before);
  const page = r.read("Page.jsx");
  assert.match(page, /<Stack mt="2" layout="grid" columns="1" gap="3" columnsAt600="3" gapAt600="4" className="custom" mb="4">/);
  assert.match(page, /<Stack container fullWidth>/);
  assert.match(page, /<Stack layout="grid" columns="1" columnsAt1000="2" gap="6">/);
});

test("two separate runs of plain classes go to className and extraClassName, a third run costs an option", () => {
  const r = run({ "Page.jsx": `export const view = <div className="aaa flex bbb items-center justify-center gap-2">y</div>;\n` });
  assert.equal(r.after, r.before);
  assert.match(r.read("Page.jsx"), /<Stack className="aaa" layout="row" extraClassName="bbb" align="center" justify="center" gap="2">/);
  const c = cover(prim("Stack"), "aaa flex bbb items-center ccc justify-center gap-2 w-full mt-2 mb-2");
  assert.ok(c.seq.filter((x) => x.rest !== undefined).length <= 2, "never more runs than className and extraClassName");
  assert.equal(c.seq.map((x) => x.rest ?? prim("Stack").axes[x.axis][x.name]).join(" "), "aaa flex bbb items-center ccc justify-center gap-2 w-full mt-2 mb-2");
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
  assert.match(r.read("Page.jsx"), /<Text scale="sm" weight="medium">b/, "span is the default tag of Text");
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

test("any class string a primitive accepts is written back token for token, in the same order", () => {
  let seed = 7;
  const rand = (n) => ((seed = (seed * 1103515245 + 12345) % 2147483648), seed % n);
  let checked = 0;
  for (const p of spec.primitives) {
    const pool = p.axisList.flatMap((a) => a.options.flatMap((o) => o.tokens));
    const unique = [...new Set([...pool, "zz-1", "zz-2", "zz-3"])];
    for (let i = 0; i < 400; i++) {
      const picked = [];
      for (let k = 0, n = 2 + rand(9); k < n; k++) picked.push(unique[rand(unique.length)]);
      const cls = [...new Set(picked)].join(" ");
      const c = cover(p, cls);
      if (!c) continue;
      assert.equal(classesOf(p, c.seq), cls, `${p.name}: ${cls}`);
      checked++;
    }
  }
  assert.ok(checked > 200);
});

test("a table entry without an id names the class string for every use, and each call keeps its own id", () => {
  const cls = "text-blue-600 underline-offset-4 hover:underline";
  const r = run(
    {
      "Page.jsx": `export const view = <div>
  <button className="${cls}" data-element-id="one" onClick={() => {}}>a</button>
  <button className="${cls}" data-element-id="two">b</button>
  <button className="${cls}">c</button>
  <button className="${cls}" data-element-id={dynamicId}>d</button>
</div>;
const dynamicId = "three";\n`,
    },
    [{ tag: "button", className: cls, name: "BlueLinkAction" }],
  );
  assert.equal(r.after, r.before);
  const page = r.read("Page.jsx");
  assert.equal((page.match(/<BlueLinkAction/g) || []).length, 4);
  assert.match(page, /<BlueLinkAction data-element-id="one"/);
  assert.match(page, /<BlueLinkAction data-element-id=\{dynamicId\}/);
  assert.doesNotMatch(page, /className=/);
  assert.match(r.read("components/common/BlueLinkAction.jsx"), /className="text-blue-600 underline-offset-4 hover:underline"/);
});

test("a table entry used once is left as plain markup", () => {
  const cls = "text-blue-600 underline-offset-4 hover:underline";
  const r = run({ "Page.jsx": `export const view = <button className="${cls}" data-element-id="one">a</button>;\n` }, [{ tag: "button", className: cls, name: "BlueLinkAction" }]);
  assert.equal(r.after, r.before);
  assert.doesNotMatch(r.read("Page.jsx"), /BlueLinkAction/);
});

// ---- reordering (spec.reorder) --------------------------------------------------------------------------------------
// The class attribute may come back in another order, never with another set of tokens.
const sortClasses = (html) => html.replace(/class="([^"]*)"/g, (_, c) => `class="${c.split(/\s+/).filter(Boolean).sort().join(" ")}"`);

test("with reordering an option split up by other classes is used, and the same tokens come back", () => {
  const cls = "text-white inline-flex bg-blue-600 items-center border border-transparent shadow-sm px-4 py-2";
  const r = run({ "Page.jsx": `export const view = <button className="${cls}">x</button>;\n` });
  assert.notEqual(r.after, r.before);
  assert.equal(sortClasses(r.after), sortClasses(r.before));
  assert.match(r.read("Page.jsx"), /<Button /);
});

test("the ordered cover still wins when it carries as many tokens as the reordered one", () => {
  const p = prim("Stack");
  const ordered = cover(p, "flex flex-col gap-2");
  const either = cover(p, "flex flex-col gap-2", { reorder: true });
  assert.deepEqual(either.seq, ordered.seq);
  assert.ok(!either.reordered);
});

test("a reordered cover keeps the unclaimed tokens in their written order", () => {
  const cls = "zz-one flex items-center yy-two flex-col gap-2 w-full";
  const c = coverSet(prim("Stack"), cls);
  assert.ok(c);
  assert.equal(c.rest, "zz-one yy-two");
  assert.deepEqual([...classesOf(prim("Stack"), c.seq).split(" ")].sort(), cls.split(" ").sort());
});

test("grids become ResponsiveGrid with columns and gaps per breakpoint, @container becomes ContainerBox", () => {
  const r = run({ "Page.jsx": `export const view = <div className="mt-2 grid grid-cols-1 gap-3 @[600px]:grid-cols-3 @[600px]:gap-4 custom mb-4"><section className="@container/side w-full"><ul className="grid grid-cols-1 @[1000px]:grid-cols-2 gap-6"><li>x</li></ul></section><div className="grid grid-cols-2 sm:grid-cols-3 gap-x-2 gap-y-[3px]">y</div></div>;\n` });
  assert.equal(sortClasses(r.after), sortClasses(r.before));
  const page = r.read("Page.jsx");
  assert.match(page, /<ResponsiveGrid columns=\{\{\s*base: 1,\s*"@600": 3\s*\}\} gap=\{\{\s*base: 3,\s*"@600": 4\s*\}\}/);
  assert.match(page, /<ResponsiveGrid as="ul" columns=\{\{\s*base: 1,\s*"@1000": 2\s*\}\} gap=\{6\}/);
  assert.match(page, /<ResponsiveGrid columns=\{\{\s*base: 2,\s*sm: 3\s*\}\} gapX=\{2\} gapY="\[3px\]"/);
  assert.match(page, /<ContainerBox as="section" name="side"/);
  assert.ok(r.exists("components/ui/ResponsiveGrid.jsx") && r.exists("components/ui/ContainerBox.jsx") && r.exists("components/ui/breakpoints.js"));
});

test("layoutOf refuses a grid it cannot write back exactly", () => {
  assert.equal(layoutOf("grid grid-cols-1 grid-cols-2"), null); // two base column counts
  assert.equal(layoutOf("md:grid grid-cols-2"), null); // no plain `grid`
  assert.deepEqual(layoutOf("grid grid-cols-[1fr_auto] gap-0.5").props, [["columns", "[1fr_auto]"], ["gap", "0.5"]]);
});

test("fixed tokens in a join helper call and a template move into props, the computed parts stay in order", () => {
  const r = run({
    "join.jsx": `export function joinClassNames(...a) { return a.filter(Boolean).join(" "); }\n`,
    "Page.jsx": `import { joinClassNames } from "./join.jsx";\nconst on = true, off = false, tone = "text-red-500";\nexport const view = <div><div className={joinClassNames("flex flex-col keep-me", on && "bg-x", off && "bg-y", "gap-2")}>a</div><div className={\`flex flex-col \${tone} w-\${on ? "1" : "2"} pre-\${tone}x odd\`}>b</div><div className={\`flex \${off}\`}>c</div></div>;\n`,
  });
  assert.equal(sortClasses(r.after), sortClasses(r.before));
  const page = r.read("Page.jsx");
  assert.match(page, /className=\{joinClassNames\("keep-me", on && "bg-x", off && "bg-y"\)\}/);
  assert.ok(page.includes("className={`${tone} w-${on ? \"1\" : \"2\"} pre-${tone}x odd`}"), page);
  assert.ok(page.includes("className={`${off}`}"), page);
  assert.equal(r.total.dynamic, 3);
});

test("a join helper that is not imported, a conditional and a spread keep the element as it is", () => {
  const files = {
    "Page.jsx": `const joinClassNames = (...a) => a.join(" "); const on = true, rest = { id: "x" };\nexport const view = <div><div className={joinClassNames("flex flex-col")}>a</div><div className={on ? "flex flex-col" : "block"}>b</div><div {...rest} className="flex flex-col">c</div></div>;\n`,
  };
  const r = run(files);
  assert.equal(r.after, r.before);
  assert.equal(r.read("Page.jsx").includes("Stack"), false);
});

test("an attribute named like an axis keeps that primitive off the element", () => {
  const r = run({ "Page.jsx": `export const view = <div hidden className="hidden flex flex-col">x</div>;\n` });
  assert.equal(sortClasses(r.after), sortClasses(r.before));
  assert.ok(r.after.includes("hidden=\"\""));
  assert.doesNotMatch(r.read("Page.jsx"), /<Stack[^>]*\bhidden\b[^>]*className/);
});
