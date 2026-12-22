import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { svgIconise, svgIconsDir } from "../scripts/svg-icons.mjs";

const NS = "http://www.w3.org/2000/svg";
const run = (src, rel = "Icons/A.jsx") => svgIconise(src, rel);
const squash = (s) => s.replace(/\s+/g, " ");

test("an svg with the standard namespace becomes SvgIcon and keeps its other attributes in order", () => {
  const { code, stats } = run(`export const A = ({ className, ...rest }) => <svg className={className} width="18px" viewBox="0 0 18 18" xmlns="${NS}" {...rest}><g /></svg>;`);
  assert.equal(stats.svgs, 1);
  assert.match(squash(code), /<SvgIcon className=\{className\} width="18px" viewBox="0 0 18 18" \{\.\.\.rest\}><g \/><\/SvgIcon>/);
  assert.match(code, /import \{ SvgIcon \} from "\.\.\/components\/ui\/SvgIcon\.jsx";/);
});

test("an svg without the namespace or the view box is left alone", () => {
  assert.equal(run(`const A = () => <svg viewBox="0 0 1 1" />;`).stats.svgs, 0);
  assert.equal(run(`const A = () => <svg xmlns="${NS}" />;`).stats.svgs, 0);
  assert.equal(run(`const A = () => <svg xmlns="http://other" viewBox="0 0 1 1" />;`).stats.svgs, 0);
});

test("a stroked path keeps only what differs from the defaults", () => {
  const { code, stats } = run(`const A = () => <path d="M0" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />;`);
  assert.equal(stats.paths, 1);
  assert.match(squash(code), /<StrokePath d="M0" \/>/);
  const b = run(`const A = ({ c }) => <path d="M0" fill="none" stroke={c} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />;`);
  assert.match(squash(b.code), /<StrokePath d="M0" stroke=\{c\} \/>/);
});

test("paths with a different width, a spread, or no stroke stay as they are", () => {
  assert.equal(run(`const A = () => <path d="M0" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />;`).stats.paths, 0);
  assert.equal(run(`const A = (p) => <path d="M0" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" {...p} />;`).stats.paths, 0);
  assert.equal(run(`const A = () => <path d="M0" fill="currentColor" />;`).stats.paths, 0);
});

test("a name already used in the file is not shadowed", () => {
  const { stats } = run(`const SvgIcon = 1; const A = () => <svg xmlns="${NS}" viewBox="0 0 1 1" />;`);
  assert.equal(stats.svgs, 0);
});

test("the directory pass writes only the components it used, with import paths relative to each file", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "svgi-"));
  fs.mkdirSync(path.join(dir, "Deep/er"), { recursive: true });
  fs.writeFileSync(path.join(dir, "Deep/er/B.jsx"), `export const B = () => <svg xmlns="${NS}" viewBox="0 0 1 1" />;\n`);
  const total = svgIconsDir(dir);
  assert.equal(total.svgs, 1);
  assert.deepEqual(fs.readdirSync(path.join(dir, "components/ui")), ["SvgIcon.jsx"]);
  assert.match(fs.readFileSync(path.join(dir, "Deep/er/B.jsx"), "utf8"), /from "\.\.\/\.\.\/components\/ui\/SvgIcon\.jsx"/);
});
