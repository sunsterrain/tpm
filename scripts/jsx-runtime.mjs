#!/usr/bin/env node
// Direct jsx-runtime calls and fragments become JSX.
//
// The bundle compiled JSX into calls on react/jsx-runtime. The JSX passes turn almost all of them back, but a few
// shapes are left: fragments written as `<ReactJsxRuntime.Fragment>`, and calls whose element type is not a plain
// component name (a tag picked by a condition, an icon picked from props, an inline function component) or that sit
// in an array of children. This pass writes them as JSX that compiles to the same calls:
//
//   <NS.Fragment>...</NS.Fragment>             ->  <>...</>
//   (0, NS.jsx)(Comp, { a, children: x }, k)   ->  <Comp a={a} key={k}>{x}</Comp>
//   (0, NS.jsxs)(T, { children: [a, b] })      ->  <T>{a}{b}</T>            (static children stay static)
//   return (0, NS.jsxs)(c ? "button" : "div", p)  ->  const Tag = c ? "button" : "div"; return <Tag ...>
//
// A call is only rewritten when the JSX compiles back to the identical call: props are a plain object literal with
// valid attribute names, `children` (if any) is the last property, no `key` inside props, jsx has a single child and
// jsxs an array literal of children. A type that is not a capitalised name or member expression is hoisted into a
// capitalised const right before the enclosing statement, in the same function, and only when moving it there cannot
// change what it evaluates to: it is a function expression whose free names are all visible there, or it is built
// only from literals, `&&`, `||`, `??`, `?:` and local names that are never reassigned and are already declared there.
// When the namespace import is no longer referenced it stays as a bare `import "react/jsx-runtime"`, so module
// evaluation order is unchanged.
//
//   node scripts/jsx-runtime.mjs <modules dir>
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import generate from "@babel/generator";
import * as t from "@babel/types";

const traverse = traverseModule.default || traverseModule;
const gen = generate.default || generate;
const RUNTIME = "react/jsx-runtime";
const ATTR = /^[A-Za-z_$][\w$]*(-[\w$]+)*$/;

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// The namespace binding name when `node` is `NS.<member>` (optionally inside `(0, ...)`) on the jsx-runtime namespace.
function runtimeMember(p, node, member) {
  if (t.isSequenceExpression(node) && node.expressions.length === 2 && t.isNumericLiteral(node.expressions[0], { value: 0 })) node = node.expressions[1];
  if (!t.isMemberExpression(node) || node.computed || !t.isIdentifier(node.object) || !t.isIdentifier(node.property)) return null;
  if (!member.includes(node.property.name)) return null;
  const b = p.scope.getBinding(node.object.name);
  if (!b || b.kind !== "module" || !t.isImportNamespaceSpecifier(b.path.node) || b.path.parent.source.value !== RUNTIME) return null;
  return node.property.name;
}

function jsxName(node) {
  if (t.isIdentifier(node)) return t.jsxIdentifier(node.name);
  if (t.isMemberExpression(node) && !node.computed && t.isIdentifier(node.property)) {
    const obj = jsxName(node.object);
    return obj && t.jsxMemberExpression(obj, t.jsxIdentifier(node.property.name));
  }
  return null;
}

// A type JSX can name directly: a capitalised identifier, a member chain on identifiers, or a lowercase tag string.
function directType(node) {
  if (t.isIdentifier(node) && /^[A-Z_$]/.test(node.name) && node.name !== "_") return jsxName(node);
  if (t.isMemberExpression(node)) return jsxName(node);
  if (t.isStringLiteral(node) && /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(node.value)) return t.jsxIdentifier(node.value);
  return null;
}

const isPureLeaf = (n) => t.isStringLiteral(n) || t.isNumericLiteral(n) || t.isBooleanLiteral(n) || t.isNullLiteral(n) || t.isIdentifier(n);
function pureShape(n) {
  if (isPureLeaf(n)) return true;
  if (t.isLogicalExpression(n)) return pureShape(n.left) && pureShape(n.right);
  if (t.isConditionalExpression(n)) return pureShape(n.test) && pureShape(n.consequent) && pureShape(n.alternate);
  return false;
}
// Value leaves of a type expression (the names it can evaluate to), for naming the hoisted const.
function leaves(n, out = []) {
  if (t.isConditionalExpression(n)) return leaves(n.consequent, out), leaves(n.alternate, out), out;
  if (t.isLogicalExpression(n)) return leaves(n.left, out), leaves(n.right, out), out;
  out.push(n);
  return out;
}

// Can the type expression at `typePath` be evaluated as a const right before `stmt` with the same result?
function hoistable(typePath, stmt) {
  const node = typePath.node;
  const fn = t.isFunctionExpression(node) || t.isArrowFunctionExpression(node);
  if (!fn && !pureShape(node)) return false;
  if (typePath.getFunctionParent() !== stmt.getFunctionParent()) return false;
  let ok = true;
  const check = (idPath) => {
    const name = idPath.node.name;
    const b = idPath.scope.getBinding(name);
    if (!b) {
      if (!fn && name !== "undefined") ok = false;
      return;
    }
    if (b.path.isDescendant?.(typePath) || b.scope.path === typePath || b.path === typePath) return;
    if (stmt.scope.getBinding(name) !== b) return void (ok = false);
    if (fn) return;
    if (b.constantViolations.length) return void (ok = false);
    // Declared before the statement (no temporal dead zone), or a parameter, or a module binding.
    if (b.kind === "param" || b.kind === "module" || b.kind === "hoisted") return;
    if (!(b.path.node.end <= stmt.node.start)) ok = false;
  };
  if (t.isIdentifier(node)) check(typePath);
  else
    typePath.traverse({
      ReferencedIdentifier(ip) {
        if (t.isJSXIdentifier(ip.node)) return;
        check(ip);
      },
    });
  return ok;
}

function hoistName(typePath) {
  const node = typePath.node;
  if (t.isFunctionExpression(node) || t.isArrowFunctionExpression(node)) {
    // `icon: jsx(function () {...})` in an object with `name: "Standard"` -> StandardIcon.
    const prop = typePath.parentPath.parentPath;
    if (prop?.isObjectProperty() && !prop.node.computed && t.isIdentifier(prop.node.key) && prop.parentPath.isObjectExpression()) {
      const named = prop.parentPath.node.properties.find((q) => t.isObjectProperty(q) && !q.computed && t.isIdentifier(q.key, { name: "name" }) && t.isStringLiteral(q.value));
      const base = named ? named.value.value.replace(/[^A-Za-z0-9]+/g, " ").trim().split(" ").map(cap).join("") : "";
      if (/^[A-Z]/.test(base)) return base + cap(prop.node.key.name);
      return cap(prop.node.key.name);
    }
    return "Component";
  }
  const vals = leaves(node);
  if (vals.every((v) => t.isStringLiteral(v))) return "Tag";
  if (vals.some((v) => t.isIdentifier(v) && /icon/i.test(v.name))) return "Icon";
  return "Component";
}

function freeName(p, base, taken) {
  const program = p.scope.getProgramParent();
  const used = (n) => taken.has(n) || p.scope.hasBinding(n) || program.hasGlobal(n) || program.hasReference?.(n);
  let name = base;
  for (let i = 2; used(name); i++) name = base + i;
  taken.add(name);
  return name;
}

// The JSX attributes and children for a props object literal, or null when JSX cannot express it as the same call.
function propsToJsx(props, kind) {
  if (!t.isObjectExpression(props)) return null;
  const attrs = [];
  let children = null;
  const list = props.properties;
  for (let i = 0; i < list.length; i++) {
    const q = list[i];
    if (t.isSpreadElement(q)) {
      attrs.push(t.jsxSpreadAttribute(q.argument));
      continue;
    }
    if (!t.isObjectProperty(q) || q.computed) return null;
    const key = t.isIdentifier(q.key) ? q.key.name : t.isStringLiteral(q.key) ? q.key.value : null;
    if (!key || !ATTR.test(key) || key === "key") return null;
    if (key === "children") {
      if (i !== list.length - 1) return null;
      children = q.value;
      continue;
    }
    if (attrs.some((a) => t.isJSXAttribute(a) && a.name.name === key)) return null;
    const value = t.isStringLiteral(q.value) && !/["\\\n\r&{}<>]/.test(q.value.value) ? t.stringLiteral(q.value.value) : t.jsxExpressionContainer(q.value);
    attrs.push(t.jsxAttribute(t.jsxIdentifier(key), value));
  }
  const asChild = (n) => (t.isJSXElement(n) || t.isJSXFragment(n) ? n : t.jsxExpressionContainer(n));
  let kids = [];
  if (kind === "jsxs") {
    if (!t.isArrayExpression(children) || children.elements.length < 2) return null;
    if (children.elements.some((e) => !e || t.isSpreadElement(e))) return null;
    kids = children.elements.map(asChild);
  } else if (children) {
    if (t.isArrayExpression(children)) kids = [t.jsxExpressionContainer(children)];
    else kids = [asChild(children)];
  }
  return { attrs, kids };
}

export function runtimeFile(code) {
  const ast = parse(code, { sourceType: "module", plugins: ["jsx"] });
  const stats = { fragments: 0, calls: 0, hoisted: 0 };
  const namespaces = new Set();
  const taken = new Set();
  // A call with a type to hoist that is the body of an expression arrow: give the arrow a block body first, so the
  // const has a statement to go before (`(x) => e` and `(x) => { return e; }` are the same function).
  traverse(ast, {
    CallExpression(p) {
      if (!runtimeMember(p, p.node.callee, ["jsx", "jsxs"]) || !p.node.arguments[0] || directType(p.node.arguments[0])) return;
      const fn = p.getFunctionParent();
      if (!fn?.isArrowFunctionExpression() || t.isBlockStatement(fn.node.body)) return;
      if (p.getStatementParent()?.getFunctionParent() === fn) return;
      fn.get("body").replaceWith(t.blockStatement([t.returnStatement(fn.node.body)]));
    },
  });
  traverse(ast, {
    JSXElement: {
      exit(p) {
        const open = p.node.openingElement;
        if (!t.isJSXMemberExpression(open.name) || !t.isJSXIdentifier(open.name.object) || open.name.property.name !== "Fragment" || open.attributes.length) return;
        const b = p.scope.getBinding(open.name.object.name);
        if (!b || b.kind !== "module" || !t.isImportNamespaceSpecifier(b.path.node) || b.path.parent.source.value !== RUNTIME) return;
        namespaces.add(open.name.object.name);
        p.replaceWith(t.jsxFragment(t.jsxOpeningFragment(), t.jsxClosingFragment(), p.node.children));
        stats.fragments++;
      },
    },
    CallExpression: {
      exit(p) {
        const kind = runtimeMember(p, p.node.callee, ["jsx", "jsxs"]);
        if (!kind) return;
        const [type, props, key, ...more] = p.node.arguments;
        if (!type || !props || more.length || t.isSpreadElement(type) || t.isSpreadElement(props)) return;
        if (key && !(t.isIdentifier(key) || t.isStringLiteral(key) || t.isNumericLiteral(key))) return;
        const parts = propsToJsx(props, kind);
        if (!parts) return;
        let name = directType(type);
        let hoist = null;
        if (!name) {
          const typePath = p.get("arguments.0");
          const stmt = p.getStatementParent();
          if (!stmt || !hoistable(typePath, stmt)) return;
          const id = freeName(p, hoistName(typePath), taken);
          hoist = { stmt, id, init: type };
          name = t.jsxIdentifier(id);
        }
        const attrs = key ? [...parts.attrs, t.jsxAttribute(t.jsxIdentifier("key"), t.isStringLiteral(key) ? t.stringLiteral(key.value) : t.jsxExpressionContainer(key))] : parts.attrs;
        const selfClosing = !parts.kids.length;
        const close = selfClosing ? null : t.jsxClosingElement(t.cloneNode(name));
        const el = t.jsxElement(t.jsxOpeningElement(name, attrs, selfClosing), close, parts.kids);
        if (hoist) {
          const decl = t.variableDeclaration("const", [t.variableDeclarator(t.identifier(hoist.id), hoist.init)]);
          hoist.stmt.insertBefore(decl);
          stats.hoisted++;
        }
        const callee = p.node.callee;
        namespaces.add((t.isSequenceExpression(callee) ? callee.expressions[1] : callee).object.name);
        // A JSX child `{call}` becomes the element itself.
        if (p.parentPath.isJSXExpressionContainer() && (p.parentPath.parentPath.isJSXElement() || p.parentPath.parentPath.isJSXFragment())) p.parentPath.replaceWith(el);
        else p.replaceWith(el);
        stats.calls++;
      },
    },
  });
  if (!namespaces.size) return { code, stats };
  const program = ast.program;
  traverse(ast, {
    Program(p) {
      p.scope.crawl();
      for (const node of program.body) {
        if (!t.isImportDeclaration(node) || node.source.value !== RUNTIME) continue;
        node.specifiers = node.specifiers.filter((s) => {
          if (!namespaces.has(s.local.name)) return true;
          const b = p.scope.getBinding(s.local.name);
          return b && b.referencePaths.length > 0;
        });
      }
      p.stop();
    },
  });
  return { code: gen(ast, { jsescOption: { minimal: true } }).code + "\n", stats };
}

function jsxFiles(dir, rel = "") {
  return fs
    .readdirSync(path.join(dir, rel), { withFileTypes: true })
    .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0))
    .flatMap((e) => {
      const r = rel ? `${rel}/${e.name}` : e.name;
      return e.isDirectory() ? jsxFiles(dir, r) : e.name.endsWith(".jsx") ? [r] : [];
    });
}

export function runtimeDir(dir) {
  const total = { files: 0, fragments: 0, calls: 0, hoisted: 0 };
  for (const rel of jsxFiles(dir)) {
    const file = path.join(dir, rel);
    const before = fs.readFileSync(file, "utf8");
    if (!before.includes(RUNTIME)) continue;
    const { code, stats } = runtimeFile(before);
    if (code === before) continue;
    fs.writeFileSync(file, code);
    total.files++;
    for (const k of Object.keys(stats)) total[k] += stats[k];
  }
  return total;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) console.log("jsx-runtime:", JSON.stringify(runtimeDir(process.argv[2])));
