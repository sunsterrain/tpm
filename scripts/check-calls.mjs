// Follows calls between our own files. Every key taken from a function's result must be returned by
// that function, and every key passed in an options object must be one the function reads.
// A prop given twice to the same element is reported too: the first value would be lost.
// Run: npm run check-calls
import fs from "node:fs";
import path from "node:path";
import { parseSync, traverse as babelTraverse } from "@babel/core";

const traverse = babelTraverse.default || babelTraverse;
const root = path.resolve("source");
const skippedFolders = ["out", ".next", "node_modules", "public"];

function listFiles(folder) {
  return fs.readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    if (skippedFolders.includes(entry.name)) return [];
    const file = path.join(folder, entry.name);
    if (entry.isDirectory()) return listFiles(file);
    return /\.[jt]sx?$/.test(entry.name) ? [file] : [];
  });
}

const keyName = (property) => property.key?.name || property.key?.value;

function readParameters(node) {
  let parameter = node.params[0];
  if (parameter?.type === "AssignmentPattern") parameter = parameter.left;
  if (parameter?.type !== "ObjectPattern") return null;
  if (parameter.properties.some((property) => property.type === "RestElement")) return null;
  return new Set(parameter.properties.map(keyName));
}

function readResultKeys(functionPath) {
  const keys = new Set();
  let isKnown = true;
  const addResult = (result) => {
    if (!result || result.type === "NullLiteral") return;
    if (result.type !== "ObjectExpression") isKnown = false;
    for (const property of result.properties || []) {
      if (property.type === "SpreadElement" || property.computed) isKnown = false;
      else keys.add(keyName(property));
    }
  };
  if (functionPath.node.body.type === "BlockStatement") {
    functionPath.traverse({
      Function: (inner) => inner.skip(),
      ReturnStatement: (statement) => addResult(statement.node.argument),
    });
  } else addResult(functionPath.node.body);
  return isKnown && keys.size > 0 ? keys : null;
}

const describe = (functionPath) => ({
  parameters: readParameters(functionPath.node),
  resultKeys: readResultKeys(functionPath),
});

function readNames(file, tree) {
  const names = new Map();
  const resolve = (source) => path.resolve(path.dirname(file), source);
  traverse(tree, {
    Program(program) {
      for (const [name, { path: binding }] of Object.entries(program.scope.bindings)) {
        if (binding.isFunctionDeclaration()) names.set(name, describe(binding));
        else if (binding.isVariableDeclarator() && binding.get("init").isFunction?.())
          names.set(name, describe(binding.get("init")));
        else if (binding.isImportSpecifier() && binding.parent.source.value.startsWith("."))
          names.set(name, {
            file: resolve(binding.parent.source.value),
            name: binding.node.imported.name,
          });
      }
    },
    ExportNamedDeclaration({ node }) {
      for (const { exported, local } of node.specifiers)
        names.set(`export ${exported.name}`, {
          file: node.source ? resolve(node.source.value) : file,
          name: local.name,
        });
    },
  });
  return names;
}

const files = listFiles(root);
const trees = new Map(
  files.map((file) => [
    file,
    parseSync(fs.readFileSync(file, "utf8"), {
      filename: file,
      babelrc: false,
      configFile: false,
      parserOpts: { plugins: ["jsx", "typescript"] },
      sourceType: "module",
    }),
  ]),
);
const namesByFile = new Map(files.map((file) => [file, readNames(file, trees.get(file))]));

function findFunction(file, name, depth = 0) {
  const names = namesByFile.get(file);
  const found = (depth > 0 && names?.get(`export ${name}`)) || names?.get(name);
  if (!found || depth > 6) return null;
  return found.file ? findFunction(found.file, found.name, depth + 1) : found;
}

let checked = 0;
let lost = 0;
function check(place, functionName, verb, known, property) {
  if (property.computed || /^(Rest|Spread)Element$/.test(property.type)) return;
  checked++;
  if (known.has(keyName(property))) return;
  lost++;
  console.log(`${place}: ${functionName} ${verb} no ${keyName(property)}`);
}

for (const [file, tree] of trees)
  traverse(tree, {
    JSXOpeningElement({ node }) {
      const seen = new Set();
      for (const { name, loc } of node.attributes) {
        if (!name) continue;
        checked++;
        if (seen.has(name.name)) {
          lost++;
          const place = `${path.relative(root, file)}:${loc.start.line}`;
          console.log(`${place}: ${node.name.name} is given ${name.name} twice`);
        }
        seen.add(name.name);
      }
    },
    CallExpression(call) {
      const { callee, arguments: values } = call.node;
      if (callee.type !== "Identifier") return;
      if (call.scope.getBinding(callee.name)?.scope.path.type !== "Program") return;
      const found = findFunction(file, callee.name);
      if (!found) return;
      const place = `${path.relative(root, file)}:${callee.loc.start.line}`;
      const parent = call.parentPath.isAwaitExpression()
        ? call.parentPath.parentPath
        : call.parentPath;
      const isUnpacked = parent.isVariableDeclarator() && parent.node.id.type === "ObjectPattern";
      if (isUnpacked && found.resultKeys)
        for (const property of parent.node.id.properties)
          check(place, callee.name, "returns", found.resultKeys, property);
      if (found.parameters && values[0]?.type === "ObjectExpression")
        for (const property of values[0].properties)
          check(place, callee.name, "reads", found.parameters, property);
    },
  });
console.log(`${checked} keys and props checked, ${lost} lost`);
process.exitCode = lost ? 1 : 0;
