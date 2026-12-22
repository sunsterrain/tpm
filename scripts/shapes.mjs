#!/usr/bin/env node
// Repeated multi-element shapes become shared components.
//
// The components pass (scripts/components.mjs) names single elements. Some small trees also repeat whole: a form
// label over a muted helper line, a label ending in a red required star, a medium heading over a grey caption, and
// the chevron that marks the sorted column of a table. Each rule below matches one such tree exactly (same tags,
// same attributes, same class constants read from the same modules) and replaces it with a call whose component
// renders the identical elements, attributes, text and class strings. Anything that differs, a spread, an extra
// attribute, a class read from another module, or a component name already taken in scope, leaves the tree alone.
// Imports that the merge leaves unused are dropped; a declaration that empties stays as a bare `import "x"`, so
// module evaluation is unchanged.
//
//   node scripts/shapes.mjs <modules dir>
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import generate from "@babel/generator";
import * as t from "@babel/types";

const traverse = traverseModule.default || traverseModule;
const gen = generate.default || generate;
export const SHAPE_DIR = "components/common";

// Where each name a shape relies on must come from (paths relative to the modules dir).
const SOURCES = {
  Stack: ["components/ui/Stack.jsx"],
  Text: ["components/ui/Text.jsx"],
  GrayCaptionBlock: ["components/common/GrayCaptionBlock.jsx"],
  ChevronDownIcon: ["icons/ChevronDownIcon.jsx"],
  FIELD_LABEL_CLASS: ["ui/AccountFormStyles.jsx"],
  MUTED_TEXT_CLASS: ["ui/AccountFormStyles.jsx"],
  joinClassNames: ["ChatUtilities.jsx", "ChatUtilitiesParts/helpers/joinClassNames.jsx"],
};

export const COMPONENT_SOURCES = {
  FieldHeading: `// A form label with a muted helper line under it.
import { FIELD_LABEL_CLASS, MUTED_TEXT_CLASS } from "../../ui/AccountFormStyles.jsx";
import { joinClassNames } from "../../ChatUtilitiesParts/helpers/joinClassNames.jsx";
import { Stack } from "../ui/Stack.jsx";
export function FieldHeading({ "data-element-id": elementId, htmlFor, label, hint }) {
  return (
    <div>
      <label data-element-id={elementId} className={FIELD_LABEL_CLASS} htmlFor={htmlFor}>
        {label}
      </label>
      <Stack mt="1" className={joinClassNames(MUTED_TEXT_CLASS)}>
        {hint}
      </Stack>
    </div>
  );
}
`,
  RequiredLabel: `// A label whose text ends in a red required star.
import { Text } from "../ui/Text.jsx";
export function RequiredLabel({ children, ...props }) {
  return (
    <label {...props}>
      {children} <Text tone="error">*</Text>
    </label>
  );
}
`,
  CaptionedHeading: `// A medium-weight heading over a small grey caption.
import { GrayCaptionBlock } from "./GrayCaptionBlock.jsx";
import { Stack } from "../ui/Stack.jsx";
export function CaptionedHeading({ "data-element-id": elementId, title, caption }) {
  return (
    <div>
      <Stack data-element-id={elementId} weight="medium">
        {title}
      </Stack>
      <GrayCaptionBlock>{caption}</GrayCaptionBlock>
    </div>
  );
}
`,
  SortIndicator: `// The chevron beside a sortable column title: shown on the sorted column, flipped when the order is ascending.
import { ChevronDownIcon } from "../../icons/ChevronDownIcon.jsx";
import { joinClassNames } from "../../ChatUtilitiesParts/helpers/joinClassNames.jsx";
export function SortIndicator({ className, active, inactiveClassName, ascending }) {
  return (
    <span
      className={joinClassNames(
        className,
        active ? "text-slate-600 dark:text-slate-300" : inactiveClassName,
        ascending ? "-scale-y-100" : "",
      )}
    >
      <ChevronDownIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
    </span>
  );
}
`,
};

const isIgnorable = (n) => t.isJSXText(n) && /^\s*$/.test(n.value) && /[\r\n]/.test(n.value);
const kids = (el) => el.children.filter((c) => !isIgnorable(c));
const tagName = (el) => (t.isJSXElement(el) && t.isJSXIdentifier(el.openingElement.name) ? el.openingElement.name.name : null);
const attrName = (a) => (t.isJSXAttribute(a) && t.isJSXIdentifier(a.name) ? a.name.name : null);
const strAttr = (a) => {
  if (!a || !t.isJSXAttribute(a)) return null;
  if (t.isStringLiteral(a.value)) return a.value.value;
  if (t.isJSXExpressionContainer(a.value) && t.isStringLiteral(a.value.expression)) return a.value.expression.value;
  return null;
};
const exprAttr = (a) => (a && t.isJSXAttribute(a) && t.isJSXExpressionContainer(a.value) && !t.isJSXEmptyExpression(a.value.expression) ? a.value.expression : null);
// Attributes as a name -> node map, or null when there is a spread, a namespaced name or a repeat.
function attrMap(el) {
  const map = new Map();
  for (const a of el.openingElement.attributes) {
    const n = attrName(a);
    if (!n || map.has(n)) return null;
    map.set(n, a);
  }
  return map;
}
const onlyAttrs = (map, allowed) => [...map.keys()].every((k) => allowed.includes(k));
const isStr = (n, v) => t.isStringLiteral(n) && (v === undefined || n.value === v);
const isSpace = (n) => (t.isJSXText(n) && n.value === " ") || (t.isJSXExpressionContainer(n) && isStr(n.expression, " "));
const jsxAttr = (name, value) => t.jsxAttribute(t.jsxIdentifier(name), t.isStringLiteral(value) ? value : t.jsxExpressionContainer(value));
// The children of an element as one prop value: a lone element as is, anything else in a fragment.
function asValue(el) {
  const k = kids(el);
  if (k.length === 1 && (t.isJSXElement(k[0]) || t.isJSXFragment(k[0]))) return k[0];
  if (k.length === 1 && t.isJSXExpressionContainer(k[0]) && !t.isJSXEmptyExpression(k[0].expression)) return k[0].expression;
  return t.jsxFragment(t.jsxOpeningFragment(), t.jsxClosingFragment(), el.children);
}
const element = (name, attrs, children = []) =>
  t.jsxElement(t.jsxOpeningElement(t.jsxIdentifier(name), attrs, !children.length), children.length ? t.jsxClosingElement(t.jsxIdentifier(name)) : null, children);

// Rules. Each gets the JSXElement and `from(node, name)`, which says whether an identifier node is the named import
// from one of its expected modules. A rule returns the replacement element and the names whose uses it removed.
export const RULES = {
  FieldHeading(el, from) {
    if (tagName(el) !== "div" || el.openingElement.attributes.length) return null;
    const [label, hint, ...rest] = kids(el);
    if (rest.length || tagName(label) !== "label" || tagName(hint) !== "Stack") return null;
    const la = attrMap(label);
    if (!la || !onlyAttrs(la, ["data-element-id", "className", "htmlFor"])) return null;
    const order = [...la.keys()];
    if (order.join() !== ["data-element-id", "className", "htmlFor"].filter((k) => la.has(k)).join()) return null;
    if (la.has("data-element-id") && strAttr(la.get("data-element-id")) === null) return null;
    if (la.has("htmlFor") && !exprAttr(la.get("htmlFor")) && strAttr(la.get("htmlFor")) === null) return null;
    if (!from(exprAttr(la.get("className")), "FIELD_LABEL_CLASS")) return null;
    const ha = attrMap(hint);
    if (!ha || ha.size !== 2 || [...ha.keys()].join() !== "mt,className" || strAttr(ha.get("mt")) !== "1") return null;
    const call = exprAttr(ha.get("className"));
    if (!t.isCallExpression(call) || !from(call.callee, "joinClassNames") || call.arguments.length !== 1 || !from(call.arguments[0], "MUTED_TEXT_CLASS")) return null;
    if (!kids(label).length || !kids(hint).length) return null;
    const attrs = [];
    if (la.has("data-element-id")) attrs.push(la.get("data-element-id"));
    if (la.has("htmlFor")) attrs.push(la.get("htmlFor"));
    attrs.push(jsxAttr("label", asValue(label)), jsxAttr("hint", asValue(hint)));
    return { node: element("FieldHeading", attrs), dropped: ["FIELD_LABEL_CLASS", "MUTED_TEXT_CLASS", "joinClassNames", "Stack"] };
  },
  RequiredLabel(el, from) {
    if (tagName(el) !== "label") return null;
    const la = attrMap(el);
    if (!la || la.has("children") || la.has("key") || la.has("ref")) return null;
    const k = kids(el);
    if (k.length < 3) return null;
    const star = k[k.length - 1];
    if (!isSpace(k[k.length - 2]) || tagName(star) !== "Text" || !from(star.openingElement.name, "Text")) return null;
    const sa = attrMap(star);
    if (!sa || sa.size !== 1 || strAttr(sa.get("tone")) !== "error") return null;
    const sk = star.children;
    if (sk.length !== 1 || !(t.isJSXText(sk[0]) ? sk[0].value === "*" : t.isJSXExpressionContainer(sk[0]) && isStr(sk[0].expression, "*"))) return null;
    const cut = el.children.indexOf(k[k.length - 2]);
    const children = el.children.slice(0, cut);
    if (!children.some((c) => !isIgnorable(c))) return null;
    return { node: element("RequiredLabel", el.openingElement.attributes, children), dropped: ["Text"] };
  },
  CaptionedHeading(el, from) {
    if (tagName(el) !== "div" || el.openingElement.attributes.length) return null;
    const [title, caption, ...rest] = kids(el);
    if (rest.length || tagName(title) !== "Stack" || tagName(caption) !== "GrayCaptionBlock") return null;
    if (!from(title.openingElement.name, "Stack") || !from(caption.openingElement.name, "GrayCaptionBlock")) return null;
    const ta = attrMap(title);
    if (!ta || strAttr(ta.get("weight")) !== "medium" || !onlyAttrs(ta, ["data-element-id", "weight"])) return null;
    if ([...ta.keys()].join() !== ["data-element-id", "weight"].filter((x) => ta.has(x)).join()) return null;
    if (ta.has("data-element-id") && strAttr(ta.get("data-element-id")) === null) return null;
    if (caption.openingElement.attributes.length || !kids(title).length || !kids(caption).length) return null;
    const attrs = ta.has("data-element-id") ? [ta.get("data-element-id")] : [];
    attrs.push(jsxAttr("title", asValue(title)), jsxAttr("caption", asValue(caption)));
    return { node: element("CaptionedHeading", attrs), dropped: ["Stack", "GrayCaptionBlock"] };
  },
  SortIndicator(el, from) {
    if (tagName(el) !== "span") return null;
    const sa = attrMap(el);
    if (!sa || sa.size !== 1 || !sa.has("className")) return null;
    const call = exprAttr(sa.get("className"));
    if (!t.isCallExpression(call) || !from(call.callee, "joinClassNames") || call.arguments.length !== 3) return null;
    const [base, shown, flip] = call.arguments;
    if (!isStr(base) || !t.isConditionalExpression(shown) || !isStr(shown.consequent, "text-slate-600 dark:text-slate-300") || !isStr(shown.alternate)) return null;
    if (!t.isConditionalExpression(flip) || !isStr(flip.consequent, "-scale-y-100") || !isStr(flip.alternate, "")) return null;
    const k = kids(el);
    if (k.length !== 1 || k.length !== el.children.filter((c) => !isIgnorable(c)).length || tagName(k[0]) !== "ChevronDownIcon" || !from(k[0].openingElement.name, "ChevronDownIcon")) return null;
    if (k[0].children.length) return null;
    const ia = attrMap(k[0]);
    if (!ia || ia.size !== 2 || [...ia.keys()].join() !== "className,aria-hidden" || strAttr(ia.get("className")) !== "h-3.5 w-3.5 shrink-0" || strAttr(ia.get("aria-hidden")) !== "true") return null;
    const attrs = [jsxAttr("className", base), jsxAttr("active", shown.test), jsxAttr("inactiveClassName", shown.alternate), jsxAttr("ascending", flip.test)];
    return { node: element("SortIndicator", attrs), dropped: ["joinClassNames", "ChevronDownIcon"] };
  },
};

const norm = (p) => path.posix.normalize(p);

export function shapeFile(code, relFile, used = new Set()) {
  const stats = Object.fromEntries(Object.keys(RULES).map((k) => [k, 0]));
  if (!code.includes("<")) return { code, stats };
  const ast = parse(code, { sourceType: "module", plugins: ["jsx"] });
  const fileDir = path.posix.dirname(relFile);
  const added = new Set();
  const touched = new Set();
  let program;
  traverse(ast, {
    Program(p) {
      program = p;
    },
    JSXElement: {
      exit(p) {
        const from = (node, name) => {
          const id = t.isJSXIdentifier(node) || t.isIdentifier(node) ? node.name : null;
          if (id !== name) return false;
          const b = p.scope.getBinding(name);
          if (!b || b.kind !== "module" || !t.isImportDeclaration(b.path.parent)) return false;
          const spec = b.path.node;
          const imported = t.isImportSpecifier(spec) ? (t.isIdentifier(spec.imported) ? spec.imported.name : spec.imported.value) : null;
          if (imported !== name) return false;
          const target = norm(path.posix.join(fileDir, b.path.parent.source.value));
          return SOURCES[name].includes(target);
        };
        for (const [name, rule] of Object.entries(RULES)) {
          const free = added.has(name) || !(p.scope.hasBinding(name) || program.scope.hasGlobal(name) || p.scope.hasReference?.(name));
          if (!free) continue;
          const out = rule(p.node, from);
          if (!out) continue;
          out.dropped.forEach((d) => touched.add(d));
          p.replaceWith(out.node);
          added.add(name);
          used.add(name);
          stats[name]++;
          return;
        }
      },
    },
  });
  if (!added.size) return { code, stats };
  program.scope.crawl();
  for (const node of [...program.node.body]) {
    if (!t.isImportDeclaration(node) || !node.specifiers.length) continue;
    const keep = node.specifiers.filter((s) => {
      if (!touched.has(s.local.name)) return true;
      const b = program.scope.getBinding(s.local.name);
      return b && b.referencePaths.length > 0;
    });
    if (keep.length === node.specifiers.length) continue;
    node.specifiers = keep;
  }
  const decls = [...added].sort().map((name) => {
    let src = path.posix.relative(fileDir, `${SHAPE_DIR}/${name}.jsx`);
    if (!src.startsWith(".")) src = "./" + src;
    return t.importDeclaration([t.importSpecifier(t.identifier(name), t.identifier(name))], t.stringLiteral(src));
  });
  const body = program.node.body;
  let at = 0;
  body.forEach((n, i) => {
    if (t.isImportDeclaration(n)) at = i + 1;
  });
  body.splice(at, 0, ...decls);
  return { code: gen(ast, { jsescOption: { minimal: true } }).code + "\n", stats };
}

function jsxFiles(dir, rel = "") {
  return fs
    .readdirSync(path.join(dir, rel), { withFileTypes: true })
    .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0))
    .flatMap((e) => {
      const r = rel ? `${rel}/${e.name}` : e.name;
      return e.isDirectory() ? jsxFiles(dir, r) : e.name.endsWith(".jsx") ? [r] : [];
    });
}

export function shapesDir(dir) {
  const total = { files: 0, ...Object.fromEntries(Object.keys(RULES).map((k) => [k, 0])) };
  for (const name of Object.keys(RULES)) if (fs.existsSync(path.join(dir, SHAPE_DIR, `${name}.jsx`))) throw new Error(`shapes: ${SHAPE_DIR}/${name}.jsx already exists`);
  const used = new Set();
  for (const rel of jsxFiles(dir)) {
    if (rel.startsWith("components/")) continue;
    const file = path.join(dir, rel);
    const before = fs.readFileSync(file, "utf8");
    const { code, stats } = shapeFile(before, rel, used);
    if (code === before) continue;
    fs.writeFileSync(file, code);
    total.files++;
    for (const k of Object.keys(stats)) total[k] += stats[k];
  }
  fs.mkdirSync(path.join(dir, SHAPE_DIR), { recursive: true });
  for (const name of [...used].sort()) fs.writeFileSync(path.join(dir, SHAPE_DIR, `${name}.jsx`), COMPONENT_SOURCES[name]);
  return total;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) console.log("shapes:", JSON.stringify(shapesDir(process.argv[2])));
