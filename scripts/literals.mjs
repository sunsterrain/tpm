#!/usr/bin/env node
// Minifier literals back to what a person writes:
//   !0 -> true, !1 -> false
//   void 0 -> undefined           (only where no local binding named `undefined` is in scope)
//   void 0 === x -> x === undefined, "string" == typeof x -> typeof x == "string", null != x -> x != null
// Each rewrite produces the same value. Swapping the sides of an equality check is safe only
// because the moved side is a literal, which has no side effects, so the other operand is still
// evaluated exactly once and in the same place. Indirect calls like `(0, x.y)()` are left alone
// on purpose, since rewriting them would change `this`.
//
//   node scripts/literals.mjs <dir>
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import generateModule from "@babel/generator";
import * as t from "@babel/types";

const traverse = traverseModule.default || traverseModule;
const gen = generateModule.default || generateModule;
const EQ = new Set(["===", "!==", "==", "!="]);

const isUndef = (node, scope) => t.isIdentifier(node, { name: "undefined" }) && !scope.getBinding("undefined");
const isLit = (node, scope) =>
  t.isStringLiteral(node) || t.isNumericLiteral(node) || t.isNullLiteral(node) || t.isBooleanLiteral(node) || isUndef(node, scope);

export function literals(code) {
  const ast = parse(code, { sourceType: "module", plugins: ["jsx"] });
  const stats = { booleans: 0, undefineds: 0, swapped: 0 };
  traverse(ast, {
    UnaryExpression: {
      exit(p) {
        const { operator, argument } = p.node;
        if (operator === "!" && t.isNumericLiteral(argument) && (argument.value === 0 || argument.value === 1)) {
          p.replaceWith(t.booleanLiteral(argument.value === 0));
          stats.booleans++;
        } else if (operator === "void" && t.isNumericLiteral(argument, { value: 0 }) && !p.scope.getBinding("undefined")) {
          p.replaceWith(t.identifier("undefined"));
          stats.undefineds++;
        }
      },
    },
    BinaryExpression: {
      exit(p) {
        const { operator, left, right } = p.node;
        if (!EQ.has(operator) || !isLit(left, p.scope) || isLit(right, p.scope)) return;
        p.node.left = right;
        p.node.right = left;
        stats.swapped++;
      },
    },
  });
  const changed = stats.booleans + stats.undefineds + stats.swapped > 0;
  return { code: changed ? gen(ast, { jsescOption: { minimal: true } }).code + "\n" : code, changed, stats };
}

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/\.(jsx?|mjs)$/.test(e.name)) out.push(p);
  }
  return out;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const total = { files: 0, booleans: 0, undefineds: 0, swapped: 0 };
  for (const file of walk(process.argv[2]).sort()) {
    const code = fs.readFileSync(file, "utf8");
    if (!/!\s*[01]\b|void\s+0|(===?|!==?)/.test(code)) continue;
    const r = literals(code);
    if (!r.changed) continue;
    fs.writeFileSync(file, r.code);
    total.files++;
    for (const k of ["booleans", "undefineds", "swapped"]) total[k] += r.stats[k];
  }
  console.log(`literals: ${JSON.stringify(total)}`);
}
