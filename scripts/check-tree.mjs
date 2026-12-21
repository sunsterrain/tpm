import fs from "node:fs";
import path from "node:path";
import { parse } from "@babel/parser";
import traverse from "@babel/traverse";
const dir = process.argv[2] || "source/modules";
const files = fs
  .readdirSync(dir, { recursive: true })
  .filter((x) => /\.jsx?$/.test(x));
let imports = [],
  exports = {},
  errors = [];
for (let f of files) {
  let ast;
  try {
    ast = parse(fs.readFileSync(dir + "/" + f, "utf8"), {
      sourceType: "module",
      plugins: ["jsx"],
    });
  } catch (e) {
    errors.push([f, e.message]);
    continue;
  }
  const names = (exports[f] = new Set());
  for (let node of ast.program.body) {
    if (node.type === "ImportDeclaration" && node.source.value.startsWith("."))
      imports.push([
        f,
        path.join(path.dirname(f), node.source.value),
        node.specifiers.map((s) => s.imported?.name).filter(Boolean),
      ]);
    if (node.type === "ExportNamedDeclaration") {
      node.specifiers.forEach((s) => names.add(s.exported.name));
      if (node.declaration) {
        names.add(node.declaration.id?.name);
        node.declaration.declarations?.forEach((d) => names.add(d.id.name));
      }
    }
  }
  traverse.default(ast, {
    Program(p) {
      let missing = Object.keys(p.scope.globals).filter(
        (n) =>
          n.length < 3 ||
          n.startsWith("_View") ||
          n.startsWith("dep") ||
          (/Api\d*$|Import\d*$|View\d*$/.test(n) &&
            !["DataView", "ArrayBufferView"].includes(n)),
      );
      if (missing.length) errors.push([f, missing]);
      p.stop();
    },
  });
}
for (const [from, file, keys] of imports) {
  let names = exports[file] || exports[file + ".jsx"] || exports[file + ".js"];
  if (!names && file.endsWith(".json") && fs.existsSync(dir + "/" + file))
    continue;
  if (!names || keys.some((k) => !names.has(k)))
    errors.push([from, file, keys.filter((k) => !names?.has(k))]);
}
console.log(
  files.length,
  "files",
  errors.length,
  "issues",
  errors.slice(0, 14),
);
if (errors.length) process.exitCode = 1;
