// Write JSX the way a person would.
//
// The recovery emits element trees as compiled call shapes turned back into JSX:
//     <ul className={"list"}>{[<li>{"One"}</li>, <li>{<b />}</li>]}</ul>
// This pass rewrites only forms that compile to the same React children:
//   - a sole child `{[a, b]}` becomes the siblings `a b` (the original call was `jsxs(..., {children: [a, b]})`,
//     which is exactly what sibling children compile to; the array form also raised key warnings),
//   - `{<El />}` becomes `<El />`,
//   - `{"text"}` becomes plain text when the text is plain and no text neighbours it
//     (neighbouring text would merge into one DOM text node),
//   - `attr={"value"}` becomes `attr="value"` when the value has nothing JSX would reinterpret
//     (quotes, `&` entities, line breaks, control characters).
// Nothing else is touched: arrays with spreads or holes, arrays next to other children, template literals,
// conditionals and calls all stay as they are.
//   node scripts/jsx-natural.mjs <modules dir>
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import generate from "@babel/generator";
import * as t from "@babel/types";

const traverse = traverseModule.default || traverseModule;
const gen = generate.default || generate;

const isElement = (n) => t.isJSXElement(n) || t.isJSXFragment(n);
const container = (expression) => t.jsxExpressionContainer(expression);
// whitespace-only text with a line break is dropped by JSX, so it carries no content
const isIgnorableText = (n) => t.isJSXText(n) && /^\s*$/.test(n.value) && /[\r\n]/.test(n.value);
// text that is the same string everywhere: no entity, brace, angle bracket, edge space or control char
const BAD = "\\u0000-\\u001f\\u007f\\u0085\\u2028\\u2029";
const SAFE_TEXT = new RegExp(`^(?:[^\\s{}<>&]|[^\\s{}<>&][^{}<>&${BAD}]*[^\\s{}<>&])$`, "u");
const SAFE_ATTR = new RegExp(`^[^"&${BAD}]+$`, "u");

const isTextLike = (n) => (t.isJSXText(n) && !isIgnorableText(n)) || (t.isJSXExpressionContainer(n) && (t.isStringLiteral(n.expression) || t.isTemplateLiteral(n.expression)));

export function naturalise(code) {
  const ast = parse(code, { sourceType: "module", plugins: ["jsx"] });
  const stats = { arrays: 0, elements: 0, text: 0, attrs: 0 };
  traverse(ast, {
    JSXAttribute(p) {
      const v = p.node.value;
      if (!t.isJSXExpressionContainer(v) || !t.isStringLiteral(v.expression)) return;
      const s = v.expression.value;
      if (!SAFE_ATTR.test(s)) return;
      const lit = t.stringLiteral(s);
      lit.extra = { raw: JSON.stringify(s), rawValue: s };
      p.node.value = lit;
      stats.attrs++;
    },
    "JSXElement|JSXFragment": {
      exit(p) {
        let kids = p.node.children;
        // 1. a sole array child becomes siblings
        const real = kids.filter((k) => !isIgnorableText(k));
        if (real.length === 1 && t.isJSXExpressionContainer(real[0]) && t.isArrayExpression(real[0].expression)) {
          const items = real[0].expression.elements;
          if (items.length && items.every((e) => e && !t.isSpreadElement(e))) {
            kids = items.map((e) => (isElement(e) ? e : container(e)));
            stats.arrays++;
          }
        }
        // 2. single-element containers
        kids = kids.map((k) => {
          if (t.isJSXExpressionContainer(k) && isElement(k.expression)) {
            stats.elements++;
            return k.expression;
          }
          return k;
        });
        // 3. plain text, only when no text sits next to it
        kids = kids.map((k, i) => {
          if (!t.isJSXExpressionContainer(k) || !t.isStringLiteral(k.expression) || !SAFE_TEXT.test(k.expression.value)) return k;
          if (isTextLike(kids[i - 1]) || isTextLike(kids[i + 1])) return k;
          stats.text++;
          return t.jsxText(k.expression.value);
        });
        if (kids !== p.node.children) p.node.children = kids;
      },
    },
  });
  return { code: gen(ast, { jsescOption: { minimal: true } }).code + "\n", stats };
}

export function jsxNaturalDir(dir) {
  const total = { files: 0, arrays: 0, elements: 0, text: 0, attrs: 0 };
  for (const rel of fs.readdirSync(dir, { recursive: true }).filter((x) => x.endsWith(".jsx"))) {
    const file = path.join(dir, rel);
    const before = fs.readFileSync(file, "utf8");
    const { code, stats } = naturalise(before);
    if (code === before) continue;
    fs.writeFileSync(file, code);
    total.files++;
    for (const k of Object.keys(stats)) total[k] += stats[k];
  }
  return total;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) console.log("jsx-natural:", JSON.stringify(jsxNaturalDir(process.argv[2])));
