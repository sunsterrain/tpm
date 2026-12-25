#!/usr/bin/env node
// Turns what the bundler's minifier did to the code back into what a person writes.
//
// To save bytes the build joins statements with commas, wraps calls in `void`, writes `a && b()` for an `if`, tucks an
// assignment inside another expression, calls a one-use helper on the spot, declares variables in one place and fills
// them in elsewhere, and wraps each lazily started module in a `createX()` function. This pass undoes each of those:
//
//   factories    `export function createModelPicker() { return memo(function ({...}) {...}) }` used once, as
//                `const ModelPicker = createModelPicker()`, becomes `export const ModelPicker = memo(function ModelPicker(...`
//   statements   `return void (a(), b && c())`     becomes  `a(); if (b) c(); return;`
//   assignments  `if ((x = read()) > 3)`           becomes  `x = read(); if (x > 3)`, only where x is what runs first
//   calls        `(({ rule }) => {...})({ rule })` becomes  its body, or a function with a name next to the component
//   declarations `let x; ... x = read();`          becomes  `const x = read();`
//   names        what is left over from the build, from the table in scripts/unbundle.json
//
// Every rewrite keeps the order in which things run. Where that cannot be shown, the code stays as it was.
//
//   node scripts/unbundle.mjs <modules dir>
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import * as t from "@babel/types";
import { jsxFiles } from "./presets.mjs";

const traverse = traverseModule.default || traverseModule;
const read = (code) => {
  try {
    return parse(code, { sourceType: "module", plugins: ["jsx"] });
  } catch (error) {
    const line = code.split("\n").slice(Math.max(0, (error.loc?.line || 1) - 3), (error.loc?.line || 1) + 1).join("\n");
    throw new Error(`unbundle: PARSE ${error.message}\n${line}`);
  }
};
const cap = (s) => s[0].toUpperCase() + s.slice(1);
export const TABLE = path.join(path.dirname(fileURLToPath(import.meta.url)), "unbundle.json");

// ---------------------------------------------------------------- small questions about an expression
const inside = (node, test) => {
  let hit = false;
  const visit = (n) => {
    if (hit || !n || t.isFunction(n) || t.isClass(n)) return;
    if (test(n)) return void (hit = true);
    for (const key of t.VISITOR_KEYS[n.type] || []) for (const c of [n[key]].flat()) visit(c);
  };
  visit(node);
  return hit;
};
const joined = (n) => t.isSequenceExpression(n) || t.isUnaryExpression(n, { operator: "void" });
const hasJoined = (n) => inside(n, joined);
const assigned = (node) => {
  const names = new Set();
  inside(node, (n) => {
    if (t.isAssignmentExpression(n)) for (const name of Object.keys(t.getBindingIdentifiers(n.left) || {})) names.add(name);
    if (t.isAssignmentExpression(n) && t.isIdentifier(n.left)) names.add(n.left.name);
    if (t.isUpdateExpression(n) && t.isIdentifier(n.argument)) names.add(n.argument.name);
    return false;
  });
  return names;
};
const isBoolean = (n) =>
  t.isBooleanLiteral(n) ||
  t.isUnaryExpression(n, { operator: "!" }) ||
  (t.isBinaryExpression(n) && /^([=!]==?|[<>]=?|in|instanceof)$/.test(n.operator)) ||
  (t.isLogicalExpression(n) && n.operator !== "??" && isBoolean(n.left) && isBoolean(n.right));
const isQuiet = (n) => t.isLiteral(n) && !t.isTemplateLiteral(n) ? true : t.isIdentifier(n);

// ---------------------------------------------------------------- statements
export function writer(code) {
  const src = (n) => code.slice(n.start, n.end);
  const wrap = (n) => (t.isSequenceExpression(n) || t.isAssignmentExpression(n) || t.isArrowFunctionExpression(n) || t.isConditionalExpression(n) || t.isLogicalExpression(n) || t.isBinaryExpression(n) || t.isYieldExpression(n) || t.isAwaitExpression(n) ? `(${src(n)})` : src(n));
  const not = (n) => {
    if (t.isUnaryExpression(n, { operator: "!" })) return src(n.argument);
    if (t.isBinaryExpression(n) && /^[=!]==?$/.test(n.operator)) return `${wrap2(n.left)} ${(n.operator[0] === "=" ? "!" : "=") + n.operator.slice(1)} ${wrap2(n.right)}`;
    return `!${wrap(n)}`;
  };
  const wrap2 = (n) => (t.isBinaryExpression(n) || t.isMemberExpression(n) || t.isCallExpression(n) || t.isUnaryExpression(n) || isQuiet(n) || t.isLiteral(n) ? src(n) : `(${src(n)})`);
  const plain = (n) => {
    const s = src(n);
    return /^(\{|function\b|class\b|async function\b|let\s*\[)/.test(s) ? `(${s});` : `${s};`;
  };
  // An expression whose value nobody reads.
  const run = (n) => {
    if (t.isSequenceExpression(n)) return n.expressions.map(run).join("\n");
    if (t.isUnaryExpression(n, { operator: "void" })) return run(n.argument);
    if (t.isLiteral(n) && !t.isTemplateLiteral(n)) return "";
    if (t.isIdentifier(n)) return "";
    if (t.isConditionalExpression(n)) {
      const [yes, no] = [run(n.consequent), run(n.alternate)];
      if (!yes) return no ? `if (${not(n.test)}) {\n${no}\n}` : plain(n.test);
      return `if (${src(n.test)}) {\n${yes}\n}${no ? ` else ${t.isConditionalExpression(n.alternate) && no.startsWith("if (") ? no : `{\n${no}\n}`}` : ""}`;
    }
    if (t.isLogicalExpression(n) && n.operator !== "??") {
      const yes = run(n.right);
      return yes ? `if (${n.operator === "&&" ? src(n.left) : not(n.left)}) {\n${yes}\n}` : plain(n);
    }
    return plain(n);
  };
  // An expression whose value is the function's result.
  const give = (n) => {
    if (t.isSequenceExpression(n)) return n.expressions.slice(0, -1).map(run).concat(give(n.expressions.at(-1))).join("\n");
    if (t.isUnaryExpression(n, { operator: "void" })) return `${run(n.argument)}\nreturn;`;
    if (t.isUnaryExpression(n, { operator: "!" }) && t.isSequenceExpression(n.argument)) {
      const all = n.argument.expressions;
      return [...all.slice(0, -1).map(run), `return ${not(all.at(-1))};`].join("\n");
    }
    if (t.isConditionalExpression(n) && (hasJoined(n.consequent) || hasJoined(n.alternate))) return `if (${src(n.test)}) {\n${give(n.consequent)}\n}\n${give(n.alternate)}`;
    if (t.isLogicalExpression(n) && n.operator !== "??" && isBoolean(n.left) && hasJoined(n.right)) {
      return n.operator === "&&" ? `if (${not(n.left)}) return false;\n${give(n.right)}` : `if (${src(n.left)}) return true;\n${give(n.right)}`;
    }
    return `return ${src(n)};`;
  };
  return { src, run, give, not };
}

// The first thing that runs inside an expression, if that is a joined pair or an assignment to a variable.
export function leading(root) {
  const walk = (n, top) => {
    if (!n) return null;
    if (t.isSequenceExpression(n)) return n;
    if (t.isAssignmentExpression(n)) {
      if (!top && n.operator === "=" && t.isIdentifier(n.left)) return n;
      if (n.operator !== "=" && !top) return null;
      const quietLeft = t.isIdentifier(n.left) || t.isArrayPattern(n.left) || t.isObjectPattern(n.left) || (t.isMemberExpression(n.left) && !n.left.computed && t.isIdentifier(n.left.object));
      if (n.operator !== "=" || !quietLeft) return null;
      const hit = walk(n.right);
      return hit && t.isMemberExpression(n.left) && assigned(hit).has(n.left.object.name) ? null : hit;
    }
    // Children in the order they run; an earlier one may be stepped over when nothing in it can change or be changed.
    let parts = null;
    if (t.isBinaryExpression(n)) parts = [n.left, n.right];
    else if (t.isLogicalExpression(n)) parts = [n.left];
    else if (t.isConditionalExpression(n)) parts = [n.test];
    else if (t.isUnaryExpression(n) || t.isAwaitExpression(n) || t.isSpreadElement(n)) parts = [n.argument];
    else if (t.isMemberExpression(n) || t.isOptionalMemberExpression(n)) parts = [n.object];
    else if (t.isCallExpression(n) || t.isNewExpression(n)) parts = [n.callee, ...n.arguments];
    else if (t.isOptionalCallExpression(n)) parts = [n.callee];
    else if (t.isTemplateLiteral(n)) parts = n.expressions;
    else if (t.isArrayExpression(n)) parts = n.elements;
    else if (t.isObjectExpression(n)) parts = n.properties.map((p) => (t.isSpreadElement(p) ? p.argument : t.isObjectProperty(p) && !p.computed ? p.value : p));
    if (!parts) return null;
    const passed = [];
    for (const part of parts) {
      const hit = walk(part);
      if (hit) return [...assigned(hit)].some((name) => passed.includes(name)) ? null : hit;
      const fixedCallee = t.isMemberExpression(part) && !part.computed && t.isIdentifier(part.object) && /^(Math|Object|JSON|Array|String|Number|console)$/.test(part.object.name);
      if (t.isFunction(part) || fixedCallee) continue;
      if (part && !isQuiet(part)) return null;
      if (t.isIdentifier(part)) passed.push(part.name);
    }
    return null;
  };
  return walk(root, true);
}

const HEADS = ["IfStatement", "SwitchStatement", "ThrowStatement", "ForOfStatement", "ForInStatement"];
const isJump = (n) => (t.isBlockStatement(n) && n.body.length === 1 ? isJump(n.body[0]) : t.isContinueStatement(n) || t.isBreakStatement(n) || (t.isReturnStatement(n) && (!n.argument || isQuiet(n.argument))));
// Reading it does nothing: what is left of a check whose answer was already known when the bundle was made.
const isIdle = (n) =>
  isQuiet(n) ||
  (t.isMemberExpression(n) && !n.computed && isIdle(n.object)) ||
  (t.isCallExpression(n) && t.isMemberExpression(n.callee) && t.isIdentifier(n.callee.property, { name: "startsWith" }) && isIdle(n.callee.object) && n.arguments.every(isIdle));

// One round of statement rewrites: the innermost candidates that do not overlap.
function statementEdits(code, ast) {
  const { src, run, give } = writer(code);
  const edits = [];
  const add = (path, node, text, multi) => {
    const inList = path.inList && (path.parentPath.isBlockStatement() || path.parentPath.isProgram() || path.parentPath.isSwitchCase());
    edits.push({ start: node.start, end: node.end, text: multi && !inList ? `{\n${text}\n}` : text });
  };
  const hoist = (path, root) => {
    if (path.isExpressionStatement() && t.isSequenceExpression(root)) return false;
    const hit = root && leading(root);
    if (!hit || (hit === root && !HEADS.includes(path.node.type))) return false;
    const [before, value] = t.isSequenceExpression(hit) ? [hit.expressions.slice(0, -1).map(run).join("\n"), src(hit.expressions.at(-1))] : [`${src(hit)};`, src(hit.left)];
    const last = t.isSequenceExpression(hit) ? hit.expressions.at(-1) : null;
    const bare = !last || t.isIdentifier(last) || t.isMemberExpression(last) || t.isCallExpression(last) || t.isLiteral(last) || code[hit.start - 1] === "(";
    add(path, path.node, `${before}\n${code.slice(path.node.start, hit.start)}${bare ? value : `(${value})`}${code.slice(hit.end, path.node.end)}`, true);
    return true;
  };
  traverse(ast, {
    ExpressionStatement(p) {
      const e = p.node.expression;
      if (joined(e) || t.isConditionalExpression(e) || (t.isLogicalExpression(e) && e.operator !== "??")) {
        const text = run(e);
        if (text && text !== src(p.node)) return add(p, p.node, text, true);
      }
      hoist(p, e);
    },
    ReturnStatement(p) {
      const e = p.node.argument;
      if (!e) return;
      const text = give(e);
      if (text !== `return ${src(e)};`) return add(p, p.node, text, true);
      hoist(p, e);
    },
    ArrowFunctionExpression(p) {
      const e = p.node.body;
      if (t.isBlockStatement(e)) return;
      let text = give(e);
      const hit = leading(e);
      if (text === `return ${src(e)};` && (!hit || hit === e)) return;
      // The parentheses around the body go too.
      let [start, end] = [e.start, e.end];
      const arrow = code.slice(p.node.start, start).lastIndexOf("=>") + p.node.start + 2;
      start = arrow;
      end = p.node.end;
      if (text.endsWith("\nreturn;")) text = text.slice(0, -8);
      edits.push({ start, end, text: ` {\n${text}\n}` });
    },
    VariableDeclaration(p) {
      if (p.parentPath.isFor() || p.parentPath.isExportNamedDeclaration()) return;
      const [first, ...rest] = p.node.declarations;
      if (hoist(p, first.init) || !rest.length) return;
      const at = rest.findIndex((d) => d.init && leading(d.init));
      if (at < 0) return;
      const { kind } = p.node;
      add(p, p.node, `${kind} ${p.node.declarations.slice(0, at + 1).map(src).join(", ")};\n${kind} ${p.node.declarations.slice(at + 1).map(src).join(", ")};`, true);
    },
    SequenceExpression(p) {
      const rest = p.node.expressions.filter((e, i, all) => i === all.length - 1 || !isIdle(e));
      if (rest.length === p.node.expressions.length || (rest.length === 1 && !isIdle(rest[0]))) return;
      edits.push({ start: p.node.start, end: p.node.end, text: rest.map(src).join(", ") });
    },
    IfStatement(p) {
      const { test, consequent, alternate } = p.node;
      if (hoist(p, test) || alternate || !t.isLogicalExpression(test) || !leading(test.right)) return;
      if (test.operator === "&&") add(p, p.node, `if (${src(test.left)}) {\nif (${src(test.right)}) ${src(consequent)}\n}`);
      if (test.operator === "||" && isJump(consequent)) add(p, p.node, `if (${src(test.left)}) ${src(consequent)}\nif (${src(test.right)}) ${src(consequent)}`, true);
    },
    ForInStatement: (p) => void hoist(p, p.node.right),
    SwitchStatement: (p) => void hoist(p, p.node.discriminant),
    ThrowStatement: (p) => void hoist(p, p.node.argument),
    ForOfStatement: (p) => void hoist(p, p.node.right),
  });
  return edits;
}

// ---------------------------------------------------------------- helpers called on the spot
const paramNames = (fn) => fn.params.flatMap((q) => Object.keys(t.getBindingIdentifiers(q)));
const ownReturns = (body) => {
  const all = [];
  const visit = (n) => {
    if (!n || t.isFunction(n) || t.isClass(n)) return;
    if (t.isReturnStatement(n)) all.push(n);
    for (const key of t.VISITOR_KEYS[n.type] || []) for (const c of [n[key]].flat()) visit(c);
  };
  visit(body);
  return all;
};
// `({ rule, limitBy }) => ...` called with `{ rule, limitBy }`, or `x => ...` called with `x`: the call adds nothing.
const sameNames = (fn, args) =>
  fn.params.length === args.length &&
  fn.params.every((q, i) => {
    const a = args[i];
    if (t.isIdentifier(q)) return t.isIdentifier(a, { name: q.name });
    if (!t.isObjectPattern(q) || !t.isObjectExpression(a) || q.properties.length !== a.properties.length) return false;
    const given = new Set(a.properties.map((p) => (t.isObjectProperty(p) && p.shorthand ? p.key.name : null)));
    return q.properties.every((p) => t.isObjectProperty(p) && p.shorthand && t.isIdentifier(p.value) && given.has(p.key.name));
  });

function callEdits(code, ast, used) {
  const { src } = writer(code);
  const edits = [];
  const lifted = [];
  traverse(ast, {
    CallExpression(p) {
      const fn = p.node.callee;
      if (!t.isFunction(fn) || fn.async || fn.generator || fn.id) return;
      const f = p.get("callee");
      const args = p.node.arguments;
      if (args.some((a) => t.isSpreadElement(a))) return;
      let usesThis = false;
      f.traverse({ ThisExpression: () => void (usesThis = true), Identifier: (q) => void (q.node.name === "arguments" && (usesThis = true)) });
      if (usesThis) return;
      const same = sameNames(fn, args);
      const params = new Set(paramNames(fn));
      const changed = [...params].some((n) => f.scope.getOwnBinding(n)?.constantViolations.length);
      if (same && !changed && !t.isBlockStatement(fn.body)) return void edits.push({ start: p.node.start, end: p.node.end, text: `(${src(fn.body)})` });
      const block = t.isBlockStatement(fn.body) ? fn.body : null;
      const host = p.getFunctionParent();
      const list = p.parentPath;
      const ends = (s) => s.inList && s.parentPath.isBlockStatement() && s.parentPath.parentPath.isFunction() && s.key === s.container.length - 1;
      const inner = block && Object.keys(f.get("body").scope.bindings).filter((n) => !params.has(n));
      const clash = (names) => names.some((n) => p.scope.hasBinding(n) || Object.hasOwn(host?.scope.bindings || {}, n) || used.has(`outer:${n}`));
      const body = block && code.slice(block.start + 1, block.end - 1);
      if (block && same && !changed && host && !t.isConstructor?.(host.node)) {
        // The arrow around the call can have the body itself.
        if (list.isArrowFunctionExpression() && list.node.body === p.node && !clash(inner.filter((n) => p.scope.hasOwnBinding(n)))) return void edits.push({ start: p.node.start, end: p.node.end, text: src(block) });
        if (list.isReturnStatement() && ends(list) && !clash(inner)) return void edits.push({ start: list.node.start, end: list.node.end, text: body });
        if (list.isExpressionStatement() && !clash(inner) && ((ends(list) && ownReturns(block).every((r) => !r.argument) && !host.isConstructor) || !ownReturns(block).length)) return void edits.push({ start: list.node.start, end: list.node.end, text: body });
      }
      // Otherwise it was a function of its own: give it back its place in the file, with a name from what it computes.
      if (!args.length || !list.isVariableDeclarator() || !t.isIdentifier(list.node.id)) return;
      let free = true;
      let hook = false;
      f.traverse({
        "Identifier|JSXIdentifier"(q) {
          if (!(q.isReferenced() || q.isJSXIdentifier() || q.isBindingIdentifier())) return;
          if (/^use[A-Z]/.test(q.node.name)) hook = true;
          const b = q.scope.getBinding(q.node.name);
          if (b && b.scope !== p.scope.getProgramParent() && !within(b.scope, f.scope)) free = false;
        },
      });
      if (!free) return;
      const about = cap(list.node.id.name.replace(/Result\d*$|\d+$/, "") || "Value");
      const base = (hook ? "use" : /^(Is|Has|Can|Should|Did|Will)[A-Z]/.test(about) ? "check" : "get") + about;
      let name = base;
      if (used.has(name)) name = `${base}Of${cap(fileWord(used))}`;
      if (used.has(name)) return;
      used.add(name);
      lifted.push(`function ${name}(${fn.params.map(src).join(", ")}) ${block ? src(block) : `{\nreturn ${src(fn.body)};\n}`}`);
      edits.push({ start: fn.start, end: fn.end, text: name, tight: true });
    },
  });
  return { edits, lifted };
}
const within = (scope, outer) => {
  for (let s = scope; s; s = s.parent) if (s === outer) return true;
  return false;
};
const fileWord = (used) => used.file || "File";

// Every function still called on the spot with arguments, in the order they stand in the file.
export function onTheSpot(ast) {
  const all = [];
  traverse(ast, { CallExpression: (p) => void (t.isFunction(p.node.callee) && p.node.arguments.length && all.push(p)) });
  return all.sort((a, b) => a.node.callee.start - b.node.callee.start);
}

/**
 * Gives those functions back their names. One that only uses the file's own top-level names goes in front of the
 * component it was in; one that reads the component's variables is declared right before the statement that calls it.
 */
export function nameFunctions(code, names, rel = "") {
  const total = onTheSpot(read(code)).length;
  if (total !== names.length) throw new Error(`unbundle: ${rel} has ${total} functions to name, the table has ${names.length}`);
  for (let i = names.length - 1; i >= 0; i--) {
    const name = names[i];
    if (!name) continue;
    const ast = read(code);
    const p = onTheSpot(ast)[i];
    const fn = p.node.callee;
    const f = p.get("callee");
    const used = new Set();
    traverse(ast, { "Identifier|JSXIdentifier": (q) => void used.add(q.node.name) });
    if (name === "joinClassNames") {
      code = code.slice(0, fn.start) + name + code.slice(fn.end);
      if (!used.has(name)) code = `import { joinClassNames } from "${path.posix.relative(path.posix.dirname(rel), "ui/joinClassNames.jsx").replace(/^(?!\.)/, "./")}";\n${code}`;
      continue;
    }
    if (used.has(name)) throw new Error(`unbundle: ${rel}: ${name} is taken`);
    // The place to declare it: a statement in a list, in the function that makes the call.
    let spot = p;
    while (!(spot.isStatement() && spot.inList && (spot.parentPath.isBlockStatement() || spot.parentPath.isProgram() || spot.parentPath.isSwitchCase())) && !(spot.parentPath.isArrowFunctionExpression() && spot.key === "body")) spot = spot.parentPath;
    const scope = spot.isStatement() ? spot.parentPath.scope : spot.scope;
    let free = true;
    f.traverse({
      "Identifier|JSXIdentifier"(q) {
        const b = q.scope.getBinding(q.node.name);
        if (!b || !b.referencePaths.includes(q) && !b.constantViolations.some((v) => within(v.scope, f.scope)) || within(b.scope, f.scope) || b.scope === p.scope.getProgramParent()) return;
        free = false;
        if (!within(scope, b.scope)) throw new Error(`unbundle: ${rel}: ${name} reads ${q.node.name}, which is out of reach`);
      },
      ThisExpression: (q) => { if (q.getFunctionParent() === f && f.isArrowFunctionExpression()) free = false; },
    });
    // A function that called itself did so by the build's name for it.
    let text = code.slice(fn.start, fn.end);
    if (fn.id) {
      const own = f.scope.getOwnBinding(fn.id.name);
      for (const n of [fn.id, ...own.referencePaths.map((r) => r.node)].sort((a, b) => b.start - a.start)) text = text.slice(0, n.start - fn.start) + name + text.slice(n.end - fn.start);
    }
    let params = "";
    if (fn.params.length) params = code.slice(fn.params[0].start, fn.params.at(-1).end);
    const body = t.isBlockStatement(fn.body) ? text.slice(fn.body.start - fn.start + (fn.id ? name.length - fn.id.name.length : 0)) : `{\nreturn ${code.slice(fn.body.start, fn.body.end)};\n}`;
    const declared = `${fn.async ? "async " : ""}function ${name}(${params}) ${body}`;
    if (free) {
      const home = ast.program.body.find((s) => s.start <= fn.start && s.end >= fn.end);
      const at = home.leadingComments?.[0]?.start ?? home.start;
      code = `${code.slice(0, at)}${declared}\n\n${code.slice(at, fn.start)}${name}${code.slice(fn.end)}`;
    } else {
      const local = fn.id ? `const ${name} = ${text};` : `const ${name} = ${fn.async ? "async " : ""}(${params}) => ${t.isBlockStatement(fn.body) ? body : code.slice(fn.body.start - (code[fn.body.start - 1] === "(" ? 1 : 0), fn.body.end + (code[fn.body.start - 1] === "(" ? 1 : 0))};`;
      if (spot.isStatement()) code = `${code.slice(0, spot.node.start)}${local}\n${code.slice(spot.node.start, fn.start)}${name}${code.slice(fn.end)}`;
      else {
        const arrow = spot.parentPath.node;
        const from = code.slice(arrow.start, spot.node.start).lastIndexOf("=>") + arrow.start + 2;
        code = `${code.slice(0, from)} {\n${local}\nreturn ${code.slice(from, fn.start).trimStart()}${name}${code.slice(fn.end, arrow.end)};\n}${code.slice(arrow.end)}`;
      }
    }
  }
  return code;
}

/** A place that needed a person: exact pieces of code and what they were, spaces aside. */
export function replaceByHand(code, pairs, rel = "") {
  for (const [before, after] of pairs) {
    const find = new RegExp(before.trim().split(/\s+/).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("\\s+"), "g");
    const hits = code.match(find)?.length || 0;
    if (hits !== 1) throw new Error(`unbundle: ${rel}: found ${hits} times: ${before.slice(0, 60)}`);
    code = code.replace(find, () => after);
  }
  return code;
}

// ---------------------------------------------------------------- declarations far from their value
function declarationEdits(code, ast) {
  const edits = [];
  traverse(ast, {
    VariableDeclaration(p) {
      if (p.node.kind !== "let" || !p.inList || !p.parentPath.isBlockStatement()) return;
      const moved = [];
      for (const d of p.node.declarations) {
        if (d.init || !t.isIdentifier(d.id)) continue;
        const b = p.scope.getBinding(d.id.name);
        const first = b?.constantViolations.find((v) => v.isAssignmentExpression({ operator: "=" }) && t.isIdentifier(v.node.left) && v.parentPath.isExpressionStatement() && v.parentPath.container === p.container);
        if (!first || b.path.node !== d) continue;
        const uses = [...b.referencePaths, ...b.constantViolations.filter((v) => v !== first)];
        if (uses.some((u) => u.node.start < first.node.end)) continue;
        moved.push({ d, at: first.node.start, kind: b.constantViolations.length === 1 ? "const" : "let" });
      }
      if (!moved.length) return;
      const kept = p.node.declarations.filter((d) => !moved.some((m) => m.d === d));
      edits.push({ start: p.node.start, end: p.node.end, text: kept.length ? `let ${kept.map((d) => code.slice(d.start, d.end)).join(", ")};` : "" });
      for (const m of moved) edits.push({ start: m.at, end: m.at, text: `${m.kind} ` });
    },
  });
  return edits;
}

const apply = (code, edits, innermost) => {
  let list = edits;
  if (innermost) list = edits.filter((e) => !edits.some((o) => o !== e && o.start >= e.start && o.end <= e.end && !(o.start === e.start && o.end === e.end)));
  list = [...list].sort((a, b) => b.start - a.start || b.end - a.end);
  let limit = Infinity;
  let done = 0;
  for (const e of list) {
    if (e.end > limit) continue;
    code = code.slice(0, e.start) + e.text + code.slice(e.end);
    limit = e.start;
    done++;
  }
  return [code, done];
};

/** Rewrites one file until nothing is left to do. */
export function unbundle(code, rel = "file.jsx", count = {}) {
  const word = path.basename(rel).replace(/\.\w+$/, "").replace(/\W/g, "");
  const tally = (key, n) => void (count[key] = (count[key] || 0) + n);
  for (let round = 0; round < 40; round++) {
    const start = code;
    let ast = read(code);
    const used = new Set();
    used.file = word;
    traverse(ast, { "Identifier|JSXIdentifier": (p) => void used.add(p.node.name) });
    const { edits, lifted } = callEdits(code, ast, used);
    if (edits.length) {
      // A lifted function goes in front of the top-level statement it came from; one round handles one of them.
      const one = edits.filter((e) => !e.tight);
      const tight = edits.findIndex((e) => e.tight);
      if (one.length) {
        let n;
        [code, n] = apply(code, one, true);
        tally("calls", n);
      } else if (tight >= 0) {
        const e = edits[tight];
        const home = ast.program.body.find((s) => s.start <= e.start && s.end >= e.end);
        const comments = home.leadingComments?.[0]?.start ?? home.start;
        code = `${code.slice(0, comments)}${lifted[0]}\n\n${code.slice(comments, e.start)}${e.text}${code.slice(e.end)}`;
        // `(function)(args)` keeps harmless parentheses, which prettier removes.
        tally("functions", 1);
      }
      ast = read(code);
    }
    let n;
    [code, n] = apply(code, statementEdits(code, ast), true);
    tally("statements", n);
    if (n) ast = read(code);
    if (code === start) {
      [code, n] = apply(code, declarationEdits(code, ast));
      tally("declarations", n / 2);
      if (!n) return code;
    }
  }
  throw new Error(`unbundle: ${rel} does not settle`);
}

// ---------------------------------------------------------------- createX() factories
const resolver = (files) => (from, spec) => {
  if (!spec.startsWith(".")) return null;
  const base = path.posix.join(path.posix.dirname(from), spec);
  return [base, `${base}.jsx`, `${base}.js`, `${base}/index.jsx`].find((f) => files.has(f)) || null;
};
const importsOf = (ast) => ast.program.body.filter((n) => n.source).map((n) => n.source.value);
// Names a file reads while it loads, as opposed to later, inside a function that is called.
function readsOnLoad(ast, body) {
  const names = new Set();
  const visit = (n, parent, key) => {
    if (!n) return;
    if (t.isFunction(n) && !(t.isCallExpression(parent) && key === "callee")) return;
    if (t.isClass(n)) {
      visit(n.superClass, n);
      for (const m of n.body.body) {
        if (m.computed) visit(m.key, m);
        if (m.static && t.isClassProperty(m)) visit(m.value, m);
        if (t.isStaticBlock(m)) for (const s of m.body) visit(s, m);
      }
      return;
    }
    if (t.isImportDeclaration(n) || (t.isExportNamedDeclaration(n) && !n.declaration)) return;
    if (t.isIdentifier(n) || t.isJSXIdentifier(n)) return void names.add(n.name);
    for (const k of t.VISITOR_KEYS[n.type] || []) {
      if (!n.computed && (k === "property" || (k === "key" && !t.isClass(n)))) continue;
      for (const c of [n[k]].flat()) visit(c, n, k);
    }
  };
  for (const n of body || ast.program.body) visit(n);
  return names;
}

export function factories(root, count = {}) {
  const files = new Map(jsxFiles(root).map((f) => [f, fs.readFileSync(path.join(root, f), "utf8")]));
  const asts = new Map([...files].map(([f, code]) => [f, read(code)]));
  const resolve = resolver(files);
  const next = (f) => importsOf(asts.get(f)).map((s) => resolve(f, s)).filter(Boolean);
  const reach = (from) => {
    const seen = new Set();
    const stack = next(from);
    while (stack.length) {
      const f = stack.pop();
      if (!seen.has(f)) seen.add(f) && stack.push(...next(f));
    }
    return seen;
  };
  const kept = [];
  for (const [part, before] of files) {
    if (!before.includes("export function create")) continue;
    let ast = asts.get(part);
    const at = ast.program.body.findIndex((n) => t.isExportNamedDeclaration(n) && t.isFunctionDeclaration(n.declaration) && /^create[A-Z]/.test(n.declaration.id.name) && !n.declaration.params.length);
    if (at < 0) continue;
    const node = ast.program.body[at];
    const fn = node.declaration;
    const factory = fn.id.name;
    const statements = fn.body.body;
    const result = statements.at(-1);
    if (!t.isReturnStatement(result) || !result.argument) continue;
    // Who calls it: exactly one place, once, while loading.
    const callers = [...files].filter(([f, code]) => f !== part && new RegExp(`\\b${factory}\\b`).test(code));
    const m = callers.length === 1 && new RegExp(`^const (\\w+) = ${factory}\\(\\);\\n`, "m").exec(callers[0][1]);
    if (!m || callers[0][1].split(factory).length !== 3) continue;
    const [hub] = callers[0];
    const name = m[1];
    const why = (reason) => kept.push(`${name}: ${reason}`);
    const setup = statements.slice(0, -1);
    if (!setup.every((s) => t.isVariableDeclaration(s) && s.kind === "const" && s.declarations.every((d) => t.isIdentifier(d.id) && (t.isFunction(d.init) || t.isLiteral(d.init))))) { why("does work before it returns"); continue; }
    // What it reads while loading must be ready: nothing that leads back to this file.
    const wanted = readsOnLoad(ast, [...setup, t.expressionStatement(result.argument)]);
    const blocked = ast.program.body.filter((n) => t.isImportDeclaration(n) && n.specifiers.some((s) => wanted.has(s.local.name))).map((n) => resolve(part, n.source.value)).filter((f) => f && (f === hub || reach(f).has(part)));
    if (blocked.length) { why(`reads ${blocked[0]} while loading, which loads this file`); continue; }
    // Whoever reads it while loading must come after it.
    const early = [...files.keys()].filter((f) => {
      const a = asts.get(f);
      const local = f === hub ? [name] : a.program.body.filter((n) => t.isImportDeclaration(n) && resolve(f, n.source.value) === hub).flatMap((n) => n.specifiers.filter((s) => s.imported?.name === name).map((s) => s.local.name));
      if (!local.length) return false;
      const body = f === hub ? a.program.body.filter((n) => !(t.isVariableDeclaration(n) && n.declarations[0].id.name === name)) : a.program.body;
      const loads = readsOnLoad(a, body);
      return local.some((l) => loads.has(l)) && reach(part).has(f);
    });
    if (early.length) { why(`read by ${early[0]} while loading`); continue; }
    if (new RegExp(`\\b(import|const|let|function|class)\\b[^;]*\\b${name}\\b`).test(before.slice(0, node.start)) || setup.some((s) => s.declarations.some((d) => new RegExp(`\\b${d.id.name}\\b`).test(before.slice(0, node.start))))) { why("name already taken"); continue; }

    const value = result.argument;
    let text = before.slice(value.start, value.end);
    if (t.isClass(value)) text = `export ${value.id?.name === name ? text : text.replace(/^class( \w+)?/, `class ${name}`)}`;
    else {
      // memo(function (...)) shows as "Anonymous" in React's tools; the component's name was only lost in the build.
      if (t.isCallExpression(value) && /^(memo|forwardRef)$/.test(value.callee.name)) text = text.replace(/^((?:memo|forwardRef)\(\s*(?:forwardRef\(\s*)?function) ?\(/, `$1 ${name}(`);
      text = `export const ${name} = ${text};`;
    }
    const front = setup.length ? `${before.slice(setup[0].start, setup.at(-1).end)}\n\n` : "";
    const lead = fn.body.body[0].leadingComments?.length ? before.slice(fn.body.body[0].leadingComments[0].start, fn.body.body[0].start) : "";
    files.set(part, before.slice(0, node.start) + front + lead + text + before.slice(node.end));
    let code = files.get(hub).replace(m[0], "");
    code = code.replace(new RegExp(`\\b${factory}\\b`), name);
    files.set(hub, code);
    asts.set(part, read(files.get(part)));
    asts.set(hub, read(code));
    count.factories = (count.factories || 0) + 1;
  }
  for (const [f, code] of files) if (fs.readFileSync(path.join(root, f), "utf8") !== code) fs.writeFileSync(path.join(root, f), code);
  return kept;
}

// ---------------------------------------------------------------- names
/** Renames local variables. `{ "old": "new" }`; a name used for several variables is renamed for each of them. */
export function renameLocals(code, names, rel = "") {
  const ast = read(code);
  const edits = [];
  const seen = new Set();
  const found = new Set();
  traverse(ast, {
    Scopable(p) {
      for (const [old, name] of Object.entries(names)) {
        const b = p.scope.getOwnBinding(old);
        if (!b || seen.has(b)) continue;
        seen.add(b);
        found.add(old);
        const all = [b.identifier, ...b.referencePaths.map((r) => r.node), ...b.constantViolations.flatMap((v) => Object.values(t.getBindingIdentifiers(v.node)).filter((n) => n.name === old))];
        for (const r of b.referencePaths) for (let s = r.scope; s && s !== b.scope.parent; s = s.parent) if (s.hasOwnBinding(name)) throw new Error(`unbundle: ${rel}: ${name} is taken where ${old} is used`);
        for (const n of all) edits.push(n);
        for (const r of [b.path, ...b.referencePaths]) if (r.isJSXIdentifier() && t.isJSXOpeningElement(r.parent) && r.parentPath.parent.closingElement) edits.push(r.parentPath.parent.closingElement.name);
      }
    },
  });
  for (const old of Object.keys(names)) if (!found.has(old)) throw new Error(`unbundle: ${rel} has no ${old}`);
  // `{ old }` has to become `{ old: name }`, an import or export keeps its public name.
  const short = new Map();
  traverse(ast, {
    ObjectProperty: (p) => void (p.node.shorthand && short.set(p.node.key.start, "colon")),
    ImportSpecifier: (p) => void (p.node.imported.start === p.node.local.start && short.set(p.node.local.start, "as")),
    ExportSpecifier: (p) => void (p.node.exported.start === p.node.local.start && short.set(p.node.local.start, "export")),
  });
  const done = new Set();
  for (const n of edits.sort((a, b) => b.start - a.start)) {
    if (done.has(n.start)) continue;
    done.add(n.start);
    const old = n.name;
    const name = names[old];
    if (!name) continue;
    const kind = short.get(n.start);
    const text = kind === "colon" ? `${old}: ${name}` : kind === "as" ? `${old} as ${name}` : kind === "export" ? `${name} as ${old}` : name;
    code = code.slice(0, n.start) + text + code.slice(n.start + old.length);
  }
  return code;
}

/** Renames what a file exports, in that file and everywhere it is imported. */
export function renameExports(root, table) {
  const files = new Map(jsxFiles(root).map((f) => [f, fs.readFileSync(path.join(root, f), "utf8")]));
  const resolve = resolver(files);
  for (const [f, before] of files) {
    if (!Object.entries(table).some(([, names]) => Object.keys(names).some((n) => before.includes(n)))) continue;
    const ast = read(before);
    const edits = [];
    const locals = {};
    // Names this file already exports: a nickname for one of them is dropped, not exported twice.
    const exported = new Set(ast.program.body.filter((n) => t.isExportNamedDeclaration(n)).flatMap((n) => [
      ...n.specifiers.map((s) => s.exported.name),
      ...(n.declaration ? Object.keys(t.getBindingIdentifiers(n.declaration, false, true)) : []),
    ]));
    for (const n of ast.program.body) {
      const target = n.source ? resolve(f, n.source.value) : null;
      for (const s of n.specifiers || []) {
        if (t.isImportSpecifier(s) && table[target]?.[s.imported.name]) {
          const name = table[target][s.imported.name];
          const local = s.local.name;
          if (s.imported.start === s.local.start || local.endsWith(`_${s.imported.name}`) || local.endsWith(`_${s.imported.name.replace(/^_/, "")}`)) {
            edits.push({ start: s.start, end: s.end, text: `${name} as ${local}` });
            locals[local] = name;
          } else edits.push({ start: s.start, end: s.end, text: local === name ? name : `${name} as ${local}` });
        }
        if (t.isExportSpecifier(s)) {
          const [own, from] = [table[f]?.[s.exported.name], target && table[target]?.[s.local.name]];
          if (own && exported.has(own)) {
            edits.push({ start: s.start, end: s.end + /^\s*,?/.exec(before.slice(s.end))[0].length, text: "" });
          } else if (own || from) {
            const [a, b] = [from || s.local.name, own || s.exported.name];
            edits.push({ start: s.start, end: s.end, text: a === b ? a : `${a} as ${b}` });
          }
        }
      }
    }
    let [code] = apply(before, edits);
    if (Object.keys(locals).length) code = renameLocals(code, locals, f).replace(/\b(\w+) as \1\b/g, "$1");
    if (code !== before) fs.writeFileSync(path.join(root, f), code);
  }
}

// An import that nothing uses, in a file that imports something else from the same place (so what gets loaded stays).
export function unusedImports(code) {
  const ast = read(code);
  let program;
  traverse(ast, { Program: (p) => void (program = p) && p.stop() });
  const edits = [];
  for (const n of ast.program.body) {
    if (!t.isImportDeclaration(n) || !n.specifiers.length) continue;
    const used = n.specifiers.filter((s) => program.scope.getBinding(s.local.name)?.referenced);
    if (used.length === n.specifiers.length || n.specifiers.some((s) => t.isImportNamespaceSpecifier(s))) continue;
    const named = used.filter((s) => t.isImportSpecifier(s)).map((s) => code.slice(s.start, s.end));
    const head = [...used.filter((s) => t.isImportDefaultSpecifier(s)).map((s) => s.local.name), ...(named.length ? [`{ ${named.join(", ")} }`] : [])].join(", ");
    edits.push({ start: n.start, end: n.end, text: head ? `import ${head} from ${code.slice(n.source.start, n.source.end)};` : `import ${code.slice(n.source.start, n.source.end)};` });
  }
  return apply(code, edits);
}

// A statement right after a return never runs: the build had none, so one here means the pass split something wrongly.
function assertReachable(code, rel) {
  traverse(read(code), {
    ReturnStatement: (p) => {
      const next = p.inList && p.getSibling(p.key + 1);
      if (next?.node && !next.isFunctionDeclaration()) throw new Error(`unbundle: ${rel}: a statement after return never runs: ${code.slice(next.node.start, next.node.end).slice(0, 60)}`);
    },
  });
}

export function run(root, table = JSON.parse(fs.readFileSync(TABLE, "utf8"))) {
  const count = {};
  const kept = factories(root, count);
  renameExports(root, table.exports);
  for (const [f, pairs] of Object.entries(table.replace || {})) {
    const at = path.join(root, f);
    fs.writeFileSync(at, replaceByHand(fs.readFileSync(at, "utf8"), pairs, f));
  }
  for (const [f, names] of Object.entries(table.locals)) {
    const at = path.join(root, f);
    fs.writeFileSync(at, renameLocals(fs.readFileSync(at, "utf8"), names, f));
  }
  for (const f of jsxFiles(root)) {
    const at = path.join(root, f);
    const before = fs.readFileSync(at, "utf8");
    let code = unbundle(before, f, count);
    if (table.functions?.[f]) {
      code = unbundle(nameFunctions(code, table.functions[f], f), f, count);
      count.functions = (count.functions || 0) + table.functions[f].filter(Boolean).length;
    }
    let n;
    [code, n] = unusedImports(code);
    count.imports = (count.imports || 0) + n;
    if (code !== before) assertReachable(code, f);
    if (code !== before) (fs.writeFileSync(at, code), (count.files = (count.files || 0) + 1));
  }
  return { ...count, kept };
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const { kept, ...count } = run(process.argv[2]);
  console.log(`unbundle: ${Object.entries(count).map(([k, v]) => `${v} ${k}`).join(", ")}`);
  for (const k of kept) console.log(`  factory kept: ${k}`);
}
