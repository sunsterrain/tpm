import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { shapeFile, shapesDir } from "../scripts/shapes.mjs";

const squash = (s) => s.replace(/\s+/g, " ");
const IMPORTS = `import { FIELD_LABEL_CLASS, MUTED_TEXT_CLASS } from "../ui/AccountFormStyles.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
import { GrayCaptionBlock } from "../components/common/GrayCaptionBlock.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
`;
const run = (body, rel = "Parts/A.jsx") => shapeFile(IMPORTS + body, rel);

test("a label over a muted hint becomes FieldHeading with the id and htmlFor kept", () => {
  const { code, stats } = run(`export const A = ({ id }) => <div>
    <label data-element-id="x" className={FIELD_LABEL_CLASS} htmlFor={id}><Trans id="a" /></label>
    <Stack mt="1" className={joinClassNames(MUTED_TEXT_CLASS)}><Trans id="b" /></Stack>
  </div>;`);
  assert.equal(stats.FieldHeading, 1);
  assert.match(squash(code), /<FieldHeading data-element-id="x" htmlFor=\{id\} label=\{<Trans id="a" \/>\} hint=\{<Trans id="b" \/>\} \/>/);
  assert.match(code, /import \{ FieldHeading \} from "\.\.\/components\/common\/FieldHeading\.jsx";/);
});

test("several label children are passed as one fragment, so the text nodes stay the same", () => {
  const { code } = run(`export const A = () => <div><label className={FIELD_LABEL_CLASS}><Trans id="a" />{" *"}</label><Stack mt="1" className={joinClassNames(MUTED_TEXT_CLASS)}>hi</Stack></div>;`);
  assert.match(squash(code), /label=\{<><Trans id="a" \/>\{" \*"\}<\/>\}/);
  assert.match(squash(code), /hint=\{<>hi<\/>\}/);
});

test("FieldHeading is not used when an attribute, the class source or the order differs", () => {
  assert.equal(run(`const A = () => <div className="x"><label className={FIELD_LABEL_CLASS}>a</label><Stack mt="1" className={joinClassNames(MUTED_TEXT_CLASS)}>b</Stack></div>;`).stats.FieldHeading, 0);
  assert.equal(run(`const A = () => <div><label className={FIELD_LABEL_CLASS} id="q">a</label><Stack mt="1" className={joinClassNames(MUTED_TEXT_CLASS)}>b</Stack></div>;`).stats.FieldHeading, 0);
  assert.equal(run(`const A = () => <div><label htmlFor="q" className={FIELD_LABEL_CLASS}>a</label><Stack mt="1" className={joinClassNames(MUTED_TEXT_CLASS)}>b</Stack></div>;`).stats.FieldHeading, 0);
  assert.equal(run(`const A = () => <div><label className={FIELD_LABEL_CLASS}>a</label><Stack mt="2" className={joinClassNames(MUTED_TEXT_CLASS)}>b</Stack></div>;`).stats.FieldHeading, 0);
  const local = shapeFile(`const FIELD_LABEL_CLASS = "x"; import { MUTED_TEXT_CLASS } from "../ui/AccountFormStyles.jsx"; import { joinClassNames } from "../ChatUtilities.jsx"; import { Stack } from "../components/ui/Stack.jsx";
    const A = () => <div><label className={FIELD_LABEL_CLASS}>a</label><Stack mt="1" className={joinClassNames(MUTED_TEXT_CLASS)}>b</Stack></div>;`, "Parts/A.jsx");
  assert.equal(local.stats.FieldHeading, 0);
});

test("a label ending in a red star becomes RequiredLabel and keeps its attributes", () => {
  const { code, stats } = run(`const A = () => <label className={cls} htmlFor="n"><Trans id="a" /> <Text tone="error">*</Text></label>;`);
  assert.equal(stats.RequiredLabel, 1);
  assert.match(squash(code), /<RequiredLabel className=\{cls\} htmlFor="n"><Trans id="a" \/><\/RequiredLabel>/);
  assert.match(code, /^import "\.\.\/components\/ui\/Text\.jsx";$/m, "the emptied import stays as a bare import");
  const space = run(`const A = () => <label><Trans id="a" />{" "}<Text tone="error">*</Text></label>;`);
  assert.equal(space.stats.RequiredLabel, 1);
});

test("a star without the space, with other props or with a spread label is left alone", () => {
  assert.equal(run(`const A = () => <label><Trans id="a" /><Text tone="error">*</Text></label>;`).stats.RequiredLabel, 0);
  assert.equal(run(`const A = () => <label><Trans id="a" /> <Text tone="error" scale="sm">*</Text></label>;`).stats.RequiredLabel, 0);
  assert.equal(run(`const A = (p) => <label {...p}><Trans id="a" /> <Text tone="error">*</Text></label>;`).stats.RequiredLabel, 0);
});

test("a medium heading over a grey caption becomes CaptionedHeading", () => {
  const { code, stats } = run(`const A = () => <div><Stack data-element-id="d" weight="medium"><Trans id="a" /></Stack><GrayCaptionBlock><Trans id="b" /></GrayCaptionBlock></div>;`);
  assert.equal(stats.CaptionedHeading, 1);
  assert.match(squash(code), /<CaptionedHeading data-element-id="d" title=\{<Trans id="a" \/>\} caption=\{<Trans id="b" \/>\} \/>/);
  assert.equal(run(`const A = () => <div><Stack weight="bold"><Trans id="a" /></Stack><GrayCaptionBlock>b</GrayCaptionBlock></div>;`).stats.CaptionedHeading, 0);
  assert.equal(run(`const A = () => <div><Stack weight="medium">a</Stack><GrayCaptionBlock id="x">b</GrayCaptionBlock></div>;`).stats.CaptionedHeading, 0);
});

test("a sort chevron becomes SortIndicator with the conditions in their original order", () => {
  const { code, stats } = run(`const A = ({ s }) => <span className={joinClassNames("flex-none", s.by === "x" && s.order ? "text-slate-600 dark:text-slate-300" : "invisible", s.order === "asc" ? "-scale-y-100" : "")}><ChevronDownIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /></span>;`);
  assert.equal(stats.SortIndicator, 1);
  assert.match(squash(code), /<SortIndicator className="flex-none" active=\{s\.by === "x" && s\.order\} inactiveClassName="invisible" ascending=\{s\.order === "asc"\} \/>/);
  assert.match(code, /^import "\.\.\/icons\/ChevronDownIcon\.jsx";$/m);
  assert.match(code, /^import \{ FIELD_LABEL_CLASS, MUTED_TEXT_CLASS \} from/m, "untouched imports stay");
  assert.equal(run(`const A = ({ s }) => <span className={joinClassNames("f", s ? "text-red-600" : "invisible", s ? "-scale-y-100" : "")}><ChevronDownIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /></span>;`).stats.SortIndicator, 0);
  assert.equal(run(`const A = ({ s }) => <span className={joinClassNames("f", s ? "text-slate-600 dark:text-slate-300" : "invisible", s ? "-scale-y-100" : "")}><ChevronDownIcon className="h-4 w-4" aria-hidden="true" /></span>;`).stats.SortIndicator, 0);
});

test("an import that is still used elsewhere is kept", () => {
  const { code } = run(`const A = ({ s }) => <><span className={joinClassNames("f", s ? "text-slate-600 dark:text-slate-300" : "i", s ? "-scale-y-100" : "")}><ChevronDownIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /></span><ChevronDownIcon /></>;`);
  assert.match(code, /import \{ ChevronDownIcon \} from "\.\.\/icons\/ChevronDownIcon\.jsx";/);
  assert.match(code, /^import "\.\.\/ChatUtilities\.jsx";$/m, "joinClassNames had no other use, so its import is left bare");
});

test("a component name already bound in the file is not shadowed", () => {
  const { stats } = run(`const SortIndicator = 1; const A = ({ s }) => <span className={joinClassNames("f", s ? "text-slate-600 dark:text-slate-300" : "i", s ? "-scale-y-100" : "")}><ChevronDownIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /></span>;`);
  assert.equal(stats.SortIndicator, 0);
});

test("the directory pass writes only the components it used and skips the component folder", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "shapes-"));
  fs.mkdirSync(path.join(dir, "Parts/deep"), { recursive: true });
  fs.writeFileSync(path.join(dir, "Parts/deep/B.jsx"), `import { Text } from "../../components/ui/Text.jsx";\nexport const B = () => <label><b>a</b> <Text tone="error">*</Text></label>;\n`);
  const total = shapesDir(dir);
  assert.equal(total.RequiredLabel, 1);
  assert.deepEqual(fs.readdirSync(path.join(dir, "components/common")), ["RequiredLabel.jsx"]);
  assert.match(fs.readFileSync(path.join(dir, "Parts/deep/B.jsx"), "utf8"), /from "\.\.\/\.\.\/components\/common\/RequiredLabel\.jsx"/);
  assert.throws(() => shapesDir(dir), /already exists/);
});
