// Turn comma-joined code back into statements.
//
// Bundlers fold statements into comma expressions to save bytes:
//     return setReady(true), load(), <Page />;
//     ok && (a(), b());
//     if (init(), ready) { ... }
// Every rewrite here keeps evaluation order and the value the surrounding code reads:
//   - `a, b, c;`                    becomes three statements,
//   - `return (a, b);` / `throw`    becomes `a; return b;`,
//   - `if ((a, b)) ...`             becomes `a; if (b) ...`,
//   - `() => (a, b)`                becomes `() => { a; return b; }`,
//   - `const x = (a, b);`           becomes `a; const x = b;`,
//   - `t ? (a, b) : c;` and `t && (a, b);` used as statements become `if` statements.
// Left alone on purpose: `(0, obj.fn)(...)` (it drops `this`), sequences inside larger expressions, and
// statements whose parent cannot take extra statements (labels, `for` heads).
//   node scripts/statements.mjs <modules dir>
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import generate from "@babel/generator";
import * as t from "@babel/types";

const traverse = traverseModule.default || traverseModule;
const gen = generate.default || generate;

const isLoopBody = (p) => p.parentPath.isLoop() && p.key === "body";
// can this statement slot take several statements (directly or wrapped in a block)?
const canExpand = (p) => p.inList || p.parentPath.isIfStatement() || isLoopBody(p);
const dropsNothing = (e) => t.isNumericLiteral(e) || t.isStringLiteral(e) || t.isBooleanLiteral(e) || t.isNullLiteral(e) || (t.isUnaryExpression(e, { operator: "void" }) && t.isNumericLiteral(e.argument));

const hasSeq = (e) =>
  t.isSequenceExpression(e) ||
  (t.isConditionalExpression(e) && (hasSeq(e.consequent) || hasSeq(e.alternate))) ||
  (t.isLogicalExpression(e) && (e.operator === "&&" || e.operator === "||") && hasSeq(e.right));

// the statements that run `e` when its value is not used
function effects(e) {
  if (t.isSequenceExpression(e)) return e.expressions.flatMap(effects);
  if (dropsNothing(e)) return [];
  if (t.isConditionalExpression(e) && hasSeq(e)) {
    const branch = (x) => {
      const s = effects(x);
      return s.length === 1 && !t.isBlockStatement(s[0]) ? s[0] : t.blockStatement(s);
    };
    const alternate = effects(e.alternate);
    return [t.ifStatement(e.test, branch(e.consequent), alternate.length ? branch(e.alternate) : null)];
  }
  if (t.isLogicalExpression(e) && (e.operator === "&&" || e.operator === "||") && hasSeq(e)) {
    const test = e.operator === "&&" ? e.left : t.unaryExpression("!", e.left);
    return [t.ifStatement(test, t.blockStatement(effects(e.right)))];
  }
  return [t.expressionStatement(e)];
}

function put(p, statements) {
  if (p.inList) p.replaceWithMultiple(statements);
  else p.replaceWith(statements.length === 1 ? statements[0] : t.blockStatement(statements));
}

export function statementsFromSequences(code) {
  let text = code;
  const stats = { statements: 0, returns: 0, ifs: 0, arrows: 0, declarations: 0 };
  for (let round = 0; round < 8; round++) {
    const ast = parse(text, { sourceType: "module", plugins: ["jsx"] });
    let changed = 0;
    traverse(ast, {
      ExpressionStatement(p) {
        if (!hasSeq(p.node.expression) || !canExpand(p)) return;
        put(p, effects(p.node.expression));
        stats.statements++;
        changed++;
      },
      "ReturnStatement|ThrowStatement"(p) {
        const a = p.node.argument;
        if (!t.isSequenceExpression(a) || !canExpand(p)) return;
        const lead = a.expressions.slice(0, -1).flatMap(effects);
        const last = a.expressions.at(-1);
        put(p, [...lead, t.isReturnStatement(p.node) ? t.returnStatement(last) : t.throwStatement(last)]);
        stats.returns++;
        changed++;
      },
      IfStatement(p) {
        const test = p.node.test;
        if (!t.isSequenceExpression(test) || !canExpand(p)) return;
        const lead = test.expressions.slice(0, -1).flatMap(effects);
        p.node.test = test.expressions.at(-1);
        put(p, [...lead, p.node]);
        stats.ifs++;
        changed++;
      },
      ArrowFunctionExpression(p) {
        const body = p.node.body;
        if (!t.isSequenceExpression(body)) return;
        p.node.body = t.blockStatement([...body.expressions.slice(0, -1).flatMap(effects), t.returnStatement(body.expressions.at(-1))]);
        stats.arrows++;
        changed++;
      },
      VariableDeclaration(p) {
        const [d] = p.node.declarations;
        if (p.node.declarations.length !== 1 || !t.isSequenceExpression(d.init) || !p.inList || !t.isIdentifier(d.id)) return;
        const lead = d.init.expressions.slice(0, -1).flatMap(effects);
        d.init = d.init.expressions.at(-1);
        p.insertBefore(lead);
        stats.declarations++;
        changed++;
      },
    });
    if (!changed) break;
    text = gen(ast, { jsescOption: { minimal: true } }).code + "\n";
  }
  return { code: text, stats };
}

export function statementsDir(dir) {
  const total = { files: 0, statements: 0, returns: 0, ifs: 0, arrows: 0, declarations: 0 };
  for (const rel of fs.readdirSync(dir, { recursive: true }).filter((x) => x.endsWith(".jsx"))) {
    const file = path.join(dir, rel);
    const before = fs.readFileSync(file, "utf8");
    if (!before.includes(",")) continue;
    const { code, stats } = statementsFromSequences(before);
    if (code === before) continue;
    fs.writeFileSync(file, code);
    total.files++;
    for (const k of Object.keys(stats)) total[k] += stats[k];
  }
  return total;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) console.log("statements:", JSON.stringify(statementsDir(process.argv[2])));
