// Regression tests for the "(0 , undefinedBinding9.BU) is not a function" bug:
// ChatUtilities members must be renamed by binding (what the object really is),
// never by the spelling of the alias that holds it.
import test from "node:test";
import assert from "node:assert/strict";
import { parse } from "@babel/parser";
import traverse from "@babel/traverse";
import generator from "@babel/generator";
import { renameUtilityMembers, holdsUtilities, aliasedModule, pascal } from "../scripts/utility-aliases.mjs";

const walk = traverse.default;
const names = { BU: "getMessageText", kk: "resolveApiOrigin", q9: "resourceTypes", mC: "uploadChatFile" };
const IMP = 'import { ChatUtilitiesApi } from "./utilities/ChatUtilities.jsx";\n';
const ast = (code) => parse(code, { sourceType: "module", plugins: ["jsx"] });
function run(code, base = "Consumer") {
  const tree = ast(code);
  const stats = renameUtilityMembers(tree, base, names);
  return { code: generator.default(tree, { comments: false }).code, stats };
}

test("direct import: member, optional and string-computed accesses are renamed", () => {
  const { code, stats } = run(IMP + 'f((0, ChatUtilitiesApi.BU)(x), ChatUtilitiesApi?.kk, ChatUtilitiesApi["q9"].BLOB);');
  assert.match(code, /ChatUtilitiesApi\.getMessageText/);
  assert.match(code, /ChatUtilitiesApi\?\.resolveApiOrigin/);
  assert.match(code, /ChatUtilitiesApi\["resourceTypes"\]\.BLOB/);
  assert.deepEqual(stats, { member: 1, optional: 1, computed: 1, destructured: 0 });
});

test("the (0, fn)(...) call pattern is kept, only the property changes", () => {
  const { code } = run(IMP + "var undefinedBinding9 = ChatUtilitiesApi;\nl = (0, undefinedBinding9.BU)(s?.content);");
  assert.match(code, /\(0, undefinedBinding9\.getMessageText\)\(s\?\.content\)/);
});

test("indirect and multi-level aliases with arbitrary spelling are followed", () => {
  const { code } = run(IMP + "var a = ChatUtilitiesApi;\nvar zz = a;\nvar Whatever3 = zz;\nWhatever3.kk(); zz.mC(); a.q9.BLOB;");
  assert.match(code, /Whatever3\.resolveApiOrigin\(\)/);
  assert.match(code, /zz\.uploadChatFile\(\)/);
  assert.match(code, /a\.resourceTypes\.BLOB/);
});

test("aliases declared inside a function are followed through scope", () => {
  const { code } = run(IMP + "function f() { const u = ChatUtilitiesApi; return u.BU(1); }");
  assert.match(code, /u\.getMessageText\(1\)/);
});

test("destructuring keeps the local name and renames the key", () => {
  const { code, stats } = run(IMP + "const { BU, kk: origin } = ChatUtilitiesApi;\nlet q; ({ q9: q } = ChatUtilitiesApi);");
  assert.match(code, /getMessageText: BU/);
  assert.match(code, /resolveApiOrigin: origin/);
  assert.match(code, /resourceTypes: q/);
  assert.equal(stats.destructured, 3);
});

test("a shadowing local with the same name is not touched", () => {
  const { code } = run(IMP + "var a = ChatUtilitiesApi;\nfunction g(a) { return a.BU; }\nfunction h() { const ChatUtilitiesApi = other; return ChatUtilitiesApi.kk; }\na.BU;");
  assert.match(code, /function g\(a\) \{\s*return a\.BU;/);
  assert.match(code, /return ChatUtilitiesApi\.kk;/);
  assert.match(code, /\na\.getMessageText;/);
});

test("names that merely look like the table are not renamed", () => {
  const { code } = run('import { ChatUtilitiesApi } from "./other/NotUtilities.jsx";\nvar ChatUtilitiesApiBinding = somethingElse;\nChatUtilitiesApi.BU; ChatUtilitiesApiBinding.kk;');
  assert.match(code, /ChatUtilitiesApi\.BU;/);
  assert.match(code, /ChatUtilitiesApiBinding\.kk;/);
});

test("reassigned aliases are skipped because their value is unknown", () => {
  const { code } = run(IMP + "var a = ChatUtilitiesApi;\nif (c) a = other;\na.BU;");
  assert.match(code, /a\.BU;/);
});

test("alias cycles terminate and rename nothing", () => {
  const { code } = run("var a = b;\nvar b = a;\na.BU; b.kk;");
  assert.match(code, /a\.BU;\s*b\.kk;/);
});

test("dynamic computed keys and unknown keys are left alone", () => {
  const { code } = run(IMP + "ChatUtilitiesApi[k]; ChatUtilitiesApi.il; ChatUtilitiesApi.W;");
  assert.match(code, /ChatUtilitiesApi\[k\];\s*ChatUtilitiesApi\.il;\s*ChatUtilitiesApi\.W;/);
});

test("inside ChatUtilities the module-level table binding is recognised", () => {
  const { code } = run("var ChatUtilitiesApi = {};\nChatUtilitiesApi = { get BU() { return x; } };\nconst y = ChatUtilitiesApi; y.BU;", "ChatUtilities");
  assert.match(code, /y\.getMessageText;/);
});

test("holdsUtilities is false for unrelated bindings", () => {
  const tree = ast("var q = 1; q;");
  let b;
  walk(tree, { Program(p) { b = p.scope.getBinding("q"); } });
  assert.equal(holdsUtilities(b, "X"), false);
  assert.equal(holdsUtilities(undefined, "X"), false);
});

test("pascal never produces the string 'undefined'", () => {
  assert.equal(pascal(""), "");
  assert.equal(pascal("  "), "");
  assert.equal(pascal("react-dom"), "ReactDom");
  assert.equal(("" + pascal("")).includes("undefined"), false);
});

test("aliasedModule follows Turbopack duplicate aliases to the real dep id", () => {
  const tree = ast("var dep357287 = r(357287);\nvar module357287 = dep357287;\nvar module3572872 = module357287;\nvar module3572873 = module3572872;\nvar module9 = other;\nvar module77 = dep1; module77 = dep2;");
  let res = {};
  walk(tree, {
    Program(p) {
      const main = p.scope, g = (n) => aliasedModule(main, main.getBinding(n));
      res = { a: g("module357287"), b: g("module3572872"), c: g("module3572873"), other: g("module9"), reassigned: g("module77") };
    },
  });
  assert.deepEqual(res, { a: "357287", b: "357287", c: "357287", other: undefined, reassigned: undefined });
});
