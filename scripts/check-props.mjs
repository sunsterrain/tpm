// Finds look settings that get lost: a prop that a component neither reads nor turns into a class, so it
// ends up on an HTML element that does not know it (`<StatusDot block />`), and a choice that is not in
// the component's look table (`tone="wrong"`). Both leave the page looking wrong without any error.
// Also finds a `className` given to a component that has its own classes and does not merge them: the
// given one would replace them (`<p className="text-sm" {...props} />` instead of `joinClassNames`).
// Usage: node scripts/check-props.mjs [source]
import fs from "node:fs";
import path from "node:path";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import { possibleStandardNames } from "./html-attributes.mjs";

const traverse = traverseModule.default || traverseModule;
const dir = process.argv[2] || "source";
const files = fs
  .readdirSync(dir, { recursive: true })
  .filter((file) => /\.[jt]sx?$/.test(file) && !/^(out|\.next|node_modules|public)\//.test(file));
const modules = new Map();
for (const file of files) {
  const ast = parse(fs.readFileSync(path.join(dir, file), "utf8"), {
    sourceType: "module",
    plugins: ["jsx", "typescript"],
  });
  const module = { ast, imports: new Map(), values: new Map() };
  modules.set(file, module);
  for (const node of ast.program.body) {
    if (node.type === "ImportDeclaration") {
      if (!node.source.value.startsWith(".")) continue;
      const target = path.normalize(path.join(path.dirname(file), node.source.value));
      for (const one of node.specifiers)
        if (one.type === "ImportSpecifier")
          module.imports.set(one.local.name, [target, one.imported.name || one.imported.value]);
      continue;
    }
    const declaration = node.declaration || node;
    if (declaration.type === "FunctionDeclaration")
      module.values.set(declaration.id.name, declaration);
    if (declaration.type === "VariableDeclaration")
      for (const one of declaration.declarations)
        if (one.id.type === "Identifier" && one.init) module.values.set(one.id.name, one.init);
  }
}

// The declaration behind a name, followed through imports.
function find(file, name) {
  const module = modules.get(file);
  if (!module) return null;
  if (module.values.has(name)) return { file, name, node: module.values.get(name) };
  const from = module.imports.get(name);
  return from ? find(...from) : null;
}

// A look table as Map(prop -> "flag" | Set(choices) | "unknown"), or null when it can't be read.
function table(file, node) {
  if (node?.type === "Identifier") {
    const found = find(file, node.name);
    return found ? table(found.file, found.node) : null;
  }
  if (node?.type !== "ObjectExpression") return null;
  const looks = new Map();
  for (const one of node.properties) {
    if (one.type === "SpreadElement") {
      const inner = table(file, one.argument);
      if (!inner) return null;
      for (const [key, value] of inner) looks.set(key, value);
      continue;
    }
    const key = String(one.key.name ?? one.key.value);
    if (one.value.type === "StringLiteral" || one.value.type === "TemplateLiteral")
      looks.set(key, "flag");
    else {
      const inner = table(file, one.value);
      looks.set(key, inner ? new Set(inner.keys()) : "unknown");
      if (one.value.type === "Identifier" && !inner)
        looks.set(
          key,
          find(file, one.value.name)?.node.type === "StringLiteral" ? "flag" : "unknown",
        );
    }
  }
  return looks;
}

// What a component does with its props: the ones it reads, its look table, and what gets the others.
const known = new Map();
function describe(file, name) {
  const found = find(file, name);
  if (!found) return null;
  const id = `${found.file}#${found.name}`;
  if (known.has(id)) return known.get(id);
  known.set(id, null);
  let node = found.node;
  while (node.type === "CallExpression" && node.arguments[0]) node = node.arguments[0]; // memo, forwardRef
  let [props] = node.params || [];
  if (props?.type === "AssignmentPattern") props = props.left;
  if (!props) return null;
  const read = new Set();
  let rest;
  if (props.type === "Identifier") rest = props.name;
  else if (props.type === "ObjectPattern")
    for (const one of props.properties) {
      if (one.type === "RestElement") rest = one.argument.name;
      else read.add(String(one.key.name ?? one.key.value));
    }
  const result = { id, read, looks: null, rest, targets: [] };
  known.set(id, result);
  if (!rest) return result; // everything else is dropped or unknown
  let passed = rest;
  traverse(node, {
    noScope: true,
    MemberExpression({ node: member }) {
      if (member.object.name === rest && !member.computed) read.add(member.property.name);
    },
    VariableDeclarator({ node: declared }) {
      const call = declared.init;
      if (
        call?.type === "CallExpression" &&
        call.callee.name === "ordered" &&
        call.arguments[0].name === rest
      ) {
        result.looks = table(found.file, call.arguments[1]) || "unknown";
        for (const one of declared.id.properties)
          if (one.key?.name === "rest") passed = one.value.name;
      } else if (call?.name === rest && declared.id.type === "ObjectPattern")
        for (const one of declared.id.properties) {
          if (one.type === "RestElement") passed = one.argument.name;
          else read.add(String(one.key.name ?? one.key.value));
        }
    },
  });
  traverse(node, {
    noScope: true,
    JSXOpeningElement({ node: element }) {
      const tag = element.name.type === "JSXIdentifier" ? element.name.name : null;
      if (
        !element.attributes.some(
          (one) => one.type === "JSXSpreadAttribute" && [passed, rest].includes(one.argument.name),
        )
      )
        return;
      result.targets.push(
        tag && !find(found.file, tag) && /^(as|Tag|Component|Element)$/i.test(tag)
          ? "div"
          : [found.file, tag],
      );
    },
  });
  return result;
}

const SVG_ONLY =
  /^(fill|stroke|d|viewBox|fillRule|clipRule|transform|mask|x|y|rx|ry|cx|cy|r)$|^stroke[A-Z]/;
const SVG_TAGS =
  /^(svg|g|path|rect|circle|ellipse|line|polyline|polygon|text|tspan|defs|use|stop|mask|clipPath|linearGradient|radialGradient)$/;
// The original puts these on the page too, so they stay: the "Try for free" button of the landing page
// and list items in Markdown.
const inOriginal = new Set(["theme button", "ordered li"]);

const problems = new Set();
let checked = 0;
function follow(where, file, tag, name, values, depth = 0) {
  if (!tag || depth > 12) return;
  if (/^[a-z]/.test(tag)) {
    if (inOriginal.has(`${name} ${tag}`)) return;
    const wrongKind = SVG_ONLY.test(name) && !SVG_TAGS.test(tag);
    if (wrongKind || (!possibleStandardNames.has(name) && !/^(data-|aria-|on[A-Z])/.test(name)))
      problems.add(`${where}: "${name}" ends up on <${tag}>`);
    return;
  }
  const component = describe(file, tag);
  if (name === "extraClassName" && component?.looks) return;
  if (!component || component.read.has(name) || component.looks === "unknown") return;
  const look = component.looks?.get(name);
  if (look) {
    if (look instanceof Set)
      for (const value of values || [])
        if (!look.has(value))
          problems.add(
            `${where}: ${name}="${value}" is not a choice of ${component.id.split("#")[1]}`,
          );
    return;
  }
  for (const target of component.targets)
    follow(where, ...(target === "div" ? [file, "div"] : target), name, values, depth + 1);
}

// Whether a `className` given to this component replaces the classes it has itself, or is dropped.
function losesClasses(file, tag, depth = 0) {
  if (!tag || depth > 12) return false;
  const component = describe(file, tag);
  if (!component || component.read.has("className") || component.looks) return false;
  let lost = false;
  traverse(find(file, tag).node, {
    noScope: true,
    JSXOpeningElement({ node: element }) {
      const spread = element.attributes.some(
        (one) => one.type === "JSXSpreadAttribute" && one.argument.name === component.rest,
      );
      if (!spread) return;
      if (element.attributes.some((one) => one.name?.name === "className")) lost = true;
      else if (/^[A-Z]/.test(element.name.name || ""))
        lost ||= losesClasses(find(file, tag).file, element.name.name, depth + 1);
    },
  });
  return lost;
}

// The constant values an attribute can have, or null.
function constants(value) {
  if (!value) return ["true"];
  const node = value.type === "JSXExpressionContainer" ? value.expression : value;
  if (node.type === "StringLiteral" || node.type === "NumericLiteral") return [String(node.value)];
  if (node.type === "ConditionalExpression")
    return [node.consequent, node.alternate].flatMap((one) => constants(one) || []);
  return null;
}

for (const [file, { ast }] of modules)
  traverse(ast, {
    noScope: true,
    JSXOpeningElement({ node }) {
      if (node.name.type !== "JSXIdentifier") return;
      for (const one of node.attributes) {
        if (one.type !== "JSXAttribute" || one.name.type !== "JSXIdentifier") continue;
        const name = one.name.name;
        if (
          name === "className" &&
          /^[A-Z]/.test(node.name.name) &&
          losesClasses(file, node.name.name)
        )
          problems.add(
            `${file}:${node.loc.start.line} <${node.name.name}>: "className" replaces the classes of the component`,
          );
        if (["key", "ref", "children", "className", "as"].includes(name)) continue;
        checked++;
        follow(
          `${file}:${node.loc.start.line} <${node.name.name}>`,
          file,
          node.name.name,
          name,
          constants(one.value),
        );
      }
    },
  });
console.log(`${checked} props checked, ${problems.size} lost`);
for (const problem of problems) console.log(`  ${problem}`);
process.exit(problems.size ? 1 : 0);
