import fs from "node:fs";
import { parse } from "@babel/parser";
import walk from "@babel/traverse";
import gen from "@babel/generator";
import * as t from "@babel/types";
const dir = process.argv[2];
let removed = 0;
for (const file of fs
  .readdirSync(dir, { recursive: true })
  .filter((f) => f.endsWith(".jsx"))) {
  const filename = dir + "/" + file,
    ast = parse(fs.readFileSync(filename, "utf8"), {
      sourceType: "module",
      plugins: ["jsx"],
    });
  walk.default(ast, {
    Program(p) {
      for (const node of p.node.body) {
        if (!t.isImportDeclaration(node)) continue;
        // Leave a bare import when every local is unused: registration and cycles may matter.
        node.specifiers = node.specifiers.filter((s) => {
          const b = p.scope.getBinding(s.local.name);
          if (!b || b.referenced || b.constantViolations.length) return true;
          removed++;
          return false;
        });
      }
    },
    ObjectProperty(p) {
      let n = p.node;
      if (
        !n.computed &&
        t.isIdentifier(n.key) &&
        t.isIdentifier(n.value) &&
        n.key.name === n.value.name
      )
        n.shorthand = true;
    },
    CallExpression(p) {
      const c = p.node.callee;
      if (
        !t.isSequenceExpression(c) ||
        c.expressions.length !== 2 ||
        !t.isNumericLiteral(c.expressions[0], { value: 0 })
      )
        return;
      const fn = c.expressions[1];
      if (
        t.isMemberExpression(fn) &&
        t.isIdentifier(fn.object, { name: "React" }) &&
        !fn.computed &&
        /^use[A-Z]|^createElement$|^memo$|^forwardRef$/.test(fn.property.name)
      )
        p.node.callee = fn;
    },
  });
  fs.writeFileSync(
    filename,
    gen.default(ast, { jsescOption: { minimal: true } }).code + "\n",
  );
}
console.log("Removed unused import bindings", removed);
