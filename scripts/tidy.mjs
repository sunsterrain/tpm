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
      // Bundlers leave a dead `a, b, c;` statement of bare identifiers, plus wrapper
      // constants around imports nobody reads. Drop both so unused library imports
      // (private date-fns helpers, for one) can be removed below.
      p.traverse({
        SequenceExpression(q) {
          if (!t.isExpressionStatement(q.parent) || !t.isProgram(q.parentPath.parent))
            return;
          const keep = q.node.expressions.filter((x) => !t.isIdentifier(x));
          if (keep.length === q.node.expressions.length) return;
          if (keep.length === 0) q.parentPath.remove();
          else if (keep.length === 1) q.replaceWith(keep[0]);
          else q.node.expressions = keep;
        },
      });
      p.scope.crawl();
      for (const node of [...p.node.body]) {
        if (!t.isVariableDeclaration(node) || node.declarations.length !== 1) continue;
        const [d] = node.declarations;
        if (!t.isIdentifier(d.id) || !d.init) continue;
        const b = p.scope.getBinding(d.id.name);
        if (!b || b.referenced || b.constantViolations.length) continue;
        const isImportRead = (x) =>
          t.isIdentifier(x) && p.scope.getBinding(x.name)?.path.isImportNamespaceSpecifier();
        const pure =
          isImportRead(d.init) ||
          (t.isObjectExpression(d.init) &&
            d.init.properties.every(
              (q) => t.isObjectProperty(q) && t.isMemberExpression(q.value) && isImportRead(q.value.object),
            ));
        if (!pure) continue;
        p.node.body.splice(p.node.body.indexOf(node), 1);
      }
      p.scope.crawl();
      for (const node of [...p.node.body]) {
        if (!t.isImportDeclaration(node)) continue;
        const had = node.specifiers.length;
        // Leave a bare import when every local is unused: registration and cycles may matter.
        node.specifiers = node.specifiers.filter((s) => {
          const b = p.scope.getBinding(s.local.name);
          if (!b || b.referenced || b.constantViolations.length) return true;
          removed++;
          return false;
        });
        // date-fns carries no registration side effects: drop an emptied import entirely.
        if (had && !node.specifiers.length && /^date-fns(\/_lib\/.*)?$/.test(node.source.value))
          p.node.body.splice(p.node.body.indexOf(node), 1);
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
