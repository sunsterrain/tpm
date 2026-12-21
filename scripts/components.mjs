// Turn repeated, identical host elements into small shared components.
//
// scripts/components.json lists element shapes: a host tag plus one literal className, with a name and a
// `<category>/<File>` for each. Every element that has that tag and that exact className becomes the named
// component, and the component is the same element with the remaining props passed straight through:
//     <button className="x" onClick={f}>Go</button>   ->   <LinkButton onClick={f}>Go</LinkButton>
//     export function LinkButton(props) { return <button className="x" {...props} />; }
// What stays the same: the DOM element, its class string, every other attribute, children, `key` and `ref`
// (React 19 passes `ref` as a prop). An element is left alone when:
//   - a spread attribute comes before className (the spread could be overridden there, not after),
//   - the component name is already bound in that scope (reported, never renamed around).
// An element that carries a literal `data-element-id` as well as a literal className is the author's own name
// for that piece of UI. Those become components too, named from the id (`chat-edit-title-regenerate-button`
// -> `ChatEditTitleRegenerateButton`), with the id and the class string moved into the component:
//     <button data-element-id="stop-button" className="x" onClick={f} />   ->   <StopButton onClick={f} />
// Components are written to <modules>/components/<category>/<File>.jsx, only when something uses them.
//   node scripts/components.mjs <modules dir> [table=scripts/components.json]
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import generate from "@babel/generator";
import * as t from "@babel/types";

const traverse = traverseModule.default || traverseModule;
const gen = generate.default || generate;
const defaultTable = path.join(path.dirname(fileURLToPath(import.meta.url)), "components.json");
const COMPONENT_DIR = "components";

const classOf = (attr) => {
  const v = attr.value;
  if (t.isStringLiteral(v)) return v.value;
  if (t.isJSXExpressionContainer(v) && t.isStringLiteral(v.expression)) return v.expression.value;
  return null;
};

const attrIndex = (open, name, value) =>
  open.attributes.findIndex((a) => t.isJSXAttribute(a) && t.isJSXIdentifier(a.name, { name }) && classOf(a) === value);

const CATEGORY = {
  button: "buttons", a: "links", img: "media", audio: "media", video: "media", iframe: "media",
  input: "forms", textarea: "forms", select: "forms", form: "forms", label: "forms", fieldset: "forms",
  table: "tables", tbody: "tables", tr: "tables", thead: "tables", td: "tables", th: "tables",
  p: "text", span: "text", h1: "text", h2: "text", h3: "text", h4: "text", code: "text", pre: "text",
};
const pascal = (id) => {
  const name = id.split(/[^A-Za-z0-9]+/).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join("");
  return /^[A-Za-z]/.test(name) ? name : "Element" + name;
};

// The element shapes worth a component of their own: literal data-element-id and className, and not already a table entry.
export function deriveElements(dir, table) {
  const have = new Set(table.map((c) => c.tag + "\0" + c.className));
  const names = new Set(table.map((c) => c.name));
  const found = new Map();
  const rels = fs.readdirSync(dir, { recursive: true }).filter((x) => x.endsWith(".jsx") && !x.startsWith(COMPONENT_DIR + path.sep));
  for (const rel of rels) {
    const code = fs.readFileSync(path.join(dir, rel), "utf8");
    if (!code.includes("data-element-id")) continue;
    const ast = parse(code, { sourceType: "module", plugins: ["jsx"] });
    traverse(ast, {
      JSXOpeningElement(p) {
        const open = p.node;
        if (!t.isJSXIdentifier(open.name) || !/^[a-z]/.test(open.name.name)) return;
        const attr = (k) => open.attributes.find((a) => t.isJSXAttribute(a) && t.isJSXIdentifier(a.name, { name: k }));
        const id = attr("data-element-id") && classOf(attr("data-element-id"));
        const cls = attr("className") && classOf(attr("className"));
        if (!id || cls === null || cls === undefined || have.has(open.name.name + "\0" + cls)) return;
        found.set([open.name.name, id, cls].join("\0"), { tag: open.name.name, id, className: cls });
      },
    });
  }
  const out = [];
  for (const key of [...found.keys()].sort()) {
    const { tag, id, className } = found.get(key);
    let name = pascal(id), n = 2;
    const base = name;
    while (names.has(name)) name = base + n++;
    names.add(name);
    out.push({ tag, className, attrs: { "data-element-id": id }, name, file: `${CATEGORY[tag] || "layout"}/${name}` });
  }
  return out;
}

export function componentise(code, relFile, table, used) {
  if (!code.includes("className")) return { code, stats: { elements: 0, skipped: 0 } };
  const byShape = new Map();
  for (const c of table) byShape.set(c.tag + "\0" + c.className, [...(byShape.get(c.tag + "\0" + c.className) || []), c]);
  const ast = parse(code, { sourceType: "module", plugins: ["jsx"] });
  const stats = { elements: 0, skipped: 0 };
  const imports = new Map(); // name -> component
  const fileDir = path.posix.dirname(relFile);
  traverse(ast, {
    JSXElement(p) {
      const open = p.node.openingElement;
      if (!t.isJSXIdentifier(open.name) || !/^[a-z]/.test(open.name.name)) return;
      const ci = open.attributes.findIndex((a) => t.isJSXAttribute(a) && t.isJSXIdentifier(a.name, { name: "className" }));
      if (ci < 0) return;
      const cls = classOf(open.attributes[ci]);
      if (cls === null) return;
      const comp = (byShape.get(open.name.name + "\0" + cls) || []).find((c) => Object.entries(c.attrs || {}).every(([k, v]) => attrIndex(open, k, v) >= 0));
      if (!comp) return;
      const fixed = [ci, ...Object.entries(comp.attrs || {}).map(([k, v]) => attrIndex(open, k, v))];
      if (open.attributes.slice(0, Math.max(...fixed)).some((a) => t.isJSXSpreadAttribute(a))) return void stats.skipped++;
      if (p.scope.hasBinding(comp.name) || p.scope.hasGlobal(comp.name) || p.scope.hasReference(comp.name))
        if (!imports.has(comp.name)) return void stats.skipped++;
      open.attributes = open.attributes.filter((_, i) => !fixed.includes(i));
      open.name = t.jsxIdentifier(comp.name);
      if (p.node.closingElement) p.node.closingElement.name = t.jsxIdentifier(comp.name);
      imports.set(comp.name, comp);
      used.add(comp.name);
      stats.elements++;
    },
  });
  if (!imports.size) return { code, stats };
  // one import per component file, after the last existing import
  const byFile = new Map();
  for (const c of imports.values()) byFile.set(c.file, [...(byFile.get(c.file) || []), c.name]);
  const decls = [...byFile].map(([file, names]) => {
    let spec = path.posix.relative(fileDir, `${COMPONENT_DIR}/${file}.jsx`);
    if (!spec.startsWith(".")) spec = "./" + spec;
    return t.importDeclaration(names.sort().map((n) => t.importSpecifier(t.identifier(n), t.identifier(n))), t.stringLiteral(spec));
  });
  const body = ast.program.body;
  let at = 0;
  body.forEach((n, i) => { if (t.isImportDeclaration(n)) at = i + 1; });
  body.splice(at, 0, ...decls);
  return { code: gen(ast, { jsescOption: { minimal: true } }).code + "\n", stats };
}

function componentSource(list) {
  return (
    list
      .map((c) => {
        const lit = (k, v) => (/^[^"&\\\n]*$/.test(v) ? `${k}="${v}"` : `${k}={${JSON.stringify(v)}}`);
        const attrs = [...Object.entries(c.attrs || {}), ["className", c.className]].map(([k, v]) => lit(k, v)).join(" ");
        return `export function ${c.name}(props) {\n  return <${c.tag} ${attrs} {...props} />;\n}\n`;
      })
      .join("\n")
  );
}

export function componentsDir(dir, tablePath = defaultTable) {
  const base = JSON.parse(fs.readFileSync(tablePath, "utf8"));
  const derived = process.env.COMPONENTS_AUTO === "0" ? [] : deriveElements(dir, base);
  const table = [...base, ...derived];
  const total = { files: 0, elements: 0, skipped: 0, components: 0, derived: derived.length };
  const used = new Set();
  const rels = fs.readdirSync(dir, { recursive: true }).filter((x) => x.endsWith(".jsx") && !x.startsWith(COMPONENT_DIR + path.sep));
  for (const rel of rels) {
    const file = path.join(dir, rel);
    const before = fs.readFileSync(file, "utf8");
    const { code, stats } = componentise(before, rel.split(path.sep).join("/"), table, used);
    total.skipped += stats.skipped;
    if (code === before) continue;
    fs.writeFileSync(file, code);
    total.files++;
    total.elements += stats.elements;
  }
  const files = new Map();
  for (const c of table) if (used.has(c.name)) files.set(c.file, [...(files.get(c.file) || []), c]);
  for (const [file, list] of files) {
    const target = path.join(dir, COMPONENT_DIR, file + ".jsx");
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, componentSource(list));
    total.components += list.length;
  }
  return total;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) console.log("components:", JSON.stringify(componentsDir(process.argv[2], process.argv[3])));
