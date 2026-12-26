// Finds props a component reads that none of its uses passes. That is how a prop dropped or renamed
// on one side only shows up: the component quietly gets undefined and hides part of the screen.
// Props that were never passed in the original app either are listed in optional-props.json.
// Run: npm run check-missing-props            (add -- --update to rewrite the list on purpose)
import fs from "node:fs";
import path from "node:path";
import { parseSync, traverse as babelTraverse } from "@babel/core";

const traverse = babelTraverse.default || babelTraverse;
const root = path.resolve("source");
const listFile = path.resolve("scripts/optional-props.json");
const skippedFolders = ["out", ".next", "node_modules", "public"];

function listFiles(folder) {
  return fs.readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    if (skippedFolders.includes(entry.name)) return [];
    const file = path.join(folder, entry.name);
    if (entry.isDirectory()) return listFiles(file);
    return /\.[jt]sx?$/.test(entry.name) ? [file] : [];
  });
}

const isComponentName = (name) => /^[A-Z]/.test(name || "");

// Names of the props read from an object pattern, leaving out the ones with a default value.
const readPattern = (pattern) =>
  pattern.properties
    .filter(({ type, value }) => type === "ObjectProperty" && value.type !== "AssignmentPattern")
    .map(({ key }) => key.name ?? key.value);

function readProps(functionPath) {
  const parameter = functionPath.node.params[0];
  if (parameter?.type === "ObjectPattern") return readPattern(parameter);
  if (parameter?.type !== "Identifier") return [];
  const references = functionPath.scope.getBinding(parameter.name)?.referencePaths ?? [];
  return references.flatMap(({ node, parent }) => {
    if (parent.type === "MemberExpression" && !parent.computed && parent.object === node) {
      return [parent.property.name];
    }
    const isDestructured =
      parent.type === "VariableDeclarator" && parent.id.type === "ObjectPattern";
    return isDestructured ? readPattern(parent.id) : [];
  });
}

function readComponentName(functionPath) {
  if (functionPath.node.id) return functionPath.node.id.name;
  // const Name = memo(forwardRef(function ...))
  let owner = functionPath.parentPath;
  while (owner.isCallExpression()) owner = owner.parentPath;
  return owner.isVariableDeclarator() ? owner.node.id.name : null;
}

const components = new Map();
const uses = new Map();

for (const file of listFiles(root)) {
  const imports = new Map();
  const tree = parseSync(fs.readFileSync(file, "utf8"), {
    configFile: false,
    babelrc: false,
    sourceType: "module",
    parserOpts: { plugins: ["jsx", "typescript"] },
  });
  traverse(tree, {
    ImportDeclaration({ node }) {
      if (!node.source.value.startsWith(".")) return;
      const importedFile = path.resolve(path.dirname(file), node.source.value);
      for (const { local, imported } of node.specifiers) {
        imports.set(local.name, `${importedFile}#${imported?.name ?? local.name}`);
      }
    },
    Function(functionPath) {
      const name = readComponentName(functionPath);
      if (!isComponentName(name)) return;
      components.set(`${file}#${name}`, { name, props: new Set(readProps(functionPath)) });
    },
    JSXOpeningElement({ node, parent }) {
      if (node.name.type !== "JSXIdentifier" || !isComponentName(node.name.name)) return;
      const key = imports.get(node.name.name) ?? `${file}#${node.name.name}`;
      const passed = new Set(node.attributes.map((attribute) => attribute.name?.name));
      const hasSpread = node.attributes.some(({ type }) => type === "JSXSpreadAttribute");
      if (parent.children.some(({ type, value }) => type !== "JSXText" || value.trim())) {
        passed.add("children");
      }
      const place = `${path.relative(root, file)}:${node.loc.start.line}`;
      if (!uses.has(key)) uses.set(key, []);
      uses.get(key).push({ passed, hasSpread, place });
    },
  });
}

const missing = new Map();
for (const [key, { name, props }] of components) {
  const componentUses = uses.get(key);
  if (!componentUses) continue;
  for (const prop of props) {
    if (componentUses.some(({ passed, hasSpread }) => hasSpread || passed.has(prop))) continue;
    missing.set(`${name} ${prop}`, componentUses[0].place);
  }
}

if (process.argv.includes("--update")) {
  fs.writeFileSync(listFile, `${JSON.stringify([...missing.keys()].sort(), null, 2)}\n`);
}
const optional = new Set(JSON.parse(fs.readFileSync(listFile, "utf8")));
const problems = [...missing].filter(([entry]) => !optional.has(entry));
const outdated = [...optional].filter((entry) => !missing.has(entry));

for (const [entry, place] of problems) {
  const [name, prop] = entry.split(" ");
  console.log(`${name} reads "${prop}", but no use passes it (first use: ${place})`);
}
for (const entry of outdated) console.log(`No longer needed in optional-props.json: ${entry}`);
console.log(
  `${components.size} components checked, ${problems.length} missing props, ${optional.size} known optional`,
);
process.exit(problems.length + outdated.length > 0 ? 1 : 0);
