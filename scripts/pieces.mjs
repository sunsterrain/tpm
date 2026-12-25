#!/usr/bin/env node
// Names for the pieces a screen is made of.
//
// After the looks pass an element carries its appearance as options, so a dismissable chip in the model picker reads
// `<IconButton variant="..." rounded="..." ... onClick={...}>`. A person writing that screen would have given the chip a
// name. This pass does that for every element with a long option list (or, for a plain tag or an icon, a long class
// list), using the names in scripts/pieces.json:
//
//   shared   a design used in several places becomes one component under components/<folder>/. A call that differs in
//            one option, or adds one or two, passes them as props: `<MenuChoiceRow gap="3">`.
//   own      a design used once becomes a component in `<File>Elements.jsx` next to the file that uses it.
//
// The appearance moves into the component; what the element does (handlers, ids, aria, href, value, options computed
// while rendering, children) stays where it was. `{...props}` comes last, so a prop from the call wins, and the element
// ends up with the same tag, the same attributes and the same set of classes.
//
// Left alone, and counted:
//   - an element with a spread before one of its options, because the order decides which one wins;
//   - an element whose tag is a component declared in the same file, which would make the two files import each other;
//   - the class name of a transition's child (see MERGES);
//   - alternatives at one position (arms of a conditional, several returns) that shared a component before and carry a
//     transition, a scroll position or children at the same place: React would remount them instead of updating them.
//
//   node scripts/pieces.mjs <modules dir>
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import * as t from "@babel/types";
import { alternatives, jsxFiles } from "./presets.mjs";

const traverse = traverseModule.default || traverseModule;
const UI = "components/ui";
// Props that say what an element is or does rather than how it looks. They always stay at the call.
export const BEHAVIOUR = /^(data-|aria-|key$|ref$|id$|title$|href$|target$|rel$|type$|value$|defaultValue$|name$|disabled$|role$|on[A-Z]|src$|alt$|placeholder$|children$|as$|htmlFor$|tabIndex$|label$|autoComplete$|autoFocus$|min$|max$|step$|static$|unmount$|focus$|modal$|portal$|show$|appear$|autoCorrect$|autoCapitalize$|spellCheck$|download$|colSpan$|rowSpan$|checked$|required$|dir$|draggable$|style$|rows$|cols$|maxLength$|minLength$|inputMode$|pattern$|open$|multiple$|readOnly$|accept$|form$|viewBox$|hold$|enter|leave|viewTransition|suppress|minRows$|maxRows$|anchor$|scope$|lang$|loading$|width$|height$|immediate$)/;
const KEEPS_STATE = /transition|animate|duration|scroll|overflow|opacity/i;

// A transition writes its own class names into its child's `className` prop, next to what the call has there, so a class
// name moved into the component would be replaced while the transition runs. It stays at the call.
const MERGES = /^(Pop)?Transition(Child)?$/;

const words = (s) => s.split(/\s+/).filter(Boolean);
const same = (a, b) => a === b;

// The value of an attribute that never changes, or undefined.
export function fixedValue(attr) {
  const v = attr.value;
  if (!v) return true;
  if (t.isStringLiteral(v)) return v.value.replace(/\s+/g, " ").trim();
  if (t.isJSXExpressionContainer(v) && /^(Numeric|Boolean|String)Literal$/.test(v.expression.type)) return v.expression.value;
  return undefined;
}

// The appearance of an element, or null when a spread comes before part of it.
export function looksOf(opening, isPrimitive) {
  const looks = {};
  let spread = false;
  for (const a of opening.attributes) {
    if (!t.isJSXAttribute(a)) {
      spread = true;
      continue;
    }
    const k = a.name.name;
    if (typeof k !== "string" || BEHAVIOUR.test(k) || !(isPrimitive || k === "className")) continue;
    const v = fixedValue(a);
    if (v === undefined) continue;
    if (spread) return null;
    looks[k] = v;
  }
  return looks;
}

// How far an element is from a shared design: every option of the design present, at most one with another value, at
// most two on top. Class names are never overridden, since the call would replace the design's own.
export function fits(design, looks) {
  let other = 0;
  for (const [k, v] of Object.entries(design)) {
    if (!(k in looks)) return false;
    if (same(looks[k], v)) continue;
    if (k === "className" || k === "extraClassName") return false;
    other++;
  }
  if (other > 1 || other + Object.keys(looks).length - Object.keys(design).length > 2) return false;
  return !("className" in looks && !("className" in design) && words(looks.className).length > 2);
}

const attribute = ([k, v]) => (v === true ? k : typeof v === "string" && !/["\\]/.test(v) ? `${k}="${v}"` : `${k}={${JSON.stringify(v)}}`);
export function componentSource({ name, of, looks }) {
  return `export function ${name}(props) {\n  return <${of} ${Object.entries(looks).map(attribute).join(" ")} {...props} />;\n}\n`;
}

const relative = (from, to) => {
  const r = path.posix.relative(path.posix.dirname(from), to);
  return r.startsWith(".") ? r : "./" + r;
};

// Reads a file and lists its elements with where their tag comes from.
export function readElements(code, rel, isPrimitive) {
  const ast = parse(code, { sourceType: "module", plugins: ["jsx"] });
  const elements = [];
  const groups = [];
  const names = new Set();
  let program;
  traverse(ast, {
    Program: (p) => void (program = p),
    "Identifier|JSXIdentifier": (p) => void names.add(p.node.name),
    JSXElement(p) {
      const opening = p.node.openingElement;
      if (!t.isJSXIdentifier(opening.name)) return;
      const tag = opening.name.name;
      let from = null;
      let binding = null;
      if (/^[A-Z_$]/.test(tag)) {
        binding = p.scope.getBinding(tag);
        const spec = binding?.path.node;
        if (!spec || !(t.isImportSpecifier(spec) || t.isImportDefaultSpecifier(spec))) from = "local";
        else {
          const src = binding.path.parent.source.value;
          from = `${src.startsWith(".") ? path.posix.join(path.posix.dirname(rel), src) : src}#${t.isImportDefaultSpecifier(spec) ? "default" : spec.imported.name}`;
        }
      }
      const looks = looksOf(opening, isPrimitive(tag));
      const parent = p.parentPath.isJSXElement() ? p.parent.openingElement.name.name : null;
      if (looks && MERGES.test(parent)) delete looks.className;
      elements.push({ node: p.node, tag, from, looks, start: opening.start });
    },
    ConditionalExpression: (p) => void groups.push(alternatives(p.node)),
    Function(p) {
      if (!t.isBlockStatement(p.node.body)) return;
      const all = [];
      p.traverse({ Function: (q) => q.skip(), ReturnStatement: (q) => void alternatives(q.node.argument, all) });
      groups.push(all);
    },
  });
  return { ast, elements, groups, names, program };
}

const tagOf = (n) => (t.isJSXIdentifier(n.openingElement?.name) ? n.openingElement.name.name : null);
const childTags = (n) => n.children.filter((c) => !(t.isJSXText(c) && !c.value.trim())).map((c) => (t.isJSXElement(c) ? tagOf(c) : null));
const keepsState = (n) =>
  n.openingElement.attributes.some((a) => KEEPS_STATE.test(a.name?.name || "") || (t.isStringLiteral(a.value) && KEEPS_STATE.test(a.value.value)));

// Whether React's choice between updating and remounting could be noticed for two alternatives.
export function sharesState(a, b) {
  if (keepsState(a) || keepsState(b)) return true;
  const x = childTags(a);
  const y = childTags(b);
  return x.some((tag, i) => tag && tag === y[i]);
}

export const keyOf = (tag, looks) => tag + " " + JSON.stringify(Object.entries(looks).sort(([a], [b]) => (a < b ? -1 : 1)));

export function piecesFile(code, rel, table, isPrimitive) {
  const stats = {};
  const count = (k) => (stats[k] = (stats[k] || 0) + 1);
  const { elements, groups, names, program } = readElements(code, rel, isPrimitive);
  const own = new Map((table.own[rel] || []).map((e) => [keyOf(e.of, e.looks), e]));
  const plan = new Map();
  const missed = new Set(own.keys());
  for (const e of elements) {
    if (!e.looks || e.from === "local" || !Object.keys(e.looks).length) continue;
    const size = Object.keys(e.looks).filter((k) => k !== "className").length + (e.looks.className ? words(e.looks.className).length : 0);
    if (size < 3) continue;
    const hit = table.shared.find((s) => s.of === e.tag && s.from === e.from && fits(s.looks, e.looks)) || own.get(keyOf(e.tag, e.looks));
    if (hit) missed.delete(keyOf(e.tag, e.looks));
    if (hit && !names.has(hit.name)) plan.set(e.node, { ...e, hit });
    else if (hit) count("nameTaken");
  }
  const byNode = new Map(elements.map((e) => [e.node, e]));
  for (let changed = true; changed; ) {
    changed = false;
    for (const g of groups)
      for (const [i, a] of g.entries())
        for (const b of g.slice(i + 1)) {
          if (!byNode.get(a) || byNode.get(a).tag !== byNode.get(b)?.tag || plan.get(a)?.hit === plan.get(b)?.hit || !sharesState(a, b)) continue;
          for (const n of [a, b]) if (plan.delete(n)) (changed = true), count("keptTogether");
        }
  }
  stats.unmatched = missed.size;
  if (!plan.size) return { code, stats, used: new Set(), own: null };

  const edits = [];
  const used = new Set();
  const ownUsed = new Set();
  const gone = new Set(); // tags some element no longer uses
  for (const [node, { tag, looks, hit }] of plan) {
    const opening = node.openingElement;
    edits.push([opening.name.start, opening.name.end, hit.name]);
    if (node.closingElement) edits.push([node.closingElement.name.start, node.closingElement.name.end, hit.name]);
    for (const a of opening.attributes) {
      const k = a.name?.name;
      if (k in hit.looks && k in looks && same(looks[k], hit.looks[k])) edits.push([a.start, a.end, ""]);
    }
    (hit.folder ? used : ownUsed).add(hit);
    gone.add(tag);
    count(hit.folder ? "shared" : "own");
  }
  const imports = [...used].map((h) => `import { ${h.name} } from "${relative(rel, `components/${h.folder}/${h.name}.jsx`)}";`).sort();
  const ownFile = rel.replace(/\.jsx$/, "Elements.jsx");
  if (ownUsed.size) imports.push(`import {\n${[...ownUsed].map((h) => `  ${h.name},`).sort().join("\n")}\n} from "${relative(rel, ownFile)}";`);
  let last = null;
  for (const n of program.node.body) if (t.isImportDeclaration(n)) last = n;
  edits.push([last ? last.end : 0, last ? last.end : 0, (last ? "\n" : "") + imports.join("\n") + (last ? "" : "\n")]);
  // An import whose last use moved away goes with it.
  for (const n of program.node.body) {
    if (!t.isImportDeclaration(n) || !n.specifiers.length) continue;
    const dead = n.specifiers.filter((s) => {
      const b = program.scope.getBinding(s.local.name);
      // A reference is the name in an opening or closing tag, two steps below its element.
      return gone.has(s.local.name) && !b.constantViolations.length && b.referencePaths.every((r) => plan.has(r.parentPath.parent));
    });
    if (dead.length === n.specifiers.length) edits.push([n.start, n.end, ""]);
    else if (dead.length) {
      const live = n.specifiers.filter((s) => !dead.includes(s));
      const def = live.find((s) => t.isImportDefaultSpecifier(s));
      const named = live.filter((s) => t.isImportSpecifier(s)).map((s) => code.slice(s.start, s.end));
      edits.push([n.start, n.end, `import ${[def?.local.name, named.length && `{ ${named.join(", ")} }`].filter(Boolean).join(", ")} from "${n.source.value}";`]);
    }
  }
  let out = code;
  edits.sort((a, b) => b[0] - a[0] || b[1] - a[1]);
  for (const [s, e, text] of edits) out = out.slice(0, s) + text + out.slice(e);

  let ownCode = null;
  if (ownUsed.size) {
    const need = new Map();
    for (const { tag, from, hit } of plan.values()) if (!hit.folder && from) need.set(tag, from);
    ownCode = importsFor(need, ownFile) + "\n" + [...ownUsed].map(componentSource).join("\n");
  }
  return { code: out, stats, used, own: ownCode, ownFile };
}

function importsFor(need, file) {
  return [...need]
    .sort(([a], [b]) => (a < b ? -1 : 1))
    .map(([tag, from]) => {
      const [src, name] = from.split("#");
      const at = /\.(jsx?|mjs)$/.test(src) ? relative(file, src) : src;
      return `import ${name === "default" ? tag : `{ ${name === tag ? tag : `${name} as ${tag}`} }`} from "${at}";\n`;
    })
    .join("");
}

export function primitivesOf(dir) {
  const ui = new Set(fs.readdirSync(path.join(dir, UI)).filter((f) => f.endsWith(".jsx")).map((f) => f.slice(0, -4)));
  return (tag) => ui.has(tag);
}

export function run(dir, table) {
  const total = { files: 0, elementFiles: 0 };
  const isPrimitive = primitivesOf(dir);
  const used = new Set();
  for (const rel of jsxFiles(dir)) {
    if (rel.startsWith(UI + "/")) continue;
    const file = path.join(dir, rel);
    const r = piecesFile(fs.readFileSync(file, "utf8"), rel, table, isPrimitive);
    for (const [k, v] of Object.entries(r.stats)) total[k] = (total[k] || 0) + v;
    if (!r.used.size && !r.own) continue;
    total.files++;
    r.used.forEach((x) => used.add(x));
    fs.writeFileSync(file, r.code);
    if (!r.own) continue;
    const at = path.join(dir, r.ownFile);
    if (fs.existsSync(at)) throw new Error(`pieces: ${at} already exists`);
    fs.writeFileSync(at, r.own);
    total.elementFiles++;
  }
  for (const s of used) {
    const rel = `components/${s.folder}/${s.name}.jsx`;
    const at = path.join(dir, rel);
    if (fs.existsSync(at)) throw new Error(`pieces: ${at} already exists`);
    fs.mkdirSync(path.dirname(at), { recursive: true });
    fs.writeFileSync(at, importsFor(new Map(s.from ? [[s.of, s.from]] : []), rel) + "\n" + componentSource(s));
  }
  total.designs = used.size;
  return total;
}

export const TABLE = path.join(path.dirname(fileURLToPath(import.meta.url)), "pieces.json");

if (import.meta.url === pathToFileURL(process.argv[1] || "").href) {
  const dir = process.argv[2];
  if (!dir) throw new Error("usage: pieces.mjs <modules dir>");
  console.log(JSON.stringify({ pieces: run(dir, JSON.parse(fs.readFileSync(TABLE, "utf8"))) }));
}
