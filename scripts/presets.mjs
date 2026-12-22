#!/usr/bin/env node
// Names for what a primitive is used as.
//
// The components pass turns every styled element into one of a few primitives with styling options, so a dialog title
// reads `<Text as="h2" layout="center" scale="xl" weight="semibold">`. That is accurate but says nothing about its
// role. This pass replaces the recurring option sets with small components named after the role (`<DialogHeading>`,
// `<Row gap="2">`, `<ActionButton>`), each written on top of the same primitive.
//
// A rule in RULES matches an element when every `fixed` option is there with that exact static value and every
// `defaults` option is there as a static string. Fixed options move into the component; an option equal to its default
// is dropped at the call site, any other value stays as a parameter. Everything else (handlers, spacing, className,
// data attributes, dynamic options that are not defaults) is passed through, so the element gets the same tag, the
// same attributes and the same set of classes. Class ORDER in the attribute can differ, which CSS ignores.
//
// Left alone: elements with a spread (it could set an option), and alternatives at one position (both arms of a
// conditional, or several returns of one function) that would stop sharing a component, because React would then
// remount instead of update.
//
//   node scripts/presets.mjs <modules dir>
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import generate from "@babel/generator";
import * as t from "@babel/types";

const traverse = traverseModule.default || traverseModule;
const gen = generate.default || generate;

// First match wins. `oneOf` limits an option to some values, `absent` names the value written when an option is missing.
export const RULES = [
  { name: "ScreenReaderText", of: "Text", fixed: { srOnly: true }, doc: "Text that only screen readers announce." },
  { name: "HighlightedText", of: "Text", fixed: { tone: "highlight" }, doc: "Text on a yellow marker background." },
  { name: "DialogHeading", of: "Text", fixed: { as: "h2", layout: "center" }, defaults: { scale: "xl", weight: "semibold" }, doc: "The centred title of a dialog or full-page notice." },
  { name: "Heading", of: "Text", level: true, doc: "A section heading; `level` picks h1 to h6." },
  { name: "ErrorMessage", of: "Text", fixed: { as: "p", tone: "error" }, defaults: { scale: "sm" }, doc: "A paragraph that reports an error." },
  { name: "Paragraph", of: "Text", fixed: { as: "p" }, doc: "A paragraph; `scale`, `tone` and `weight` set its look." },
  { name: "InlineRow", of: "Text", fixed: { layout: "row" }, bare: ["as"], doc: "Inline content laid out in a vertically centred row." },
  { name: "Panel", of: "Stack", fixed: { surface: "panel" }, doc: "A rounded, lightly tinted box that groups related settings." },
  { name: "CenteredActions", of: "Stack", fixed: { textAlign: "center", layout: "row", align: "center", justify: "center" }, doc: "A centred row of buttons or links, usually at the end of a dialog." },
  { name: "CenteredRow", of: "Stack", fixed: { layout: "row", align: "center", justify: "center" }, doc: "A row centred both ways." },
  { name: "SplitRow", of: "Stack", fixed: { layout: "row", justify: "between" }, defaults: { align: "center" }, absent: { align: "none" }, doc: "A row that pushes its children to opposite ends." },
  { name: "Row", of: "Stack", fixed: { layout: "row" }, defaults: { align: "center" }, absent: { align: "none" }, doc: "A row, vertically centred unless `align` says otherwise (`none` sets no alignment class)." },
  { name: "WrappingRow", of: "Stack", fixed: { layout: "wrap" }, doc: "A row that wraps onto more lines." },
  { name: "Column", of: "Stack", fixed: { layout: "column" }, doc: "A flex column." },
  { name: "LinkButton", of: "Button", oneOf: { variant: /^link/ }, defaults: { variant: "link" }, doc: "A button that looks like a link." },
  { name: "ActionButton", of: "Button", fixed: { focusRing: true, layout: "inlineRow", rounded: "md", weight: "medium" }, defaults: { variant: "primary", scale: "sm", padding: "md" }, doc: "The standard form and dialog button; `variant` picks primary, danger, success or the neutral `field`." },
  { name: "PillButton", of: "Button", fixed: { rounded: "full", scale: "sm", weight: "semibold" }, defaults: { variant: "outline", padding: "tight" }, doc: "A small fully rounded button." },
  { name: "MenuItemButton", of: "Button", fixed: { fullWidth: true }, oneOf: { variant: /^menu/ }, defaults: { variant: "menu" }, doc: "A full-width entry of a menu; `menuDanger` is the destructive one." },
  { name: "GlassMenuButton", of: "Button", fixed: { variant: "glass", fullWidth: true, align: "start", cursor: "default", rounded: "md", padding: "md", transition: "colors" }, defaults: { layout: "rowStart" }, doc: "A full-width translucent entry on a dark menu." },
  { name: "IconButton", of: "Button", oneOf: { padding: /^icon/ }, defaults: { padding: "iconMd" }, doc: "A button that holds only an icon." },
  { name: "SelectField", of: "Field", fixed: { as: "select" }, doc: "A drop-down list." },
  { name: "TextAreaField", of: "Field", fixed: { as: "textarea" }, doc: "A multi-line text field." },
  { name: "RangeSlider", of: "Field", fixed: { scale: "slider", variant: "filled", rounded: "lg" }, oneOf: { type: /^range$/ }, doc: "A horizontal slider." },
];

const PRIMITIVES = new Set(RULES.map((r) => r.of));
const UI = "components/ui";

// prop name -> static string, `true` for a bare flag, or undefined when dynamic; null when there is a spread.
function staticProps(opening) {
  const out = new Map();
  for (const a of opening.attributes) {
    if (!t.isJSXAttribute(a)) return null;
    if (!t.isJSXIdentifier(a.name)) continue;
    const v = a.value;
    out.set(a.name.name, v === null ? true : t.isStringLiteral(v) ? v.value : undefined);
  }
  return out;
}

export function matchRule(prim, props) {
  for (const r of RULES) {
    if (r.of !== prim) continue;
    if (r.level && !/^h[1-6]$/.test(props.get("as") ?? "")) continue;
    if (r.level && props.has("level")) continue;
    if (Object.entries(r.fixed || {}).some(([k, v]) => props.get(k) !== v)) continue;
    if ((r.bare || []).some((k) => props.has(k))) continue;
    if (Object.entries(r.oneOf || {}).some(([k, re]) => typeof props.get(k) !== "string" || !re.test(props.get(k)))) continue;
    const ok = Object.keys(r.defaults || {}).every((k) => (props.has(k) ? typeof props.get(k) === "string" : r.absent && k in r.absent));
    if (ok) return r;
  }
  return null;
}

export function componentSource(rule) {
  const quote = (k, v) => (v === true ? k : `${k}=${JSON.stringify(v)}`);
  const defaults = Object.entries(rule.defaults || {});
  const params = [...(rule.level ? ["level = 2"] : []), ...defaults.map(([k, v]) => `${k} = ${JSON.stringify(v)}`), "...props"];
  const attrs = [...(rule.level ? ['as={"h" + level}'] : []), ...Object.entries(rule.fixed || {}).map(([k, v]) => quote(k, v)), ...defaults.map(([k]) => `${k}={${k}}`), "{...props}"];
  const arg = params.length === 1 ? "props" : `{ ${params.join(", ")} }`;
  return `import { ${rule.of} } from "./${rule.of}.jsx";\n\n// ${rule.doc}\n// Every other prop goes to ${rule.of}.\nexport function ${rule.name}(${arg}) {\n  return <${rule.of} ${attrs.join(" ")} />;\n}\n`;
}

// JSX elements that an expression can evaluate to, through conditionals and `&&`.
export function alternatives(node, out = []) {
  if (t.isJSXElement(node)) out.push(node);
  else if (t.isConditionalExpression(node)) [node.consequent, node.alternate].forEach((n) => alternatives(n, out));
  else if (t.isLogicalExpression(node)) [node.left, node.right].forEach((n) => alternatives(n, out));
  return out;
}

export function presetsFile(code, rel) {
  const ast = parse(code, { sourceType: "module", plugins: ["jsx"] });
  const stats = {};
  const plan = new Map(); // element -> rule
  const primOf = new Map(); // element -> primitive name
  const groups = [];
  const decls = new Map(); // primitive -> import declaration
  const dir = path.posix.dirname(rel);
  let program;
  traverse(ast, {
    Program: (p) => void (program = p),
    JSXElement(p) {
      const name = p.node.openingElement.name;
      if (!t.isJSXIdentifier(name) || !PRIMITIVES.has(name.name)) return;
      const b = p.scope.getBinding(name.name);
      if (!b || !t.isImportSpecifier(b.path.node)) return;
      const src = b.path.parent.source.value;
      if (path.posix.join(dir, src) !== `${UI}/${name.name}.jsx`) return;
      decls.set(name.name, b);
      primOf.set(p.node, name.name);
      const props = staticProps(p.node.openingElement);
      const rule = props && matchRule(name.name, props);
      if (rule) plan.set(p.node, rule);
    },
    ConditionalExpression: (p) => void groups.push(alternatives(p.node)),
    Function(p) {
      if (!t.isBlockStatement(p.node.body)) return;
      const all = [];
      p.traverse({ Function: (q) => q.skip(), ReturnStatement: (q) => void alternatives(q.node.argument, all) });
      groups.push(all);
    },
  });
  // A name already used in the file for something else is never taken over.
  for (const [node, rule] of [...plan]) {
    if (program.scope.hasGlobal(rule.name) || program.scope.hasReference(rule.name) || program.scope.hasBinding(rule.name)) {
      plan.delete(node);
      stats.nameTaken = (stats.nameTaken || 0) + 1;
    }
  }
  // Alternatives of one primitive keep one component type between them. Repeat until nothing changes: groups overlap.
  for (let changed = true; changed; ) {
    changed = false;
    for (const g of groups) {
      for (const prim of new Set(g.map((n) => primOf.get(n)))) {
        const same = prim ? g.filter((n) => primOf.get(n) === prim) : [];
        if (new Set(same.map((n) => plan.get(n))).size < 2) continue;
        for (const n of same) if (plan.delete(n)) changed = true;
        stats.keptTogether = (stats.keptTogether || 0) + 1;
      }
    }
  }
  if (!plan.size) return { code, stats, used: new Set() };
  const used = new Set();
  for (const [node, rule] of plan) {
    const o = node.openingElement;
    const seen = new Set();
    let level = null;
    o.attributes = o.attributes.filter((a) => {
      const k = a.name.name;
      if (typeof k !== "string") return true;
      seen.add(k);
      if (rule.level && k === "as") return void (level = Number(a.value.value[1]));
      if (rule.fixed && k in rule.fixed) return false;
      return !(rule.defaults && k in rule.defaults && a.value.value === rule.defaults[k]);
    });
    if (level !== null && level !== 2) o.attributes.unshift(t.jsxAttribute(t.jsxIdentifier("level"), t.jsxExpressionContainer(t.numericLiteral(level))));
    for (const [k, v] of Object.entries(rule.absent || {})) if (!seen.has(k)) o.attributes.push(t.jsxAttribute(t.jsxIdentifier(k), t.stringLiteral(v)));
    o.name.name = rule.name;
    if (node.closingElement) node.closingElement.name.name = rule.name;
    used.add(rule);
    stats[rule.name] = (stats[rule.name] || 0) + 1;
  }
  for (const [prim, b] of decls) {
    const names = [...used].filter((r) => r.of === prim).map((r) => r.name).sort();
    if (!names.length) continue;
    const declPath = b.path.parentPath;
    const src = declPath.node.source.value;
    const make = (n) => t.importDeclaration([t.importSpecifier(t.identifier(n), t.identifier(n))], t.stringLiteral(src.replace(`${prim}.jsx`, `${n}.jsx`)));
    declPath.insertAfter(names.map(make));
    // The primitives have no side effects, so an import nothing uses any more goes away.
    const still = [...primOf].some(([n, x]) => x === prim && !plan.has(n)) || b.referencePaths.some((p) => !p.isJSXIdentifier());
    if (!still && declPath.node.specifiers.length === 1) declPath.remove();
  }
  return { code: gen(ast, { jsescOption: { minimal: true } }, code).code + "\n", stats, used };
}

export function jsxFiles(dir, base = dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) jsxFiles(p, base, out);
    else if (e.name.endsWith(".jsx")) out.push(path.relative(base, p).split(path.sep).join("/"));
  }
  return out;
}

export function run(dir) {
  const total = { files: 0 };
  const used = new Set();
  for (const rel of jsxFiles(dir)) {
    if (rel.startsWith(UI + "/")) continue;
    const file = path.join(dir, rel);
    const code = fs.readFileSync(file, "utf8");
    const r = presetsFile(code, rel);
    for (const [k, v] of Object.entries(r.stats)) total[k] = (total[k] || 0) + v;
    if (r.code === code) continue;
    total.files++;
    r.used.forEach((x) => used.add(x));
    fs.writeFileSync(file, r.code);
  }
  for (const rule of RULES.filter((r) => used.has(r))) {
    const file = path.join(dir, UI, `${rule.name}.jsx`);
    if (fs.existsSync(file)) throw new Error(`presets: ${file} already exists`);
    fs.writeFileSync(file, componentSource(rule));
  }
  return total;
}

if (import.meta.url === pathToFileURL(process.argv[1] || "").href) {
  const dir = process.argv[2];
  if (!dir) throw new Error("usage: presets.mjs <modules dir>");
  console.log(JSON.stringify({ presets: run(dir) }));
}
