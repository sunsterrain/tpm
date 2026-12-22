#!/usr/bin/env node
// Shared SVG pieces. Icons repeat the same <svg> boilerplate and, in the stroked ones, the same five path attributes.
// An <svg> that carries the standard namespace becomes <SvgIcon> (the component adds the namespace), and a stroked
// <path> becomes <StrokePath> (the component supplies fill, round caps and joins, and the 1.5 width). Anything the
// element wrote differently stays an attribute on the call, and a spread still comes last, so the rendered element
// keeps its meaning. Elements with a spread on a path, or whose name is already taken in the file, are left alone.
//
//   node scripts/svg-icons.mjs <modules dir>
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import generate from "@babel/generator";
import * as t from "@babel/types";

const traverse = traverseModule.default || traverseModule;
const gen = generate.default || generate;
const COMPONENT_DIR = "components";
const UI_DIR = "ui";
const NS = "http://www.w3.org/2000/svg";
export const STROKE_DEFAULTS = { fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5" };

export const SVG_ICON_SOURCE = `// The standard SVG wrapper: every icon names its own size and view box, the namespace lives here.
export function SvgIcon(props) {
  return <svg xmlns="${NS}" {...props} />;
}
`;
export const STROKE_PATH_SOURCE = `// A stroked outline path: no fill, current colour, round caps and joins, 1.5 wide. Props given at the call win.
export function StrokePath(props) {
  return (
    <path
      fill="${STROKE_DEFAULTS.fill}"
      stroke="${STROKE_DEFAULTS.stroke}"
      strokeLinecap="${STROKE_DEFAULTS.strokeLinecap}"
      strokeLinejoin="${STROKE_DEFAULTS.strokeLinejoin}"
      strokeWidth="${STROKE_DEFAULTS.strokeWidth}"
      {...props}
    />
  );
}
`;

const attrName = (a) => (t.isJSXAttribute(a) && t.isJSXIdentifier(a.name) ? a.name.name : null);
const strValue = (a) => {
  const v = a.value;
  if (t.isStringLiteral(v)) return v.value;
  if (t.isJSXExpressionContainer(v) && t.isStringLiteral(v.expression)) return v.expression.value;
  return null;
};
const find = (open, name) => open.attributes.find((a) => attrName(a) === name);

export function svgIconise(code, relFile, used = new Set()) {
  const stats = { svgs: 0, paths: 0 };
  if (!/<svg\b|<path\b/.test(code)) return { code, stats };
  const ast = parse(code, { sourceType: "module", plugins: ["jsx"] });
  const imports = new Set();
  const rename = (p, name) => {
    p.node.openingElement.name = t.jsxIdentifier(name);
    if (p.node.closingElement) p.node.closingElement.name = t.jsxIdentifier(name);
    imports.add(name);
  };
  const free = (p, name) => !(p.scope.hasBinding(name) || p.scope.hasGlobal(name) || p.scope.hasReference(name)) || imports.has(name);
  traverse(ast, {
    JSXElement(p) {
      const open = p.node.openingElement;
      if (!t.isJSXIdentifier(open.name)) return;
      if (open.name.name === "svg") {
        const ns = find(open, "xmlns");
        if (!ns || strValue(ns) !== NS || !find(open, "viewBox") || !free(p, "SvgIcon")) return;
        open.attributes = open.attributes.filter((a) => a !== ns);
        rename(p, "SvgIcon");
        stats.svgs++;
      } else if (open.name.name === "path") {
        if (open.attributes.some((a) => !t.isJSXAttribute(a) || !t.isJSXIdentifier(a.name))) return;
        if (!find(open, "d") || !find(open, "stroke") || !free(p, "StrokePath")) return;
        const same = (n) => { const a = find(open, n); return a && strValue(a) === STROKE_DEFAULTS[n]; };
        if (!["fill", "strokeLinecap", "strokeLinejoin", "strokeWidth"].every(same)) return;
        const drop = new Set(["fill", "strokeLinecap", "strokeLinejoin", "strokeWidth"]);
        if (same("stroke")) drop.add("stroke");
        open.attributes = open.attributes.filter((a) => !drop.has(attrName(a)));
        rename(p, "StrokePath");
        stats.paths++;
      }
    },
  });
  if (!imports.size) return { code, stats };
  const fileDir = path.posix.dirname(relFile);
  const decls = [...imports].sort().map((name) => {
    used.add(name);
    let from = path.posix.relative(fileDir, `${COMPONENT_DIR}/${UI_DIR}/${name}.jsx`);
    if (!from.startsWith(".")) from = "./" + from;
    return t.importDeclaration([t.importSpecifier(t.identifier(name), t.identifier(name))], t.stringLiteral(from));
  });
  const body = ast.program.body;
  let at = 0;
  body.forEach((n, i) => { if (t.isImportDeclaration(n)) at = i + 1; });
  body.splice(at, 0, ...decls);
  return { code: gen(ast, { jsescOption: { minimal: true } }).code + "\n", stats };
}

function jsxFiles(dir, rel = "") {
  return fs.readdirSync(path.join(dir, rel), { withFileTypes: true }).flatMap((e) => {
    const r = rel ? `${rel}/${e.name}` : e.name;
    return e.isDirectory() ? jsxFiles(dir, r) : e.name.endsWith(".jsx") ? [r] : [];
  });
}

export function svgIconsDir(dir) {
  const total = { files: 0, svgs: 0, paths: 0 };
  const used = new Set();
  for (const rel of jsxFiles(dir)) {
    if (rel.startsWith(`${COMPONENT_DIR}/${UI_DIR}/`)) continue;
    const file = path.join(dir, rel);
    const before = fs.readFileSync(file, "utf8");
    const { code, stats } = svgIconise(before, rel, used);
    if (code === before) continue;
    fs.writeFileSync(file, code);
    total.files++;
    total.svgs += stats.svgs;
    total.paths += stats.paths;
  }
  const target = path.join(dir, COMPONENT_DIR, UI_DIR);
  fs.mkdirSync(target, { recursive: true });
  if (used.has("SvgIcon")) fs.writeFileSync(path.join(target, "SvgIcon.jsx"), SVG_ICON_SOURCE);
  if (used.has("StrokePath")) fs.writeFileSync(path.join(target, "StrokePath.jsx"), STROKE_PATH_SOURCE);
  return total;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) console.log("svg-icons:", JSON.stringify(svgIconsDir(process.argv[2])));
