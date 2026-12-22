#!/usr/bin/env node
// Repeated blocks of elements become components with parameters.
//
// Each block is one JSX template. `$name` marks a hole: the part that differs from use to use, which becomes a prop.
// `$children` takes whatever children are left. The template is both the pattern that is searched for and the body of
// the component that is written, so a call renders the same elements, attributes and text as the code it replaces.
//
// A tree matches only when every tag, attribute, attribute order, string, class constant and imported name agrees.
// Imported names are compared by the module they come from, not by spelling. A tree is left alone when it has a
// spread or an attribute the template lacks, when a parent hands it props by cloning (`as={Fragment}`), or when
// another alternative at the same place starts with the same tag and does not become the same block: React keeps
// state between alternatives of one type, and that must not change.
//
//   node scripts/blocks.mjs <modules dir>
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parse, parseExpression } from "@babel/parser";
import traverseModule from "@babel/traverse";
import generate from "@babel/generator";
import * as t from "@babel/types";
import { alternatives, jsxFiles } from "./presets.mjs";

const traverse = traverseModule.default || traverseModule;
const gen = generate.default || generate;
export const BLOCK_DIR = "components/blocks";

// Where the names used in the templates come from. The first module is the one the component imports.
const ui = (n) => [`components/ui/${n}.jsx`];
const common = (n) => [`components/common/${n}.jsx`];
const icon = (n) => [`icons/${n}.jsx`];
const styles = ["ui/AccountFormStyles.jsx"];
export const FROM = {
  ...Object.fromEntries(
    "SplitRow FieldLabel Panel Paragraph FormLabel PillButton Field LinkButton ActionButton Heading Text Stack Row CenteredRow".split(" ").map((n) => [n, ui(n)]),
  ),
  ...Object.fromEntries("PreLineText StickyListHeader DividerLine MutedCaptionBlock HintBlock GradientDot".split(" ").map((n) => [n, common(n)])),
  ...Object.fromEntries("ChevronDownIcon ChevronRightIcon ChevronLeftIcon CheckCircleFilledIcon WarningTriangleIcon".split(" ").map((n) => [n, icon(n)])),
  PluginsEditorSectionToggleButton: ["components/Plugins/PluginsEditorSectionToggleButton.jsx"],
  ThemedBadge: ["ui/ThemedBadge.jsx"],
  StyledTextarea: ["ui/StyledTextarea.jsx"],
  MUTED_TEXT_CLASS: styles,
  formLabelClasses: ["Models.jsx"],
  modelSectionHeadingClasses: ["Models.jsx"],
  DisclosureButton: ["@headlessui/react"],
  ReactChevronDownIcon: ["@heroicons/react/24/outline"],
  joinClassNames: ["ChatUtilitiesParts/helpers/joinClassNames.jsx", "ChatUtilities.jsx"],
};

// The same thing under another name: `ui/JoinClassNames.jsx` is the join function again, and the outline chevron from
// heroicons shares its name with the app's own.
const SAME = {
  "ui/JoinClassNames.jsx JoinClassNames": "joinClassNames",
  "@heroicons/react/24/outline ChevronDownIcon": "ReactChevronDownIcon",
};

export const BLOCKS = {
  MenuSectionToggle: {
    doc: "The clickable title of a collapsible section in a menu, with a chevron that turns when it is open.",
    jsx: `<DisclosureButton data-element-id={$elementId} className="flex w-full items-center justify-between py-2.5 px-2 text-start text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"><span>{$title}{" ("}{$count})</span><ReactChevronDownIcon className={joinClassNames("w-4 h-4 transition-transform", $open ? "rotate-180" : "")} /></DisclosureButton>`,
  },
  ListSectionToggle: {
    doc: "The clickable title of a collapsible section in a list, with a small chevron that turns when it is open.",
    jsx: `<DisclosureButton data-element-id={$elementId} className="flex w-full items-center justify-between py-2.5 pe-1 text-start text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"><span>{$title}{" ("}{$count})</span><ChevronDownIcon className={joinClassNames("w-3 h-3 transition-transform", $open ? "rotate-180" : "")} /></DisclosureButton>`,
  },
  ModelFieldLabel: {
    doc: "The label of a field in the custom model form.",
    jsx: `<label className={formLabelClasses}>{$children}</label>`,
  },
  ModelSectionHeading: {
    doc: "A section heading in the custom model form.",
    jsx: `<h4 className={modelSectionHeadingClasses}>{$children}</h4>`,
  },
  StatPanel: {
    doc: "A small panel with a soft title over one strong value.",
    jsx: `<Panel layout="column" gap="2"><Paragraph scale="sm" tone="soft" layout="row" gap="1">{$title}</Paragraph><Paragraph tone="strong" weight="semibold" scale="base">{$children}</Paragraph></Panel>`,
  },
  RangeEndLabels: {
    doc: "The two captions under a range slider.",
    jsx: `<SplitRow className="text-gray-500" textSize="xs"><div>{$start}</div><div>{$end}</div></SplitRow>`,
  },
  TotalRow: {
    doc: "A bold row with a label at one end and an amount at the other.",
    jsx: `<SplitRow weight="semibold" className="text-slate-600 dark:text-slate-400"><div>{$label}</div><div>{$value}</div></SplitRow>`,
  },
  ParameterField: {
    doc: "One model parameter: its label with an action beside it, a hint, then the control.",
    jsx: `<div><div className={$labelClassName}><span>{$label}</span>{$action}</div><HintBlock>{$hint}</HintBlock>{$children}</div>`,
  },
  LabeledText: {
    doc: "A bold label over text that keeps its line breaks.",
    jsx: `<div><FieldLabel scale="base" weight="semibold">{$label}</FieldLabel><PreLineText>{$children}</PreLineText></div>`,
  },
  FieldCaption: {
    doc: "A form label with a muted explanation under it, for use inside a label element.",
    jsx: `<Text block><FormLabel as="span">{$label}</FormLabel><Text block mt="1" className={joinClassNames(MUTED_TEXT_CLASS)}>{$children}</Text></Text>`,
  },
  FieldTitle: {
    doc: "A field title with a muted caption under it.",
    jsx: `<div><FieldLabel layout="block" scale="sm" weight="medium" leading="6">{$label}</FieldLabel><MutedCaptionBlock>{$children}</MutedCaptionBlock></div>`,
  },
  SettingsSectionSummary: {
    doc: "The clickable title of a collapsible settings section: a chevron, the name and a count badge.",
    jsx: `<PluginsEditorSectionToggleButton><ChevronRightIcon className="w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400 transition-transform group-open:rotate-90 rtl:group-open:-rotate-90" /><span>{$title}</span><ThemedBadge theme="default-light" className="ms-1 dark:bg-white/10 dark:text-white">{$children}</ThemedBadge></PluginsEditorSectionToggleButton>`,
  },
  ResultGroup: {
    doc: "A group of search results under a header that stays in view.",
    jsx: `<div><StickyListHeader>{$title}</StickyListHeader><Stack space="1">{$children}</Stack></div>`,
  },
  CheckedItem: {
    doc: "A green check mark beside a line of text.",
    jsx: `<Row my="2" justify="start" gap="2"><CheckCircleFilledIcon className="text-green-400" /><div>{$children}</div></Row>`,
  },
  FeatureItem: {
    doc: "A green check mark that never shrinks beside a feature name.",
    jsx: `<Row justify="start" gap="2"><CheckCircleFilledIcon className="text-green-400 flex-shrink-0" /><span>{$children}</span></Row>`,
  },
  WarningAlert: {
    doc: "An alert with a warning triangle.",
    jsx: `<Row role="alert" align="start" gap="2" className={$className}><WarningTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />{$children}</Row>`,
  },
  OrDivider: {
    doc: "A horizontal rule with a word in the middle.",
    jsx: `<Row my="4" gap="4"><DividerLine /><Text scale="sm" tone="faint">{$children}</Text><DividerLine /></Row>`,
  },
  BackButton: {
    doc: "A link with a left chevron that returns to the previous view.",
    jsx: `<LinkButton data-element-id={$elementId} onClick={$onClick} variant="linkHover" weight="medium" layout="row" gap="2" scale="sm" className="dark:hover:text-blue-400"><ChevronLeftIcon className="w-3.5 h-3.5 shrink-0" />{$children}</LinkButton>`,
  },
  HintedField: {
    doc: "A text field with a label above and a grey hint below.",
    jsx: `<Stack space="2" pb="2"><FieldLabel weight="semibold" fixed>{$label}</FieldLabel><Field data-element-id={$elementId} type="text" placeholder={$placeholder} variant="raised" scale="field" rounded="md" layout="none" autoComplete="off" value={$value} onChange={$onChange} /><Paragraph scale="xs" tone="captionGray">{$children}</Paragraph></Stack>`,
  },
  FeatureBlurb: {
    doc: "A feature title over a short description, spaced for its container's width.",
    jsx: `<Stack minZero><Paragraph mt="3" weight="semibold" className="@[380px]:mt-0 @[600px]:mt-3">{$title}</Paragraph><Paragraph mt="1" scale="sm" tone="body">{$children}</Paragraph></Stack>`,
  },
  GradientDotBadge: {
    doc: "A rounded badge that starts with a gradient dot.",
    jsx: `<CenteredRow fitWidth gap="2" px="3" py="1" rounded="full" className="ring-1 ring-slate-300" textSize="sm" weight="medium"><GradientDot />{$children}</CenteredRow>`,
  },
  NameFieldLabel: {
    doc: "The label of a dialog's name field, with an optional control beside the text.",
    jsx: `<FieldLabel data-element-id={$elementId} htmlFor="name" tone="strong" scale="base" weight="semibold" layout="rowStart" gap="2" leading="normal"><span>{$label}</span>{$children}</FieldLabel>`,
  },
  CenteredTitle: {
    doc: "A centred bold dialog title.",
    jsx: `<Heading className="text-center" scale="xl" weight="bold" layout="row" extraClassName="justify-center space-x-2"><span>{$children}</span></Heading>`,
  },
  TitledParagraph: {
    doc: "A bold line over a paragraph.",
    jsx: `<Stack mt="4"><Stack weight="semibold">{$title}</Stack><Paragraph mt="1">{$children}</Paragraph></Stack>`,
  },
};

const hole = (n) => (t.isIdentifier(n) && n.name[0] === "$" ? n.name.slice(1) : null);
const propName = (name) => (name === "elementId" ? "data-element-id" : name);
const attrKey = (a) => (t.isJSXNamespacedName(a.name) ? null : a.name.name);
const attrValue = (a) => (a.value == null ? null : t.isJSXExpressionContainer(a.value) ? a.value.expression : a.value);
const kids = (node) => t.react.buildChildren(node);

for (const [name, b] of Object.entries(BLOCKS)) {
  b.name = name;
  b.node = parseExpression(b.jsx, { plugins: ["jsx"] });
  b.root = b.node.openingElement.name.name;
}

const importLine = (n) => {
  const [src] = FROM[n];
  const other = Object.entries(SAME).find(([k, v]) => v === n && k.startsWith(`${src} `));
  const spec = other ? `${other[0].split(" ")[1]} as ${n}` : n;
  const from = src.startsWith("components/") ? `../${src.slice(11)}` : src.endsWith(".jsx") ? `../../${src}` : src;
  return `import { ${spec} } from "${from}";\n`;
};

// The source of a block's component, printed from its template.
export function blockSource(name) {
  const { jsx, doc } = BLOCKS[name];
  const ast = parse(`export const x = ${jsx};`, { sourceType: "module", plugins: ["jsx"] });
  const names = new Set();
  const props = [];
  const put = (n) => (n && !props.includes(n) ? props.push(n) : 0);
  traverse(ast, {
    JSXIdentifier: (p) => void (FROM[p.node.name] && names.add(p.node.name)),
    Identifier(p) {
      const h = hole(p.node);
      if (h) {
        put(h);
        p.node.name = h;
      } else if (FROM[p.node.name]) names.add(p.node.name);
    },
  });
  const body = gen(ast.program.body[0].declaration.declarations[0].init, { jsescOption: { minimal: true } }).code;
  const imports = [...names].sort().map(importLine);
  const args = props.map((p) => (p === "elementId" ? `"data-element-id": elementId` : p));
  return `// ${doc}\n${imports.join("")}export function ${name}({ ${args.join(", ")} }) {\n  return (\n    ${body}\n  );\n}\n`;
}

// Compares a tree with a template. `from(local)` gives the module and name an import stands for. Returns the parts
// that fill the holes, or null.
export function matchBlock(template, node, from) {
  const found = [];
  const sameName = (want, local, scopeName) => {
    if (!FROM[want]) return want === local;
    const f = from(scopeName);
    if (!f) return false;
    const same = SAME[`${f.module} ${f.name}`];
    return same ? same === want : f.name === want && FROM[want].includes(f.module);
  };
  const expr = (a, b) => {
    const h = hole(a);
    if (h) return void found.push([h, b]) || true;
    if (!a || !b || a.type !== b.type) return false;
    if (t.isJSXElement(a)) return element(a, b);
    if (t.isIdentifier(a)) return sameName(a.name, b.name, b.name);
    if (t.isStringLiteral(a) || t.isNumericLiteral(a) || t.isBooleanLiteral(a)) return a.value === b.value;
    if (t.isConditionalExpression(a)) return expr(a.test, b.test) && expr(a.consequent, b.consequent) && expr(a.alternate, b.alternate);
    if (t.isCallExpression(a)) return expr(a.callee, b.callee) && a.arguments.length === b.arguments.length && a.arguments.every((x, i) => expr(x, b.arguments[i]));
    return false;
  };
  const element = (a, b, root = false) => {
    const an = a.openingElement;
    const bn = b.openingElement;
    if (!t.isJSXIdentifier(bn.name) || !sameName(an.name.name, bn.name.name, bn.name.name)) return false;
    let attrs = bn.attributes;
    if (attrs.some((x) => t.isJSXSpreadAttribute(x) || !attrKey(x))) return false;
    const key = attrs.find((x) => attrKey(x) === "key");
    if (key && !root) return false;
    attrs = attrs.filter((x) => x !== key);
    if (attrs.length !== an.attributes.length) return false;
    for (let i = 0; i < attrs.length; i++) {
      if (attrKey(attrs[i]) !== attrKey(an.attributes[i])) return false;
      const [x, y] = [attrValue(an.attributes[i]), attrValue(attrs[i])];
      if (x === null || y === null ? x !== y : !expr(x, y)) return false;
    }
    const [ak, bk] = [kids(a), kids(b)];
    const rest = ak.length && hole(ak[ak.length - 1]) === "children";
    if (rest) {
      const lead = ak.slice(0, -1);
      if (bk.length < lead.length || !lead.every((x, i) => expr(x, bk[i]))) return false;
      const left = bk.slice(lead.length);
      if (!left.length) return lead.length > 0;
      found.push(["children", lead.length ? left.map((n) => (t.isJSXElement(n) || t.isJSXFragment(n) ? n : t.jsxExpressionContainer(n))) : b.children]);
      return true;
    }
    return ak.length === bk.length && ak.every((x, i) => expr(x, bk[i]));
  };
  if (!element(template, node, true)) return null;
  return found;
}

const cloned = (p) => {
  const parent = p.parentPath.isJSXElement() ? p.parent : p.parentPath.isJSXExpressionContainer() && p.parentPath.parentPath.isJSXElement() ? p.parentPath.parent : null;
  if (!parent) return false;
  return parent.openingElement.attributes.some((a) => t.isJSXAttribute(a) && (attrKey(a) === "asChild" || (attrKey(a) === "as" && !t.isStringLiteral(a.value))));
};

export function blocksFile(code, rel) {
  const ast = parse(code, { sourceType: "module", plugins: ["jsx"] });
  const stats = {};
  const used = new Set();
  const dir = path.posix.dirname(rel);
  const plan = new Map();
  const groups = [];
  let program;
  traverse(ast, {
    Program: (p) => void (program = p),
    JSXElement(p) {
      const from = (local) => {
        const b = p.scope.getBinding(local);
        if (!b || b.kind !== "module" || !t.isImportSpecifier(b.path.node)) return null;
        const src = b.path.parent.source.value;
        const { imported } = b.path.node;
        return { name: imported.name ?? imported.value, module: src[0] === "." ? path.posix.join(dir, src) : src };
      };
      for (const b of Object.values(BLOCKS)) {
        const found = matchBlock(b.node, p.node, from);
        if (!found) continue;
        if (cloned(p)) stats.cloned = (stats.cloned || 0) + 1;
        else if (program.scope.hasGlobal(b.name) || program.scope.hasReference(b.name) || program.scope.hasBinding(b.name)) stats.nameTaken = (stats.nameTaken || 0) + 1;
        else plan.set(p.node, { b, found, local: p.node.openingElement.name.name });
        break;
      }
    },
    ConditionalExpression: (p) => void groups.push(alternatives(p.node)),
    Function(p) {
      if (!t.isBlockStatement(p.node.body)) return;
      const all = [];
      p.traverse({ Function: (q) => q.skip(), ReturnStatement: (q) => void alternatives(q.node.argument, all) });
      groups.push(all);
    },
  });
  for (let changed = true; changed; ) {
    changed = false;
    for (const g of groups)
      for (const n of g) {
        const m = plan.get(n);
        if (!m || !g.some((o) => o !== n && o.openingElement.name.name === m.local && plan.get(o)?.b !== m.b)) continue;
        plan.delete(n);
        changed = true;
        stats.keptTogether = (stats.keptTogether || 0) + 1;
      }
  }
  if (!plan.size) return { code, stats, used };
  const before = new Map(Object.entries(program.scope.bindings).map(([k, b]) => [k, b.references]));
  for (const [node, { b, found }] of plan) {
    const key = node.openingElement.attributes.filter((a) => attrKey(a) === "key");
    let children = [];
    const attrs = [];
    for (const [name, value] of found) {
      if (name === "children") children = value;
      else {
        const plain = t.isStringLiteral(value) && !/["\\\n&]/.test(value.value);
        attrs.push(t.jsxAttribute(t.jsxIdentifier(propName(name)), plain ? t.stringLiteral(value.value) : t.jsxExpressionContainer(value)));
      }
    }
    node.openingElement = t.jsxOpeningElement(t.jsxIdentifier(b.name), [...key, ...attrs], !children.length);
    node.closingElement = children.length ? t.jsxClosingElement(t.jsxIdentifier(b.name)) : null;
    node.children = children;
    used.add(b.name);
    stats[b.name] = (stats[b.name] || 0) + 1;
  }
  // Imports the blocks took over go away. The declaration stays when its module does more than define names.
  program.scope.crawl();
  for (const node of [...program.node.body]) {
    if (!t.isImportDeclaration(node) || !node.specifiers.length) continue;
    const had = node.specifiers.length;
    node.specifiers = node.specifiers.filter((s) => !(before.get(s.local.name) > 0 && program.scope.getBinding(s.local.name)?.references === 0));
    if (had && !node.specifiers.length && /(^|\/)(components|icons)\/|AccountFormStyles/.test(path.posix.join(dir, node.source.value))) program.node.body.splice(program.node.body.indexOf(node), 1);
  }
  const at = program.node.body.findLastIndex((n) => t.isImportDeclaration(n)) + 1;
  const decls = [...used].sort().map((name) => {
    const src = path.posix.relative(dir, `${BLOCK_DIR}/${name}.jsx`);
    return t.importDeclaration([t.importSpecifier(t.identifier(name), t.identifier(name))], t.stringLiteral(src[0] === "." ? src : `./${src}`));
  });
  program.node.body.splice(at, 0, ...decls);
  return { code: gen(ast, { jsescOption: { minimal: true } }, code).code + "\n", stats, used };
}

export function run(dir) {
  const total = { files: 0 };
  const used = new Set();
  if (fs.existsSync(path.join(dir, BLOCK_DIR))) throw new Error(`${BLOCK_DIR} already exists`);
  for (const rel of jsxFiles(dir)) {
    const file = path.join(dir, rel);
    if (rel.startsWith("components/")) continue;
    const code = fs.readFileSync(file, "utf8");
    const out = blocksFile(code, rel);
    for (const [k, n] of Object.entries(out.stats)) total[k] = (total[k] || 0) + n;
    if (out.code === code) continue;
    fs.writeFileSync(file, out.code);
    total.files++;
    out.used.forEach((n) => used.add(n));
  }
  fs.mkdirSync(path.join(dir, BLOCK_DIR), { recursive: true });
  for (const name of [...used].sort()) fs.writeFileSync(path.join(dir, BLOCK_DIR, `${name}.jsx`), blockSource(name));
  return total;
}

if (import.meta.url === pathToFileURL(process.argv[1] || "").href) {
  const dir = process.argv[2];
  if (!dir) throw new Error("usage: blocks.mjs <modules dir>");
  console.log(JSON.stringify({ blocks: run(path.resolve(dir)) }));
}
