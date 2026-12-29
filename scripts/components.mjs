// Turn host elements into shared components with parameters.
//
// Two kinds of component come out of this pass.
//
// 1. Shared primitives (scripts/ui-spec.json): Button, TextLink, TextInput, SelectInput, TextArea, FieldLabel,
//    Stack, Text. Each has axes (variant, size, rounded, ...). Every axis is a map of option name -> class tokens.
//    An element's class tokens are covered axis by axis: the largest option whose tokens are all present wins, the
//    tokens are used up, and whatever is left stays in `className`:
//      <button className="bg-blue-600 ... rounded-full px-4 py-2 gap-2" onClick={f}>
//        ->  <Button variant="primary" size="md" rounded="full" className="gap-2" onClick={f}>
//    The primitive writes the same class tokens back out in the order the props are written (ui/ordered.js), and an
//    element only becomes a primitive when its class attribute comes back token for token in the original order:
//    options are used where their tokens sit together in the option's own order, and what lies between them stays
//    in `className` / `extraClassName`.
// 2. Feature components: the same element (same tag, same class string, same data-element-id) used in at least two
//    places. These keep one name, taken from scripts/components.json when it lists the shape, otherwise from the
//    data-element-id, and live in components/<Feature>/. A shape used once is not a component: it is written
//    inline (as a primitive when one fits, else as the plain element).
//
// An element is left alone when a spread attribute is present (the spread could replace className), when its
// className is not a plain string, or when the component name is already bound in that scope.
//   node scripts/components.mjs <modules dir> [table=scripts/components.json] [spec=scripts/ui-spec.json]
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import generate from "@babel/generator";
import * as t from "@babel/types";

const traverse = traverseModule.default || traverseModule;
const gen = generate.default || generate;
const here = path.dirname(fileURLToPath(import.meta.url));
const defaultTable = path.join(here, "components.json");
const defaultSpec = path.join(here, "ui-spec.json");
const COMPONENT_DIR = "components";
const UI_DIR = "ui";

const strOf = (attr) => {
  const v = attr.value;
  if (t.isStringLiteral(v)) return v.value;
  if (t.isJSXExpressionContainer(v) && t.isStringLiteral(v.expression)) return v.expression.value;
  return null;
};
const attrNamed = (open, name) => open.attributes.find((a) => t.isJSXAttribute(a) && t.isJSXIdentifier(a.name, { name }));
const pascal = (id) => {
  const name = id.split(/[^A-Za-z0-9]+/).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join("");
  return /^[A-Za-z]/.test(name) ? name : "Element" + name;
};
const words = (name) => name.match(/[A-Z][a-z0-9]*/g) || [name];
const lit = (k, v) => (/^[^"&\\\n]*$/.test(v) ? `${k}="${v}"` : `${k}={${JSON.stringify(v)}}`);
const constName = (axis) => axis.replace(/[A-Z]/g, (m) => "_" + m).toUpperCase();

// ---- the cover engine -------------------------------------------------------------------------------------------
const tokensOf = (s) => s.split(/\s+/).filter(Boolean);

export function loadSpec(specPath = defaultSpec) {
  const spec = JSON.parse(fs.readFileSync(specPath, "utf8"));
  spec.reorder = !!spec.reorder;
  for (const p of spec.primitives) {
    p.axisList = Object.entries(p.axes).map(([axis, options]) => ({
      axis,
      options: Object.entries(options).map(([name, value]) => ({ name, tokens: tokensOf(value) })).sort((a, b) => b.tokens.length - a.tokens.length),
    }));
  }
  spec.byTag = new Map();
  for (const p of spec.primitives) for (const tag of p.tags) spec.byTag.set(tag, [...(spec.byTag.get(tag) || []), p]);
  return spec;
}

// The class string stays in the order it was written. An option is used only where all its tokens sit next to each
// other in the option's own order; what is left between and around the options is kept as plain class runs. A call
// site writes its props in that same sequence and the primitive joins them in the order it receives them, so the
// rendered class attribute is the original string, token for token.
const MAX_RUNS = 2; // className and extraClassName
export const REST_PROPS = ["className", "extraClassName"];

const findRun = (have, taken, tokens) => {
  for (let i = 0; i + tokens.length <= have.length; i++) if (tokens.every((x, j) => taken[i + j] === null && have[i + j] === x)) return i;
  return -1;
};
const runsOf = (taken) => {
  let runs = 0;
  taken.forEach((x, i) => { if (x === null && (i === 0 || taken[i - 1] !== null)) runs++; });
  return runs;
};

// When the order of the class tokens may change (spec.reorder): an option is used wherever its tokens are, in any
// order. The props come out in axis order and every token no option takes stays in `className`, in the order it was
// written. The class attribute then holds the same set of tokens in another order. The browser applies the classes
// by the order of the rules in the stylesheet, never by the order in the attribute, so this looks the same as long
// as nothing compares or slices the class string (checked for this export: the styles only have token-local attribute
// selectors, and no module reads className back as a string).
export function coverSet(primitive, className) {
  const have = tokensOf(className);
  if (new Set(have).size !== have.length) return null;
  const free = new Set(have);
  const props = [];
  for (const { axis, options } of primitive.axisList) {
    const o = options.find((x) => x.tokens.every((k) => free.has(k)));
    if (!o) continue;
    o.tokens.forEach((k) => free.delete(k));
    props.push([axis, o.name]);
  }
  const left = have.filter((k) => free.has(k));
  const covered = have.length - left.length;
  if (covered < (primitive.minCovered ?? 1)) return null;
  if (primitive.full && left.length) return null;
  if (covered / have.length < (primitive.minRatio ?? 0)) return null;
  const seq = props.map(([axis, name]) => ({ axis, name }));
  if (left.length) seq.push({ rest: left.join(" ") });
  return { seq, props, rest: left.join(" "), covered, reordered: true };
}

// seq: [{ axis, name } | { rest: "tokens" }] in class order, or null when the primitive does not fit.
// With { reorder: true } the set cover above is used instead when it carries strictly more tokens.
export function cover(primitive, className, opts = {}) {
  const kept = coverOrdered(primitive, className);
  if (!opts.reorder) return kept;
  const moved = coverSet(primitive, className);
  if (!moved) return kept;
  if (kept && kept.covered >= moved.covered) return kept;
  return moved;
}

function coverOrdered(primitive, className) {
  const have = tokensOf(className);
  if (new Set(have).size !== have.length) return null;
  const taken = new Array(have.length).fill(null);
  const picks = [];
  for (const { axis, options } of primitive.axisList) {
    for (const o of options) {
      const at = findRun(have, taken, o.tokens);
      if (at < 0) continue;
      o.tokens.forEach((_, j) => (taken[at + j] = picks.length));
      picks.push({ axis, name: o.name, size: o.tokens.length });
      break;
    }
  }
  // more separate leftover runs than there are class props: give the smallest options back
  while (runsOf(taken) > MAX_RUNS) {
    const drop = picks.reduce((m, x, i) => (x && (m < 0 || x.size < picks[m].size) ? i : m), -1);
    taken.forEach((x, i) => { if (x === drop) taken[i] = null; });
    picks[drop] = null;
  }
  const seq = [];
  for (let i = 0; i < have.length; ) {
    if (taken[i] === null) {
      let j = i;
      while (j < have.length && taken[j] === null) j++;
      seq.push({ rest: have.slice(i, j).join(" ") });
      i = j;
    } else {
      const k = taken[i];
      seq.push({ axis: picks[k].axis, name: picks[k].name });
      while (i < have.length && taken[i] === k) i++;
    }
  }
  const left = taken.filter((x) => x === null).length;
  const covered = have.length - left;
  if (covered < (primitive.minCovered ?? 1)) return null;
  if (primitive.full && left) return null;
  if (covered / have.length < (primitive.minRatio ?? 0)) return null;
  const rest = seq.filter((x) => x.rest !== undefined).map((x) => x.rest).join(" ");
  return { seq, props: seq.filter((x) => x.axis).map((x) => [x.axis, x.name]), rest, covered };
}

// The attributes of a cover, in class order: [name, value] with value true for a bare boolean prop.
export function attrsOf(seq) {
  let run = 0;
  return seq.map((x) => (x.axis ? [x.axis, x.name === "true" ? true : x.name] : [REST_PROPS[run++], x.rest]));
}

export const ORDERED_SOURCE = `// Class names in the order the props were written, so a call site reads like the class attribute it replaced.
// \`axes\` maps a prop name to its class tokens: a string for a flag, an object for a choice. Props that are
// not in \`axes\` are returned untouched in \`rest\`.
export function ordered(props, axes) {
  const names = [];
  const rest = {};
  for (const [key, value] of Object.entries(props)) {
    if (key === "className" || key === "extraClassName") names.push(value);
    else if (!Object.hasOwn(axes, key)) rest[key] = value;
    else if (typeof axes[key] === "string") {
      if (value) names.push(axes[key]);
    } else names.push(axes[key][value]);
  }
  return { className: names.filter(Boolean).join(" "), rest };
}
`;

function primitiveSource(p) {
  const lines = [`import { ordered } from "./ordered.js";`, ""];
  const entries = [];
  for (const { axis, options } of p.axisList) {
    const bool = options.length === 1 && options[0].name === "true";
    if (bool) {
      entries.push(`  ${axis}: ${JSON.stringify(options[0].tokens.join(" "))},`);
      continue;
    }
    lines.push(`const ${constName(axis)} = {`);
    for (const o of [...options].sort((a, b) => a.name.localeCompare(b.name))) lines.push(`  ${/^[A-Za-z_$][\w$]*$/.test(o.name) ? o.name : JSON.stringify(o.name)}: ${JSON.stringify(o.tokens.join(" "))},`);
    lines.push(`};`, "");
    entries.push(`  ${axis}: ${constName(axis)},`);
  }
  const as = p.tags.length > 1;
  lines.push(`const AXES = {`, ...entries, `};`, "");
  lines.push(
    `export function ${p.name}({ ${as ? `as: Tag = ${JSON.stringify(p.tags[0])}, ` : ""}...props }) {`,
    `  const { className, rest } = ordered(props, AXES);`,
    `  return <${as ? "Tag" : p.tags[0]} className={className} {...rest} />;`,
    `}`,
    "",
  );
  return lines.join("\n");
}

// ---- finding shapes -----------------------------------------------------------------------------------------------
const shapeOf = (open) => {
  if (!t.isJSXIdentifier(open.name) || !/^[a-z]/.test(open.name.name)) return null;
  const c = attrNamed(open, "className");
  const cls = c && strOf(c);
  if (cls === null || cls === undefined) return null;
  const idAttr = attrNamed(open, "data-element-id");
  const id = idAttr ? strOf(idAttr) : null;
  return { tag: open.name.name, cls, id };
};
const shapeKey = (s) => [s.tag, s.cls, s.id ?? ""].join("\0");

function jsxFiles(dir) {
  return fs.readdirSync(dir, { recursive: true }).filter((x) => x.endsWith(".jsx") && !x.startsWith(COMPONENT_DIR + path.sep));
}

// Shapes used at least twice: tag + class + data-element-id. Elements with a spread are not counted.
export function countShapes(sources) {
  const counts = new Map();
  for (const code of sources) {
    if (!code.includes("className")) continue;
    const ast = parse(code, { sourceType: "module", plugins: ["jsx"] });
    traverse(ast, {
      JSXOpeningElement(p) {
        const s = shapeOf(p.node);
        if (!s || p.node.attributes.some((a) => t.isJSXSpreadAttribute(a))) return;
        counts.set(shapeKey(s), { ...s, uses: (counts.get(shapeKey(s))?.uses || 0) + 1 });
      },
    });
  }
  return counts;
}

// The shapes that become feature components: used 2+ times and named by hand (table) or by data-element-id.
export function planShared(counts, table, spec) {
  const byTable = new Map(table.map((c) => [c.tag + "\0" + c.className + "\0" + (c.attrs?.["data-element-id"] ?? ""), c]));
  // A table entry without an id names the class string itself: every use counts, whatever data-element-id it carries
  // (the call site keeps its own id and the component passes it on).
  const byClass = new Map();
  for (const s of counts.values()) byClass.set(s.tag + "\0" + s.cls, (byClass.get(s.tag + "\0" + s.cls) || 0) + s.uses);
  const all = new Map(counts);
  for (const c of table) {
    if (c.attrs?.["data-element-id"] !== undefined) continue;
    const key = [c.tag, c.className, ""].join("\0");
    if (!all.has(key) && (byClass.get(c.tag + "\0" + c.className) || 0) >= 2) all.set(key, { tag: c.tag, cls: c.className, id: null, uses: 0 });
  }
  const names = new Set();
  const plan = new Map();
  for (const key of [...all.keys()].sort()) {
    const s = all.get(key);
    const uses = s.id === null ? byClass.get(s.tag + "\0" + s.cls) || 0 : s.uses;
    if (uses < 2) continue;
    // a shape is only worth a name of its own when a primitive cannot carry it whole
    const fits = rendered(spec, s);
    if (fits && !fits.rest) continue; // a primitive carries it whole; the call site just adds the id
    if (s.id === null && fits) continue;
    const named = byTable.get(key) || (s.id === null ? byTable.get(s.tag + "\0" + s.cls + "\0") : null);
    let name = named?.name || (s.id ? pascal(s.id) : null);
    if (!name) continue;
    const base = name;
    for (let n = 2; names.has(name); n++) name = base + n;
    names.add(name);
    plan.set(key, { ...s, name });
  }
  return plan;
}

// features: { "<name prefix>": "<folder>" }; the longest prefix that ends on a word boundary wins.
export function featureOf(name, features) {
  const hit = Object.keys(features).filter((f) => name.startsWith(f) && (name.length === f.length || /[A-Z0-9]/.test(name[f.length]))).sort((a, b) => b.length - a.length)[0];
  return hit ? features[hit] : "common";
}

// The attributes a shape carries once it is a component: data-element-id and the primitive props / class.
// The class string a cover writes out: what the primitive would join, option by option, in sequence.
export function classesOf(primitive, seq) {
  return seq.map((x) => (x.axis ? primitive.axisList.find((a) => a.axis === x.axis).options.find((o) => o.name === x.name).tokens.join(" ") : x.rest)).join(" ");
}
const sameSet = (a, b) => {
  const x = tokensOf(a), y = tokensOf(b);
  return x.length === y.length && new Set(x).size === x.length && [...x].sort().join(" ") === [...y].sort().join(" ");
};
// `attrs`: the other attribute names on the element. A primitive whose axis (or `as`) has the same name as one of them
// is not used: that attribute would be read as a class choice instead of reaching the DOM.
export function rendered(spec, s, attrs = []) {
  for (const p of spec.byTag.get(s.tag) || []) {
    if (attrs.some((a) => a === "as" || REST_PROPS.includes(a) || Object.hasOwn(p.axes, a))) continue;
    const c = cover(p, s.cls, { reorder: !!spec.reorder });
    if (!c) continue;
    // belt and braces: an ordered cover must write the very same class string, a reordered one the same tokens
    const out = classesOf(p, c.seq);
    if (c.reordered ? sameSet(out, s.cls) : out === tokensOf(s.cls).join(" ")) return { primitive: p, ...c };
  }
  return null;
}

export function componentSource(spec, shared) {
  const out = [];
  for (const s of shared) {
    const r = rendered(spec, s);
    const fixed = [];
    if (s.id !== null) fixed.push(lit("data-element-id", s.id));
    if (r) {
      for (const [name, value] of attrsOf(r.seq)) fixed.push(value === true ? name : lit(name, value));
      if (s.tag !== r.primitive.tags[0]) fixed.unshift(lit("as", s.tag));
      out.push({ name: s.name, uses: r.primitive.name, body: `export function ${s.name}(props) {\n  return <${r.primitive.name} ${fixed.join(" ")} {...props} />;\n}\n` });
    } else {
      fixed.push(lit("className", s.cls));
      out.push({ name: s.name, uses: null, body: `export function ${s.name}(props) {\n  return <${s.tag} ${fixed.join(" ")} {...props} />;\n}\n` });
    }
  }
  return out;
}

// ---- class names that are partly computed ----------------------------------------------------------------------
// Only with spec.reorder, and only for primitives. The fixed tokens are moved into props; the computed parts stay
// in `className`, in their order:
//   className={joinClassNames("flex items-center", open && "bg-x")}  ->  <Stack layout="row" align="center" className={joinClassNames(open && "bg-x")}>
//   className={`flex items-center ${tone}`}                          ->  <Stack layout="row" align="center" className={`${tone}`}>
// The join helpers of this export are all `args.filter(Boolean).join(" ")`, so dropping a string argument only drops
// its tokens. A template keeps its shape (a lone `${x}` is still a template, so `false` still prints "false"), and a
// token that touches a `${}` is part of that value and never moved.
export const JOIN_HELPERS = new Set(["joinClassNames", "joinClassNames2", "joinClassNames3", "joinClassNames4", "joinClassNames6", "joinClassNamesAlias", "JoinClassNames"]);

function pickSet(spec, tag, cls, attrs) {
  for (const p of spec.byTag.get(tag) || []) {
    if (attrs.some((a) => a === "as" || REST_PROPS.includes(a) || Object.hasOwn(p.axes, a))) continue;
    const c = coverSet(p, cls);
    if (c && sameSet(classesOf(p, c.seq), cls)) return { primitive: p, ...c };
  }
  return null;
}

// -> { cls: fixed tokens, rebuild(leftTokens) -> new className expression } or null
export function splitDynamic(expr, scope) {
  if (t.isCallExpression(expr) && t.isIdentifier(expr.callee) && JOIN_HELPERS.has(expr.callee.name) && scope.getBinding(expr.callee.name)?.kind === "module") {
    if (expr.arguments.some((a) => t.isSpreadElement(a))) return null;
    const fixed = expr.arguments.filter((a) => t.isStringLiteral(a)).flatMap((a) => tokensOf(a.value));
    if (!fixed.length) return null;
    const dynamic = expr.arguments.filter((a) => !t.isStringLiteral(a));
    return { cls: fixed.join(" "), rebuild: (left) => t.callExpression(t.identifier(expr.callee.name), [...(left.length ? [t.stringLiteral(left.join(" "))] : []), ...dynamic]) };
  }
  if (t.isTemplateLiteral(expr) && expr.expressions.length) {
    if (expr.quasis.some((q) => q.value.raw.includes("\\") || q.value.cooked !== q.value.raw)) return null;
    const last = expr.quasis.length - 1;
    const parts = expr.quasis.map((q, i) => {
      const text = q.value.raw;
      const toks = tokensOf(text);
      const lead = i > 0 && toks.length && !/^\s/.test(text) ? toks.shift() : null;
      const trail = i < last && toks.length && !/\s$/.test(text) ? toks.pop() : null;
      // a quasi with no space at all between two values is one glued token: `${a}-${b}`
      if (i > 0 && i < last && !/\s/.test(text)) return { glued: text };
      return { lead, trail, free: toks, wsBefore: i > 0 && /^\s/.test(text), wsAfter: i < last && /\s$/.test(text) };
    });
    const fixed = parts.flatMap((x) => x.free || []);
    if (!fixed.length) return null;
    const rebuild = (left) => {
      const keep = new Set(left);
      const quasis = parts.map((x, i) => {
        if (x.glued !== undefined) return x.glued;
        const words = [...(x.lead ? [x.lead] : []), ...x.free.filter((k) => keep.has(k)), ...(x.trail ? [x.trail] : [])];
        let text = words.join(" ");
        if (x.wsBefore) text = " " + text;
        if (x.wsAfter && text.trim()) text = text + " ";
        if (x.wsBefore && x.wsAfter && !text.trim()) text = " ";
        return text;
      });
      return t.templateLiteral(quasis.map((q, i) => t.templateElement({ raw: q, cooked: q }, i === last)), expr.expressions);
    };
    return { cls: fixed.join(" "), rebuild };
  }
  return null;
}

// ---- responsive grids and container boxes ------------------------------------------------------------------------
// <div className="grid grid-cols-1 @[1000px]:grid-cols-2 gap-6 ...">  ->  <ResponsiveGrid columns={{ base: 1, "@1000": 2 }} gap={6} ...>
// <div className="@container/sidebar ...">                                ->  <ContainerBox name="sidebar" ...>
// A breakpoint key is `base` (no prefix), `@N` for a container width of N px (`@[Npx]:`), or the variant itself
// (`sm`, `@md`, `dark:sm`). Whatever else the class holds goes on as Stack props, so the element is still a Stack.
export const BREAKPOINTS_SOURCE = [
  "// Class names for a value that may change per breakpoint: a plain value, or { base, sm, \"@600\", ... }.",
  "// `base` has no prefix, \"@N\" is a container at least N px wide (`@[Npx]:`), anything else is the variant itself.",
  'export const variantOf = (key) => (key === "base" ? "" : /^@\\d+(\\.\\d+)?$/.test(key) ? `@[${key.slice(1)}px]:` : key + ":");',
  "export function breakpointClasses(prefix, value) {",
  "  if (value === undefined || value === null) return [];",
  '  if (typeof value !== "object") return [prefix + value];',
  "  return Object.entries(value).map(([key, v]) => variantOf(key) + prefix + v);",
  "}",
  "",
].join("\n");
const variantOf = (key) => (key === "base" ? "" : /^@\d+(\.\d+)?$/.test(key) ? `@[${key.slice(1)}px]:` : key + ":");
const keyOf = (prefix) => {
  if (!prefix) return "base";
  const m = /^@\[(\d+(?:\.\d+)?)px\]:$/.exec(prefix);
  return m ? "@" + m[1] : prefix.slice(0, -1);
};
const GRID_AXES = [["columns", "grid-cols-"], ["gap", "gap-"], ["gapX", "gap-x-"], ["gapY", "gap-y-"]];
export const LAYOUT_PROPS = { ResponsiveGrid: ["columns", "gap", "gapX", "gapY"], ContainerBox: ["name"] };

// -> { name, props: [[prop, value | { key: value }]], rest } or null
export function layoutOf(cls) {
  const toks = tokensOf(cls);
  if (new Set(toks).size !== toks.length) return null;
  const box = toks.filter((k) => /^@container(\/[\w-]+)?$/.test(k));
  if (toks.includes("grid") && toks.some((k) => /^(?:.*:)?grid-cols-[^:]+$/.test(k))) {
    const maps = Object.fromEntries(GRID_AXES.map(([prop]) => [prop, {}]));
    const used = new Set(["grid"]);
    for (const k of toks) {
      for (const [prop, stem] of GRID_AXES) {
        const m = new RegExp(`^(.*:)?${stem.replace(/-/g, "\\-")}([^:]+)$`).exec(k);
        if (!m || (stem === "gap-" && /^[xy]-/.test(m[2]))) continue;
        const key = keyOf(m[1] || "");
        if (Object.hasOwn(maps[prop], key)) return null;
        maps[prop][key] = /^\d+$/.test(m[2]) ? Number(m[2]) : m[2];
        used.add(k);
        break;
      }
    }
    const props = GRID_AXES.filter(([prop]) => Object.keys(maps[prop]).length).map(([prop]) => {
      const m = maps[prop];
      return [prop, Object.keys(m).length === 1 && m.base !== undefined ? m.base : m];
    });
    const out = ["grid", ...props.flatMap(([prop, v]) => {
      const stem = GRID_AXES.find((a) => a[0] === prop)[1];
      return typeof v === "object" ? Object.entries(v).map(([key, x]) => variantOf(key) + stem + x) : [stem + v];
    })];
    if (!sameSet(out.join(" "), [...used].join(" ")) || out.length !== used.size) return null;
    return { name: "ResponsiveGrid", props, rest: toks.filter((k) => !used.has(k)).join(" ") };
  }
  if (box.length === 1) {
    const name = box[0].split("/")[1];
    return { name: "ContainerBox", props: name ? [["name", name]] : [], rest: toks.filter((k) => k !== box[0]).join(" ") };
  }
  return null;
}
const valueNode = (v) => (typeof v === "number" ? t.numericLiteral(v) : t.stringLiteral(String(v)));
const layoutAttr = ([prop, v]) => {
  if (typeof v !== "object") return t.jsxAttribute(t.jsxIdentifier(prop), typeof v === "number" ? t.jsxExpressionContainer(valueNode(v)) : t.stringLiteral(v));
  const obj = t.objectExpression(Object.entries(v).map(([key, x]) => t.objectProperty(/^[A-Za-z_$][\w$]*$/.test(key) ? t.identifier(key) : t.stringLiteral(key), valueNode(x))));
  return t.jsxAttribute(t.jsxIdentifier(prop), t.jsxExpressionContainer(obj));
};
export const LAYOUT_SOURCES = {
  ResponsiveGrid: `import { Stack } from "./Stack.jsx";
import { breakpointClasses } from "./breakpoints.js";

// A grid whose column count and gaps can change per breakpoint, e.g. columns={{ base: 1, "@1000": 2 }} gap={6}.
// Every other prop goes to Stack.
export function ResponsiveGrid({ columns, gap, gapX, gapY, className, ...props }) {
  const grid = ["grid", ...breakpointClasses("grid-cols-", columns), ...breakpointClasses("gap-", gap), ...breakpointClasses("gap-x-", gapX), ...breakpointClasses("gap-y-", gapY)];
  return <Stack className={[...grid, className].filter(Boolean).join(" ")} {...props} />;
}
`,
  ContainerBox: `import { Stack } from "./Stack.jsx";

// A box that its children size themselves against with container queries (\`@container\`, or \`@container/name\`).
// Every other prop goes to Stack.
export function ContainerBox({ name, className, ...props }) {
  return <Stack className={[name ? "@container/" + name : "@container", className].filter(Boolean).join(" ")} {...props} />;
}
`,
};

// ---- rewriting one file -------------------------------------------------------------------------------------------
// `ctx` = { spec, plan (shapeKey -> shared component), features, used (Set of names), stats }
export function componentise(code, relFile, ctx) {
  const stats = { elements: 0, primitives: 0, shared: 0, skipped: 0, spread: 0, dynamic: 0, layouts: 0 };
  if (!code.includes("className")) return { code, stats };
  const { spec, plan, used } = ctx;
  const ast = parse(code, { sourceType: "module", plugins: ["jsx"] });
  const imports = new Map(); // local name -> { from: "ui/Button" | "<Feature>/<Name>" }
  const fileDir = path.posix.dirname(relFile);
  function dynamicElement(p, open, others) {
    const c = attrNamed(open, "className");
    if (!c || !t.isJSXExpressionContainer(c.value)) return;
    if (open.attributes.some((a) => t.isJSXSpreadAttribute(a))) return void (stats.skipped++, stats.spread++);
    const split = splitDynamic(c.value.expression, p.scope);
    if (!split) return;
    const r = pickSet(spec, open.name.name, split.cls, others);
    if (!r) return;
    const name = r.primitive.name;
    const from = `${UI_DIR}/${name}`;
    if (p.scope.hasBinding(name) || p.scope.hasGlobal(name) || p.scope.hasReference(name)) if (!imports.has(name)) return void stats.skipped++;
    if (imports.has(name) && imports.get(name).from !== from) return void stats.skipped++;
    const made = r.props.map(([attr, value]) => t.jsxAttribute(t.jsxIdentifier(attr), value === "true" ? null : t.stringLiteral(value)));
    const left = r.rest ? tokensOf(r.rest) : [];
    open.attributes.splice(open.attributes.indexOf(c), 1, ...made, t.jsxAttribute(t.jsxIdentifier("className"), t.jsxExpressionContainer(split.rebuild(left))));
    const tagName = open.name.name;
    if (tagName !== r.primitive.tags[0]) open.attributes.unshift(t.jsxAttribute(t.jsxIdentifier("as"), t.stringLiteral(tagName)));
    open.name = t.jsxIdentifier(name);
    if (p.node.closingElement) p.node.closingElement.name = t.jsxIdentifier(name);
    imports.set(name, { from });
    used.add(from);
    stats.dynamic++;
    stats.primitives++;
    stats.elements++;
  }
  traverse(ast, {
    JSXElement(p) {
      const open = p.node.openingElement;
      const others = open.attributes.filter((a) => t.isJSXAttribute(a) && !t.isJSXIdentifier(a.name, { name: "className" })).map((a) => (t.isJSXIdentifier(a.name) ? a.name.name : a.name.namespace.name + ":" + a.name.name.name));
      const s = shapeOf(open);
      if (!s) {
        if (spec.reorder && t.isJSXIdentifier(open.name) && /^[a-z]/.test(open.name.name)) dynamicElement(p, open, others);
        return;
      }
      if (open.attributes.some((a) => t.isJSXSpreadAttribute(a))) return void (stats.skipped++, stats.spread++);
      // an exact match (class and id) wins; otherwise a component named for the class alone takes the element and its id
      const shared = plan.get(shapeKey(s)) || (s.id !== null ? plan.get(shapeKey({ ...s, id: null })) : undefined);
      let name, from, seq = null;
      const layout = !shared && spec.reorder ? layoutOf(s.cls) : null;
      if (layout && !others.some((a) => a === "as" || LAYOUT_PROPS[layout.name].includes(a) || REST_PROPS.includes(a) || Object.hasOwn(stackOf(spec).axes, a)) && stackOf(spec).tags.includes(s.tag)) {
        name = layout.name;
        from = `${UI_DIR}/${name}`;
        if (p.scope.hasBinding(name) || p.scope.hasGlobal(name) || p.scope.hasReference(name)) if (!imports.has(name)) return void stats.skipped++;
        const r = layout.rest ? rendered(spec, { tag: "div", cls: layout.rest }, others) : null;
        const rest = r && r.primitive === stackOf(spec) ? attrsOf(r.seq).map(([attr, value]) => t.jsxAttribute(t.jsxIdentifier(attr), value === true ? null : t.stringLiteral(value))) : layout.rest ? [t.jsxAttribute(t.jsxIdentifier("className"), t.stringLiteral(layout.rest))] : [];
        const cls = attrNamed(open, "className");
        open.attributes.splice(open.attributes.indexOf(cls), 1, ...layout.props.map(layoutAttr), ...rest);
        if (s.tag !== "div") open.attributes.unshift(t.jsxAttribute(t.jsxIdentifier("as"), t.stringLiteral(s.tag)));
        open.name = t.jsxIdentifier(name);
        if (p.node.closingElement) p.node.closingElement.name = t.jsxIdentifier(name);
        imports.set(name, { from });
        used.add(from);
        used.add(`${UI_DIR}/Stack`);
        stats.layouts++;
        stats.elements++;
        return;
      }
      if (shared) {
        const r = rendered(spec, shared);
        if (r && others.some((a) => a !== "data-element-id" && (a === "as" || REST_PROPS.includes(a) || Object.hasOwn(r.primitive.axes, a)))) return void stats.skipped++;
        name = shared.name;
        from = `${featureOf(name, ctx.features)}/${name}`;
        open.attributes = open.attributes.filter((a) => a !== attrNamed(open, "className") && !(shared.id !== null && a === attrNamed(open, "data-element-id")));
        // a shared component carries its own data-element-id; an element that had none stays the same
      } else {
        const r = rendered(spec, s, others);
        if (!r) return;
        name = r.primitive.name;
        from = `${UI_DIR}/${name}`;
        seq = r.seq;
      }
      if (p.scope.hasBinding(name) || p.scope.hasGlobal(name) || p.scope.hasReference(name)) if (!imports.has(name)) return void stats.skipped++;
      if (imports.has(name) && imports.get(name).from !== from) return void stats.skipped++;
      if (!shared) {
        const cls = attrNamed(open, "className");
        const at = open.attributes.indexOf(cls);
        const made = attrsOf(seq).map(([attr, value]) => t.jsxAttribute(t.jsxIdentifier(attr), value === true ? null : t.stringLiteral(value)));
        open.attributes.splice(at, 1, ...made);
        const tagName = open.name.name;
        if (tagName !== spec.primitives.find((x) => x.name === name).tags[0]) open.attributes.unshift(t.jsxAttribute(t.jsxIdentifier("as"), t.stringLiteral(tagName)));
        stats.primitives++;
      } else stats.shared++;
      open.name = t.jsxIdentifier(name);
      if (p.node.closingElement) p.node.closingElement.name = t.jsxIdentifier(name);
      imports.set(name, { from });
      used.add(from);
      stats.elements++;
    },
  });
  if (!imports.size) return { code, stats };
  const byFile = new Map();
  for (const [name, { from }] of imports) byFile.set(from, [...(byFile.get(from) || []), name]);
  const decls = [...byFile].map(([from, names]) => {
    let spec2 = path.posix.relative(fileDir, `${COMPONENT_DIR}/${from}.jsx`);
    if (!spec2.startsWith(".")) spec2 = "./" + spec2;
    return t.importDeclaration(names.sort().map((n) => t.importSpecifier(t.identifier(n), t.identifier(n))), t.stringLiteral(spec2));
  });
  const body = ast.program.body;
  let at = 0;
  body.forEach((n, i) => { if (t.isImportDeclaration(n)) at = i + 1; });
  body.splice(at, 0, ...decls);
  return { code: gen(ast, { jsescOption: { minimal: true } }).code + "\n", stats };
}

const stackOf = (spec) => spec.primitives.find((x) => x.name === "Stack");

export function componentsDir(dir, tablePath = defaultTable, specPath = defaultSpec) {
  const table = JSON.parse(fs.readFileSync(tablePath, "utf8"));
  const spec = loadSpec(specPath);
  const rels = jsxFiles(dir);
  const sources = new Map(rels.map((rel) => [rel, fs.readFileSync(path.join(dir, rel), "utf8")]));
  const counts = countShapes(sources.values());
  const plan = planShared(counts, table, spec);
  const ctx = { spec, plan, features: spec.features, used: new Set(), stats: null };
  const total = { files: 0, elements: 0, primitives: 0, shared: 0, skipped: 0, spread: 0, dynamic: 0, layouts: 0, components: 0, primitiveFiles: 0 };
  for (const rel of rels) {
    const before = sources.get(rel);
    const { code, stats } = componentise(before, rel.split(path.sep).join("/"), ctx);
    total.skipped += stats.skipped;
    total.spread += stats.spread;
    if (code === before) continue;
    fs.writeFileSync(path.join(dir, rel), code);
    total.files++;
    total.elements += stats.elements;
    total.primitives += stats.primitives;
    total.shared += stats.shared;
    total.dynamic += stats.dynamic;
    total.layouts += stats.layouts;
  }
  // write what got used
  const sharedByFolder = new Map();
  for (const s of plan.values()) {
    const from = `${featureOf(s.name, spec.features)}/${s.name}`;
    if (ctx.used.has(from)) sharedByFolder.set(from, s);
  }
  for (const [from, s] of sharedByFolder) {
    const [{ body, uses }] = componentSource(spec, [s]);
    const target = path.join(dir, COMPONENT_DIR, from + ".jsx");
    fs.mkdirSync(path.dirname(target), { recursive: true });
    const imp = uses ? `import { ${uses} } from "../ui/${uses}.jsx";\n\n` : "";
    fs.writeFileSync(target, imp + body);
    ctx.used.add(`ui/${uses}`);
    total.components++;
  }
  fs.mkdirSync(path.join(dir, COMPONENT_DIR, UI_DIR), { recursive: true });
  fs.writeFileSync(path.join(dir, COMPONENT_DIR, UI_DIR, "ordered.js"), ORDERED_SOURCE);
  for (const [name, body] of Object.entries(LAYOUT_SOURCES)) {
    if (!ctx.used.has(`${UI_DIR}/${name}`)) continue;
    fs.writeFileSync(path.join(dir, COMPONENT_DIR, UI_DIR, name + ".jsx"), body);
    fs.writeFileSync(path.join(dir, COMPONENT_DIR, UI_DIR, "breakpoints.js"), BREAKPOINTS_SOURCE);
    total.primitiveFiles++;
  }
  for (const p of spec.primitives) {
    if (!ctx.used.has(`${UI_DIR}/${p.name}`)) continue;
    fs.writeFileSync(path.join(dir, COMPONENT_DIR, UI_DIR, p.name + ".jsx"), primitiveSource(p));
    total.primitiveFiles++;
  }
  return total;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) console.log("components:", JSON.stringify(componentsDir(process.argv[2], process.argv[3], process.argv[4])));
