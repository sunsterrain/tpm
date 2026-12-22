import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { presetsFile } from "../scripts/presets.mjs";
import { classComponentsFile, componentSource, CLASS_COMPONENTS } from "../scripts/class-components.mjs";
import { createResolver, localCallsFile } from "../scripts/local-calls.mjs";

const TEXT = 'import { Text } from "../components/ui/Text.jsx";\n';
const STYLES = 'import { MUTED_TEXT_CLASS, LINK_BUTTON_CLASS } from "../ui/AccountFormStyles.jsx";\nimport { joinClassNames } from "../ChatUtilities.jsx";\n';

test("presets: a heading becomes Heading and keeps its other props", () => {
  const { code } = presetsFile(TEXT + 'export const A = () => <Text as="h3" mt="6" id="x">t</Text>;\n', "a/A.jsx");
  assert.match(code, /<Heading level=\{3\} mt="6" id="x">t<\/Heading>/);
  assert.match(code, /import \{ Heading \} from "\.\.\/components\/ui\/Heading\.jsx"/);
  assert.doesNotMatch(code, /Text\.jsx/);
});

test("presets: spreads, foreign Text and taken names are left alone", () => {
  for (const src of [
    TEXT + 'export const A = (p) => <Text as="h3" {...p}>t</Text>;\n',
    'import { Text } from "other";\nexport const A = () => <Text as="h3">t</Text>;\n',
    TEXT + 'const Heading = 1;\nexport const A = () => <Text as="h3">{Heading}</Text>;\n',
  ]) assert.equal(presetsFile(src, "a/A.jsx").code, src);
});

test("presets: conditional arms keep sharing one component type", () => {
  const src = TEXT + 'export const A = ({ x }) => (x ? <Text as="h3">a</Text> : <Text as="span" id="q">b</Text>);\n';
  const { code } = presetsFile(src, "a/A.jsx");
  const names = [...code.matchAll(/<([A-Z]\w+)/g)].map((m) => m[1]);
  assert.equal(new Set(names).size, 1);
});

test("class-components: the element, extra classes and imports carry over", () => {
  const { code } = classComponentsFile(STYLES + 'export const A = () => <div><p id="a" className={MUTED_TEXT_CLASS}>t</p><button className={joinClassNames("py-1", LINK_BUTTON_CLASS)} /></div>;\n', "a/A.jsx");
  assert.match(code, /<MutedText as="p" id="a">t<\/MutedText>/);
  assert.match(code, /<TextLinkButton className="py-1" \/>/);
  assert.match(code, /import "\.\.\/ChatUtilities\.jsx"/);
  assert.doesNotMatch(code, /AccountFormStyles/);
});

test("class-components: spreads and mismatched alternatives are left alone", () => {
  for (const body of ["(p) => <p className={MUTED_TEXT_CLASS} {...p} />", '({ x }) => (x ? <p className={MUTED_TEXT_CLASS} /> : <p className="z" />)']) {
    const src = STYLES + `export const A = ${body};\n`;
    assert.equal(classComponentsFile(src, "a/A.jsx").code, src);
  }
});

test("class-components: a component with several tags takes `as`, a single-tag one does not", () => {
  assert.match(componentSource("MUTED_TEXT_CLASS", CLASS_COMPONENTS.MUTED_TEXT_CLASS), /as: Tag = "div"/);
  assert.doesNotMatch(componentSource("INLINE_LINK_CLASS", CLASS_COMPONENTS.INLINE_LINK_CLASS), /Tag/);
});

test("local-calls: only members proven not to read `this` lose the detached form", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "local-calls-"));
  fs.writeFileSync(path.join(dir, "Api.js"), `import dep from "pkg";
function plain(x) { return function () { return this; }; }
const Api = { plain, arrow: (x) => x, bad() { return this; }, get lazy() { return plain; }, dep, swapped: plain };
Api.swapped = 1;
export default Api;
`);
  const src = 'import Api from "./Api.js";\nexport const r = ["plain", (0, Api.plain)(1), (0, Api.arrow)(1), (0, Api.lazy)(1), (0, Api.bad)(1), (0, Api.dep)(1), (0, Api.swapped)(1), (0, Api.none)(1)];\n';
  const { code, stats } = localCallsFile(src, "A.js", createResolver(dir));
  assert.equal(stats.calls, 3);
  assert.deepEqual(stats.left, ["Api.bad", "Api.dep", "Api.swapped", "Api.none"]);
  assert.match(code, /[^,] ?Api\.lazy\(1\)/);
  const alias = 'import Api from "./Api.js";\nvar B = Api;\nlet C = Api;\nC = {};\nexport const r = [(0, B.plain)(1), (0, C.plain)(1)];\n';
  const second = localCallsFile(alias, "A.js", createResolver(dir));
  assert.equal(second.stats.calls, 1);
  assert.deepEqual(second.stats.left, ["C.plain"]);
  fs.rmSync(dir, { recursive: true });
});
