// Read-only survey of code that could use a native React or Next.js feature instead of raw HTML or
// imperative DOM calls. It changes nothing. Usage: node scripts/native-report.mjs <modules dir> [pages dir] [out.json]
import fs from "node:fs";
import path from "node:path";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import * as t from "@babel/types";

const traverse = traverseModule.default || traverseModule;
const OPTIONS = { sourceType: "module", plugins: ["jsx"], errorRecovery: true };
const root = path.resolve(process.argv[2] || "source/modules");
const extra = process.argv[3] ? path.resolve(process.argv[3]) : null;
const out = process.argv[4];

const files = (dir) => (dir && fs.existsSync(dir) ? fs.readdirSync(dir, { recursive: true }).filter((f) => /\.(jsx|js)$/.test(f)).map((f) => [dir, f]) : []);
const found = {};
const add = (kind, file, line, note = "") => ((found[kind] ||= []).push({ file, line, note }));

const attr = (el, name) => el.openingElement.attributes.find((a) => t.isJSXAttribute(a) && a.name.name === name);
const attrValue = (a) => {
  if (!a?.value) return true;
  if (t.isStringLiteral(a.value)) return a.value.value;
  if (t.isJSXExpressionContainer(a.value) && t.isStringLiteral(a.value.expression)) return a.value.expression.value;
  return null; // dynamic
};
const tagName = (el) => (t.isJSXIdentifier(el.openingElement.name) ? el.openingElement.name.name : null);
const isJsx = (n) => t.isJSXElement(n) || t.isJSXFragment(n);
const returnsJsx = (fn) => {
  if (!fn) return false;
  if (isJsx(fn.body)) return true;
  let hit = false;
  if (t.isBlockStatement(fn.body)) for (const s of fn.body.body) if (t.isReturnStatement(s) && s.argument && (isJsx(s.argument) || (t.isParenthesizedExpression(s.argument) && isJsx(s.argument.expression)))) hit = true;
  return hit;
};

for (const [dir, rel] of [...files(root).map((f) => [root, f[1]]), ...files(extra)]) {
  const file = path.relative(path.dirname(root), path.join(dir, rel)).split(path.sep).join("/");
  let ast;
  try {
    ast = parse(fs.readFileSync(path.join(dir, rel), "utf8"), OPTIONS);
  } catch {
    continue;
  }
  traverse(ast, {
    JSXElement(p) {
      const tag = tagName(p.node);
      const line = p.node.loc?.start.line;
      if (tag === "a") {
        const href = attrValue(attr(p.node, "href"));
        const kind = href === null ? "dynamic" : typeof href !== "string" ? "none" : /^(https?:)?\/\//.test(href) || /^(mailto|tel):/.test(href) ? "external" : href.startsWith("#") ? "hash" : "internal";
        add(`a:${kind}`, file, line, typeof href === "string" ? href : "");
      } else if (tag === "img") add(`img:${attrValue(attr(p.node, "src")) === null ? "dynamic" : "static"}`, file, line);
      else if (tag === "title" || tag === "meta" || tag === "link" || tag === "base") add(`head:${tag}`, file, line);
      else if (tag === "script") add("script:tag", file, line);
      else if (tag === "style") add("style:tag", file, line);
      else if (tag === "iframe" || tag === "video" || tag === "audio" || tag === "canvas") add(`media:${tag}`, file, line);
      else if (tag === "form" && !attr(p.node, "onSubmit")) add("form:no-submit-handler", file, line);
      if (attr(p.node, "dangerouslySetInnerHTML")) add("html:dangerouslySetInnerHTML", file, line, tag || "");
      for (const a of p.node.openingElement.attributes) if (t.isJSXAttribute(a) && a.name.name === "href" && tag && tag !== "a") add("href-on-other-tag", file, line, tag);
    },
    CallExpression(p) {
      const c = p.node.callee;
      const line = p.node.loc?.start.line;
      if (t.isMemberExpression(c) && t.isIdentifier(c.object, { name: "document" }) && t.isIdentifier(c.property)) {
        const name = c.property.name;
        if (name === "createElement") {
          const a = p.node.arguments[0];
          add(`document.createElement:${t.isStringLiteral(a) ? a.value : "dynamic"}`, file, line);
        } else add(`document.${name}`, file, line);
      }
      if (t.isMemberExpression(c) && t.isIdentifier(c.object, { name: "window" }) && t.isIdentifier(c.property, { name: "open" })) add("window.open", file, line);
      if (t.isMemberExpression(c) && t.isIdentifier(c.property) && /^(appendChild|removeChild|insertBefore|setAttribute|removeAttribute|remove|append|prepend)$/.test(c.property.name) && !t.isIdentifier(c.object, { name: "document" })) add(`dom.${c.property.name}`, file, line);
      if (t.isMemberExpression(c) && c.property.name === "classList") add("classList", file, line);
      if (t.isMemberExpression(c) && t.isMemberExpression(c.object) && t.isIdentifier(c.object.property, { name: "classList" })) add(`classList.${c.property.name}`, file, line);
    },
    AssignmentExpression(p) {
      const l = p.node.left;
      const line = p.node.loc?.start.line;
      if (!t.isMemberExpression(l)) return;
      const text = (n) => (t.isIdentifier(n) ? n.name : t.isMemberExpression(n) ? `${text(n.object)}.${n.computed ? "[]" : text(n.property)}` : t.isThisExpression(n) ? "this" : "?");
      const s = text(l);
      if (/^(window\.)?location(\.(href|pathname|search|hash))?$/.test(s)) add("navigation:location-assign", file, line, s);
      else if (s === "document.title") add("document.title=", file, line);
      else if (/^document\.(body|documentElement)\.(style|className|dataset)/.test(s)) add("document.body/html style", file, line, s);
      else if (/\.innerHTML$/.test(s)) add("innerHTML=", file, line, s);
      else if (/\.style\.[A-Za-z]+$/.test(s)) add("element.style=", file, line, s);
    },
    MemberExpression(p) {
      const o = p.node.object,
        pr = p.node.property;
      const line = p.node.loc?.start.line;
      if (t.isIdentifier(o, { name: "history" }) && t.isIdentifier(pr) && /^(pushState|replaceState|back|forward|go)$/.test(pr.name)) add(`history.${pr.name}`, file, line);
      if (t.isMemberExpression(o) && t.isIdentifier(o.object, { name: "window" }) && t.isIdentifier(o.property, { name: "history" })) add(`history.${pr.name}`, file, line);
    },
    ImportDeclaration(p) {
      const s = p.node.source.value;
      if (/^next\/(router|navigation|link|image|head|script|font|dynamic)/.test(s)) add(`uses:${s}`, file, p.node.loc?.start.line);
    },
    "FunctionDeclaration|VariableDeclarator"(p) {
      const n = p.node;
      const name = t.isFunctionDeclaration(n) ? n.id?.name : t.isIdentifier(n.id) ? n.id.name : null;
      const fn = t.isFunctionDeclaration(n) ? n : n.init && (t.isArrowFunctionExpression(n.init) || t.isFunctionExpression(n.init)) ? n.init : null;
      if (name && fn && /^render[A-Z]/.test(name) && returnsJsx(fn)) add("render-function", file, n.loc?.start.line, name);
    },
    NewExpression(p) {
      if (t.isIdentifier(p.node.callee, { name: "Image" })) add("new Image()", file, p.node.loc?.start.line);
      if (t.isIdentifier(p.node.callee, { name: "MutationObserver" })) add("MutationObserver", file, p.node.loc?.start.line);
    },
  });
  traverse.cache.clear();
}

const summary = Object.fromEntries(Object.entries(found).sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => [k, { count: v.length, files: new Set(v.map((x) => x.file)).size }]));
if (out) fs.writeFileSync(out, JSON.stringify({ summary, found }, null, 1));
console.log(JSON.stringify(summary, null, 1));
