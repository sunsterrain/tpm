// Turns raw elements styled by one shared class constant (`<p className={MUTED_TEXT_CLASS}>`) into the component the
// constant describes (`<MutedText as="p">`). Extra classes go through `className`; the element, its props and its set
// of classes stay the same.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import generate from "@babel/generator";
import * as t from "@babel/types";
import { alternatives, jsxFiles } from "./presets.mjs";

const traverse = traverseModule.default || traverseModule;
const gen = generate.default || generate;
const STYLES = "ui/AccountFormStyles.jsx";
const OUT = "components/ui";
const JOIN = {
  joinClassNames: ["ChatUtilities.jsx", "ChatUtilitiesParts/helpers/joinClassNames.jsx"],
  JoinClassNames: ["ui/JoinClassNames.jsx"],
};

// `tags`: the elements it may stand for; the first is the default, `as` picks another.
export const CLASS_COMPONENTS = {
  FIELD_LABEL_CLASS: { name: "FormLabel", tags: ["label", "div", "span", "legend", "h3"], doc: "The bold name of a form field." },
  FIELD_TITLE_CLASS: { name: "FormTitle", tags: ["h3", "div", "h2", "label", "span"], doc: "The title of a group of form fields, one size up from FormLabel." },
  MUTED_TEXT_CLASS: { name: "MutedText", tags: ["div", "p", "span"], doc: "Small grey text under a title or a field." },
  INLINE_LINK_CLASS: { name: "InlineLink", tags: ["a"], doc: "An underlined blue link inside a sentence." },
  LINK_BUTTON_CLASS: { name: "TextLinkButton", tags: ["button"], doc: "A button that looks like a blue link." },
  NEUTRAL_BUTTON_CLASS: { name: "NeutralButton", tags: ["button"], doc: "A plain grey button with a hover background." },
  ERROR_NOTICE_CLASS: { name: "ErrorNotice", tags: ["div", "p"], doc: "A red box for an error message." },
  WARNING_NOTICE_CLASS: { name: "WarningNotice", tags: ["div", "p"], doc: "An amber box for a warning." },
};

export function componentSource(constant, { name, tags, doc }) {
  const many = tags.length > 1;
  return `import { joinClassNames } from "../../ChatUtilitiesParts/helpers/joinClassNames.jsx";
import { ${constant} } from "../../${STYLES}";

// ${doc}
${many ? "// `as` picks the element. " : "// "}\`className\` adds classes; every other prop goes to the element.
export function ${name}({ ${many ? `as: Tag = "${tags[0]}", ` : ""}className, ...props }) {
  return <${many ? "Tag" : tags[0]} className={joinClassNames(${constant}, className)} {...props} />;
}
`;
}

export function classComponentsFile(code, rel) {
  const stats = {};
  if (!code.includes("_CLASS")) return { code, stats, used: new Set() };
  const ast = parse(code, { sourceType: "module", plugins: ["jsx"] });
  const dir = path.posix.dirname(rel);
  const plan = new Map(); // element -> { constant, rest, join }
  const tagOf = new Map();
  const groups = [];
  let program;
  // The binding of an identifier when it is the named import `node.name` from one of `files`.
  const imported = (scope, node, files) => {
    if (!t.isIdentifier(node)) return null;
    const b = scope.getBinding(node.name);
    if (!b || !t.isImportSpecifier(b.path.node) || (b.path.node.imported.name ?? b.path.node.imported.value) !== node.name) return null;
    return files.includes(path.posix.join(dir, b.path.parent.source.value)) ? b : null;
  };
  const constantOf = (scope, node) => (t.isIdentifier(node) && Object.hasOwn(CLASS_COMPONENTS, node.name) && imported(scope, node, [STYLES]) ? node.name : null);
  traverse(ast, {
    Program: (p) => void (program = p),
    JSXElement(p) {
      const o = p.node.openingElement;
      if (!t.isJSXIdentifier(o.name) || !/^[a-z]/.test(o.name.name)) return;
      tagOf.set(p.node, o.name.name);
      // A spread may carry its own className, and which one wins depends on the order.
      if (o.attributes.some((a) => !t.isJSXAttribute(a))) return;
      const cls = o.attributes.filter((a) => a.name.name === "className");
      if (cls.length !== 1 || !t.isJSXExpressionContainer(cls[0].value)) return;
      const v = cls[0].value.expression;
      let constant = constantOf(p.scope, v);
      let rest = [];
      let join = null;
      if (!constant && t.isCallExpression(v) && t.isIdentifier(v.callee) && Object.hasOwn(JOIN, v.callee.name)) {
        join = imported(p.scope, v.callee, JOIN[v.callee.name]);
        const hits = v.arguments.filter((a) => constantOf(p.scope, a));
        if (!join || hits.length !== 1 || v.arguments.some((a) => t.isSpreadElement(a))) return;
        constant = hits[0].name;
        rest = v.arguments.filter((a) => a !== hits[0]);
      }
      if (constant && CLASS_COMPONENTS[constant].tags.includes(o.name.name)) plan.set(p.node, { constant, rest });
    },
    ConditionalExpression: (p) => void groups.push(alternatives(p.node)),
    Function(p) {
      if (!t.isBlockStatement(p.node.body)) return;
      const all = [];
      p.traverse({ Function: (q) => q.skip(), ReturnStatement: (q) => void alternatives(q.node.argument, all) });
      groups.push(all);
    },
  });
  const drop = (n, why) => {
    if (plan.delete(n)) stats[why] = (stats[why] || 0) + 1;
  };
  for (const [node, { constant }] of [...plan]) {
    const { name } = CLASS_COMPONENTS[constant];
    if (program.scope.hasGlobal(name) || program.scope.hasReference(name) || program.scope.hasBinding(name)) drop(node, "nameTaken");
  }
  // Alternatives at one position that share a tag keep one element type, so React updates them in place as before.
  for (let changed = true; changed; ) {
    changed = false;
    for (const g of groups)
      for (const tag of new Set(g.map((n) => tagOf.get(n)))) {
        const same = tag ? g.filter((n) => tagOf.get(n) === tag) : [];
        if (new Set(same.map((n) => plan.get(n)?.constant)).size < 2) continue;
        for (const n of same) if (plan.has(n)) (drop(n, "keptTogether"), (changed = true));
      }
  }
  if (!plan.size) return { code, stats, used: new Set() };
  const used = new Set();
  for (const [node, { constant, rest }] of plan) {
    const { name, tags } = CLASS_COMPONENTS[constant];
    const o = node.openingElement;
    const tag = o.name.name;
    const cls = o.attributes.find((a) => a.name.name === "className");
    if (!rest.length) o.attributes.splice(o.attributes.indexOf(cls), 1);
    else if (rest.length > 1) cls.value.expression.arguments = rest;
    else cls.value = t.isStringLiteral(rest[0]) ? rest[0] : t.jsxExpressionContainer(rest[0]);
    if (tag !== tags[0]) o.attributes.unshift(t.jsxAttribute(t.jsxIdentifier("as"), t.stringLiteral(tag)));
    o.name.name = name;
    if (node.closingElement) node.closingElement.name.name = name;
    used.add(constant);
    stats[name] = (stats[name] || 0) + 1;
  }
  // Imports: add the components, then drop the names nothing uses any more. The styles module has no side effects and
  // the components import it, so its import can go; any other module keeps a bare import.
  program.scope.crawl();
  let anchor;
  for (const d of program.get("body")) {
    if (!d.isImportDeclaration()) continue;
    const target = path.posix.join(dir, d.node.source.value);
    if (target === STYLES) anchor = d;
    if (target !== STYLES && !Object.values(JOIN).flat().includes(target)) continue;
    const mine = (s) => t.isImportSpecifier(s) && (Object.hasOwn(CLASS_COMPONENTS, s.local.name) || Object.hasOwn(JOIN, s.local.name));
    d.node.specifiers = d.node.specifiers.filter((s) => !mine(s) || program.scope.getBinding(s.local.name).referenced);
  }
  let up = path.posix.relative(dir, OUT);
  if (!up.startsWith(".")) up = "./" + up;
  anchor.insertAfter(
    [...used].map((c) => CLASS_COMPONENTS[c].name).sort().map((n) => t.importDeclaration([t.importSpecifier(t.identifier(n), t.identifier(n))], t.stringLiteral(`${up}/${n}.jsx`))),
  );
  if (!anchor.node.specifiers.length) anchor.remove();
  return { code: gen(ast, { jsescOption: { minimal: true } }, code).code + "\n", stats, used };
}

export function run(dir) {
  const total = { files: 0 };
  const used = new Set();
  for (const rel of jsxFiles(dir)) {
    if (rel.startsWith(OUT + "/")) continue;
    const file = path.join(dir, rel);
    const code = fs.readFileSync(file, "utf8");
    const r = classComponentsFile(code, rel);
    for (const [k, v] of Object.entries(r.stats)) total[k] = (total[k] || 0) + v;
    if (r.code === code) continue;
    total.files++;
    r.used.forEach((x) => used.add(x));
    fs.writeFileSync(file, r.code);
  }
  for (const c of [...used].sort()) {
    const file = path.join(dir, OUT, `${CLASS_COMPONENTS[c].name}.jsx`);
    if (fs.existsSync(file)) throw new Error(`class-components: ${file} already exists`);
    fs.writeFileSync(file, componentSource(c, CLASS_COMPONENTS[c]));
  }
  return total;
}

if (import.meta.url === pathToFileURL(process.argv[1] || "").href) {
  const dir = process.argv[2];
  if (!dir) throw new Error("usage: class-components.mjs <modules dir>");
  console.log(JSON.stringify({ classComponents: run(dir) }));
}
