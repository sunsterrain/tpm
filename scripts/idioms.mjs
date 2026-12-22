// Write the code the way a person writes it, once every other pass has run.
//
// A minifier shortens code in ways nobody types. Each rule undoes one of them and keeps what runs, and in what order:
//   - `"u" > typeof x`, `-1 !== i`                 becomes `typeof x !== "undefined"`, `i !== -1`,
//   - `ready && load();`, `a ? b() : c();`         become `if` statements,
//   - `return void save();`                        becomes `save(); return;`,
//   - `(v = a.b) == null || v.call(a, x)`          becomes `a.b?.(x)`, `(v = a) == null ? undefined : v.b` becomes `a?.b`,
//   - `if ((x = read()) && y)`                     becomes `x = read(); if (x && y)`,
//   - `let x; ... x = read();`                     becomes `const x = read();`,
//   - `let a = 1, b = 2;`                          becomes one declaration per line,
//   - `let` that is never assigned again           becomes `const`; `var` becomes `let` or `const` where the scope is the same,
//   - `return a ? b : c ? d : e;`                  becomes `if (a) return b; ...`,
//   - `React.useState(..)`                         becomes `useState(..)` with a named import.
//   node scripts/idioms.mjs <modules dir>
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
const canExpand = (p) => p.inList || p.parentPath.isIfStatement() || isLoopBody(p);
const put = (p, statements) => {
  if (p.inList) p.replaceWithMultiple(statements);
  else p.replaceWith(statements.length === 1 && !t.isVariableDeclaration(statements[0]) ? statements[0] : t.blockStatement(statements));
};
const isUndefined = (n) => t.isIdentifier(n, { name: "undefined" }) || (t.isUnaryExpression(n, { operator: "void" }) && t.isNumericLiteral(n.argument));
const isNothing = (n) => t.isNullLiteral(n) || isUndefined(n);
const isPlainValue = (n) =>
  t.isStringLiteral(n) || t.isNumericLiteral(n) || t.isBooleanLiteral(n) || t.isNullLiteral(n) || isUndefined(n) || (t.isUnaryExpression(n) && ["-", "+"].includes(n.operator) && t.isNumericLiteral(n.argument));
const FLIP = { "==": "==", "!=": "!=", "===": "===", "!==": "!==", "<": ">", ">": "<", "<=": ">=", ">=": "<=" };
const OPPOSITE = { "==": "!=", "!=": "==", "===": "!==", "!==": "===" };

// `!test`, written without the extra `!` where the answer is the same
export function negate(n) {
  if (t.isUnaryExpression(n, { operator: "!" })) return n.argument;
  if (t.isBinaryExpression(n) && OPPOSITE[n.operator]) return t.binaryExpression(OPPOSITE[n.operator], n.left, n.right);
  return t.unaryExpression("!", n);
}

// the statements that do what `e` does when nobody reads its value
function effects(e) {
  if (t.isParenthesizedExpression(e)) return effects(e.expression);
  if (t.isSequenceExpression(e)) return e.expressions.flatMap(effects);
  if (isPlainValue(e) && !t.isIdentifier(e)) return [];
  if (t.isUnaryExpression(e, { operator: "void" })) return effects(e.argument);
  if (t.isConditionalExpression(e)) {
    const yes = effects(e.consequent);
    const no = effects(e.alternate);
    if (!yes.length && no.length) return [t.ifStatement(negate(e.test), t.blockStatement(no))];
    if (!yes.length) return effects(e.test);
    const other = !no.length ? null : no.length === 1 && t.isIfStatement(no[0]) ? no[0] : t.blockStatement(no);
    return [t.ifStatement(e.test, t.blockStatement(yes), other)];
  }
  if (t.isLogicalExpression(e) && (e.operator === "&&" || e.operator === "||")) {
    const test = e.operator === "&&" ? e.left : negate(e.left);
    const body = effects(e.right);
    if (!body.length) return effects(e.left);
    if (body.length === 1 && t.isIfStatement(body[0]) && !body[0].alternate) return [t.ifStatement(t.logicalExpression("&&", test, body[0].test), body[0].consequent)];
    return [t.ifStatement(test, t.blockStatement(body))];
  }
  return [t.expressionStatement(e)];
}

const same = (a, b) => t.isNodesEquivalent(a, b);
// a read that has no effect and gives the same value twice in a row
const isStable = (n) => t.isIdentifier(n) || t.isThisExpression(n) || (t.isMemberExpression(n) && !n.computed && isStable(n.object));

// `v` is a scratch variable: written once here and read only inside `node`
function scratch(p, name, reads) {
  const b = p.scope.getBinding(name);
  if (!b || b.kind === "param" || b.constantViolations.length !== 1 || b.referencePaths.length !== reads) return null;
  const d = b.path;
  if (!d.isVariableDeclarator() || d.node.init || !d.parentPath.parentPath || d.parentPath.parentPath.isForXStatement()) return null;
  if (!b.constantViolations[0].findParent((x) => x === p) || !b.referencePaths.every((r) => r.findParent((x) => x === p))) return null;
  return b;
}

// (v = EXPR) == null
const nullTest = (n) => t.isBinaryExpression(n) && (n.operator === "==" || n.operator === "!=") && t.isNullLiteral(n.right) && t.isAssignmentExpression(n.left, { operator: "=" }) && t.isIdentifier(n.left.left) ? { name: n.left.left.name, value: n.left.right, empty: n.operator === "==" } : null;

// EXPR?.rest, where `chain` is `v.rest` / `v(..)` / `v.call(obj, ..)`; null when `chain` does not start at `v`
function optional(chain, name, value) {
  if (t.isCallExpression(chain) && t.isMemberExpression(chain.callee) && !chain.callee.computed && chain.callee.property.name === "call" && t.isIdentifier(chain.callee.object, { name })) {
    const [self, ...args] = chain.arguments;
    if (t.isMemberExpression(value) && isStable(value.object) && self && same(self, value.object)) return t.optionalCallExpression(value, args, true);
    if (isUndefined(self) && t.isIdentifier(value)) return t.optionalCallExpression(value, args, true);
    return null;
  }
  if (t.isMemberExpression(chain)) {
    if (t.isIdentifier(chain.object, { name })) return t.optionalMemberExpression(value, chain.property, chain.computed, true);
    const inner = optional(chain.object, name, value);
    return inner && t.optionalMemberExpression(inner, chain.property, chain.computed, false);
  }
  if (t.isCallExpression(chain)) {
    if (t.isIdentifier(chain.callee, { name })) return t.isMemberExpression(value) ? null : t.optionalCallExpression(value, chain.arguments, true);
    const inner = optional(chain.callee, name, value);
    return inner && t.optionalCallExpression(inner, chain.arguments, false);
  }
  return null;
}
const mentions = (n, name) => {
  let count = 0;
  t.traverseFast(n, (x) => void (t.isIdentifier(x, { name }) && count++));
  return count;
};

const PURE_OBJECTS = new Set(["Math", "Object", "JSON", "Array", "Number", "String", "Promise", "Date"]);
// the assignment or comma list that runs before anything else in `n`, with a way to replace it.
// `fixed(name)` says a variable never changes, so reading it earlier or later is the same.
function firstEffect(n, set, fixed) {
  if (!n) return null;
  if (t.isAssignmentExpression(n)) return t.isIdentifier(n.left) && n.operator === "=" ? { node: n, set } : null;
  if (t.isSequenceExpression(n)) return { node: n, set };
  const still = (x) => isPlainValue(x) || (t.isIdentifier(x) && fixed(x.name)) || t.isFunction(x) || (t.isTemplateLiteral(x) && x.expressions.every(still));
  // operands in the order they run; stops at the first one that does something
  const walk = (slots) => {
    for (const [holder, key] of slots) {
      const x = holder[key];
      if (!x || still(x)) continue;
      return firstEffect(x, (y) => (holder[key] = y), fixed);
    }
    return null;
  };
  const list = (xs) => xs.map((_, i) => [xs, i]);
  if (t.isBinaryExpression(n)) return walk([[n, "left"], [n, "right"]]);
  if (t.isLogicalExpression(n)) return walk([[n, "left"]].filter(() => !still(n.left)));
  if (t.isConditionalExpression(n)) return walk([[n, "test"]]);
  if (t.isUnaryExpression(n) && n.operator !== "typeof" && n.operator !== "delete") return walk([[n, "argument"]]);
  if (t.isAwaitExpression(n) || t.isSpreadElement(n)) return walk([[n, "argument"]]);
  if (t.isMemberExpression(n) && !n.computed) return walk([[n, "object"]]);
  if (t.isOptionalMemberExpression(n)) return walk([[n, "object"]]);
  if (t.isTemplateLiteral(n)) return walk(list(n.expressions));
  if (t.isArrayExpression(n)) return walk(list(n.elements));
  if (t.isObjectExpression(n)) {
    const slots = [];
    for (const q of n.properties) {
      if (t.isObjectProperty(q) && !q.computed) slots.push([q, "value"]);
      else if (t.isSpreadElement(q)) slots.push([q, "argument"]);
      else if (!t.isObjectMethod(q)) break;
    }
    return walk(slots);
  }
  if (t.isCallExpression(n) || t.isNewExpression(n)) {
    const c = n.callee;
    const known = (t.isIdentifier(c) && fixed(c.name)) || (t.isMemberExpression(c) && !c.computed && t.isIdentifier(c.object) && PURE_OBJECTS.has(c.object.name));
    if (known) return walk(list(n.arguments));
    if (t.isIdentifier(c) || t.isSuper(c) || t.isImport(c) || t.isSequenceExpression(c)) return null;
    return walk([[n, "callee"]]);
  }
  if (t.isOptionalCallExpression(n) && !t.isIdentifier(n.callee)) return walk([[n, "callee"]]);
  return null;
}

const depth = (n) => (t.isConditionalExpression(n) ? 1 + Math.max(depth(n.consequent), depth(n.alternate)) : 0);

// `return a ? b : c ? d : e` as early returns
function returns(n) {
  if (!t.isConditionalExpression(n)) return [t.returnStatement(isUndefined(n) ? null : n)];
  const nested = depth(n.consequent) > 0;
  if (nested && !t.isConditionalExpression(n.alternate)) return [t.ifStatement(negate(n.test), t.blockStatement(returns(n.alternate))), ...returns(n.consequent)];
  const yes = returns(n.consequent);
  return [t.ifStatement(n.test, yes.length === 1 && isPlainValue(n.consequent) ? yes[0] : t.blockStatement(yes)), ...returns(n.alternate)];
}
const splitsReturn = (n) => {
  if (!t.isConditionalExpression(n)) return false;
  if (depth(n) >= 2) return true;
  const big = (x) => t.isJSXElement(x) || t.isJSXFragment(x);
  return (isNothing(n.alternate) && big(n.consequent)) || (isNothing(n.consequent) && big(n.alternate));
};

const REACT_NAMES = new Set(["useState", "useEffect", "useCallback", "useMemo", "useRef", "useId", "useContext", "useLayoutEffect", "useImperativeHandle", "useEffectEvent", "useReducer", "useTransition", "useDeferredValue", "useSyncExternalStore", "useInsertionEffect", "forwardRef", "memo", "createContext", "createElement", "cloneElement", "isValidElement", "lazy", "startTransition", "Children", "Fragment", "Suspense", "Component", "PureComponent"]);

// one round over the file; returns how many rewrites were made
function rewrite(ast, stats) {
  let changed = 0;
  const did = (k) => void (stats[k]++, changed++);
  traverse(ast, {
    BinaryExpression(p) {
      const { left, right, operator } = p.node;
      if (t.isUnaryExpression(right, { operator: "typeof" }) && t.isStringLiteral(left, { value: "u" }) && "<>".includes(operator)) {
        p.replaceWith(t.binaryExpression(operator === ">" ? "!==" : "===", right, t.stringLiteral("undefined")));
        return did("typeofs");
      }
      if (t.isUnaryExpression(left, { operator: "typeof" }) && t.isStringLiteral(right, { value: "u" }) && "<>".includes(operator)) {
        p.replaceWith(t.binaryExpression(operator === "<" ? "!==" : "===", left, t.stringLiteral("undefined")));
        return did("typeofs");
      }
      if (FLIP[operator] && isPlainValue(left) && !isPlainValue(right)) {
        p.replaceWith(t.binaryExpression(FLIP[operator], right, left));
        did("flipped");
      }
    },
    "ConditionalExpression|LogicalExpression": {
      exit(p) {
        const n = p.node;
        const test = nullTest(t.isConditionalExpression(n) ? n.test : n.left);
        if (!test) return;
        const { name, value, empty } = test;
        if (mentions(value, name)) return;
        if (t.isConditionalExpression(n)) {
          const [none, some] = empty ? [n.consequent, n.alternate] : [n.alternate, n.consequent];
          if (mentions(none, name)) return;
          if (t.isIdentifier(some, { name }) && scratch(p, name, 1)) {
            p.replaceWith(t.logicalExpression("??", value, none));
            return did("optional");
          }
          if (!isUndefined(none) || mentions(some, name) !== 1 || !scratch(p, name, 1)) return;
          const chain = optional(some, name, value);
          if (chain) {
            p.replaceWith(chain);
            did("optional");
          }
          return;
        }
        // as a statement only: the value of `x == null || ..` is not the value of `x?.(..)`
        if (!p.parentPath.isExpressionStatement() || n.operator !== (empty ? "||" : "&&") || mentions(n.right, name) !== 1 || !scratch(p, name, 1)) return;
        const chain = optional(n.right, name, value);
        if (chain) {
          p.replaceWith(chain);
          did("optional");
        }
      },
    },
    ExpressionStatement(p) {
      const e = p.node.expression;
      if (!canExpand(p) || !(t.isConditionalExpression(e) || t.isLogicalExpression(e) || t.isSequenceExpression(e) || t.isUnaryExpression(e, { operator: "void" }))) return;
      if (t.isLogicalExpression(e) && (e.operator === "??" || nullTest(e.left))) return;
      const out = effects(e);
      if (out.length === 1 && t.isExpressionStatement(out[0]) && out[0].expression === e) return;
      put(p, out);
      did("ifs");
    },
    ReturnStatement(p) {
      const a = p.node.argument;
      if (!a || !canExpand(p)) return;
      if (t.isUnaryExpression(a, { operator: "void" }) && !t.isNumericLiteral(a.argument)) {
        put(p, [...effects(a.argument), t.returnStatement()]);
        return did("voids");
      }
      if (splitsReturn(a)) {
        put(p, returns(a));
        did("returns");
      }
    },
  });
  if (changed) return changed;
  traverse(ast, {
    "IfStatement|ReturnStatement|ThrowStatement|ExpressionStatement|VariableDeclaration|SwitchStatement"(p) {
      if (!canExpand(p) || (p.isVariableDeclaration() && (!p.inList || p.node.declarations.length !== 1 || !p.node.declarations[0].init))) return;
      if (p.isIfStatement() && p.key === "alternate") return;
      const holder = p.isVariableDeclaration() ? p.node.declarations[0] : p.node;
      const key = p.isIfStatement() ? "test" : p.isVariableDeclaration() ? "init" : p.isExpressionStatement() ? "expression" : p.isSwitchStatement() ? "discriminant" : "argument";
      const e = holder[key];
      if (!e || (p.isExpressionStatement() && t.isAssignmentExpression(e))) return;
      const fixed = (name) => !p.scope.hasBinding(name, true) || !!p.scope.getBinding(name)?.constant;
      const found = firstEffect(e, (x) => (holder[key] = x), fixed);
      if (!found || (p.isExpressionStatement() && found.node === e)) return;
      if (t.isSequenceExpression(found.node)) {
        const all = found.node.expressions;
        // `(0, obj.fn)(..)` drops `this`; it is not a list of statements
        if (all.length === 2 && t.isNumericLiteral(all[0])) return;
        found.set(all.at(-1));
        put(p, [...all.slice(0, -1).flatMap(effects), p.node]);
      } else {
        const name = found.node.left.name;
        if ((t.isConditionalExpression(e) || t.isLogicalExpression(e)) && nullTest(t.isConditionalExpression(e) ? e.test : e.left)?.name === name && scratch(p, name, 1)) return;
        found.set(t.identifier(name));
        put(p, [t.expressionStatement(found.node), p.node]);
      }
      did("hoisted");
    },
  });
  if (changed) return changed;
  traverse(ast, {
    VariableDeclaration(p) {
      if (p.node.declarations.length < 2 || p.parentPath.isFor() || !(p.inList || p.parentPath.isExportNamedDeclaration())) return;
      const { kind, declarations } = p.node;
      if (p.parentPath.isExportNamedDeclaration()) p.parentPath.replaceWithMultiple(declarations.map((d) => t.exportNamedDeclaration(t.variableDeclaration(kind, [d]))));
      else p.replaceWithMultiple(declarations.map((d) => t.variableDeclaration(kind, [d])));
      did("declarations");
    },
  });
  return changed;
}

const inTypeOfOrder = (p, before) => p.node.start != null && before.node.start != null && p.node.start > before.node.start;

// `let x;` followed later in the same block by `x = value;`, with nothing about `x` in between
function join(ast, stats) {
  let changed = 0;
  traverse(ast, {
    VariableDeclaration(p) {
      if (!p.inList || p.node.declarations.length !== 1 || p.node.kind === "const") return;
      const { id, init } = p.node.declarations[0];
      if (init || !t.isIdentifier(id)) return;
      const b = p.scope.getBinding(id.name);
      if (!b || b.path.parentPath !== p || !b.constantViolations.length) return;
      const first = b.constantViolations.find((v) => v.parentPath.isExpressionStatement() && v.parentPath.container === p.container && v.isAssignmentExpression({ operator: "=" }) && t.isIdentifier(v.node.left));
      if (!first || mentions(first.node.right, id.name)) return;
      const spot = first.parentPath;
      if (![...b.referencePaths, ...b.constantViolations].every((r) => r === first || inTypeOfOrder(r, spot))) return;
      spot.replaceWith(t.variableDeclaration(p.node.kind, [t.variableDeclarator(id, first.node.right)]));
      p.remove();
      stats.joined++;
      changed++;
    },
  });
  return changed;
}

function constants(ast, stats) {
  traverse(ast, {
    VariableDeclaration(p) {
      const n = p.node;
      if (n.kind === "const") return;
      const names = Object.keys(t.getBindingIdentifiers(n));
      const bindings = names.map((k) => p.scope.getBinding(k));
      if (bindings.some((b) => !b)) return;
      if (n.kind === "var") {
        // the same scope and never touched before this line, so `let` behaves the same
        const top = p.parentPath.isProgram() || (p.parentPath.isBlockStatement() && p.parentPath.parentPath.isFunction());
        const loop = p.parentPath.isFor() && p.key !== "body" && p.parentPath.parentPath.isBlockStatement();
        const inside = (r) => (loop ? !!r.findParent((x) => x === p.parentPath) : true);
        if (!top && !loop) return;
        if (!bindings.every((b) => b.path.findParent((x) => x === p) && !b.constantViolations.some((v) => v.isVariableDeclarator() || v.isFunctionDeclaration()) && [...b.referencePaths, ...b.constantViolations].every((r) => r.node.start > n.start && inside(r) && !(loop && r.getFunctionParent() !== p.getFunctionParent())))) return;
        n.kind = "let";
        stats.vars++;
      }
      const forIn = p.parentPath.isForXStatement({ left: n });
      if (!forIn && n.declarations.some((d) => !d.init)) return;
      if (!bindings.every((b) => b.constantViolations.length === 0)) return;
      n.kind = "const";
      stats.constants++;
    },
  });
}

function reactNames(ast, stats) {
  traverse(ast, {
    Program(program) {
      const imported = program.get("body").find((s) => s.isImportDeclaration() && s.node.source.value === "react" && s.node.specifiers.some((x) => t.isImportNamespaceSpecifier(x) || t.isImportDefaultSpecifier(x)));
      if (!imported) return;
      const whole = imported.node.specifiers.find((x) => !t.isImportSpecifier(x));
      const local = whole.local.name;
      const uses = new Map();
      let rest = 0;
      for (const r of program.scope.getBinding(local).referencePaths) {
        const m = r.parent;
        const name = (t.isMemberExpression(m, { object: r.node }) && !m.computed && m.property.name) || (t.isJSXMemberExpression(m) && m.object === r.node && m.property.name);
        if (!name || !REACT_NAMES.has(name)) rest++;
        else uses.set(name, [...(uses.get(name) || []), r.parentPath]);
      }
      const already = new Map();
      for (const s of program.get("body")) if (s.isImportDeclaration() && s.node.source.value === "react") for (const x of s.node.specifiers) if (t.isImportSpecifier(x)) already.set(x.imported.name, x.local.name);
      const taken = new Set();
      program.traverse({ Scope: (q) => void Object.keys(q.scope.bindings).forEach((k) => taken.add(k)), ReferencedIdentifier: (q) => void (q.scope.hasBinding(q.node.name, true) || taken.add(q.node.name)) });
      Object.keys(program.scope.bindings).forEach((k) => taken.add(k));
      const fresh = [];
      for (const [name, paths] of uses) {
        if (already.get(name) !== name) {
          if (taken.has(name)) {
            rest++;
            continue;
          }
          fresh.push(name);
        }
        for (const q of paths) {
          q.replaceWith(q.isJSXMemberExpression() ? t.jsxIdentifier(name) : t.identifier(name));
          stats.react++;
        }
      }
      if (fresh.length) {
        const specs = fresh.sort().map((n) => t.importSpecifier(t.identifier(n), t.identifier(n)));
        const named = program.get("body").find((s) => s.isImportDeclaration() && s.node.source.value === "react" && s.node.specifiers.every((x) => t.isImportSpecifier(x)));
        if (named) named.node.specifiers.push(...specs);
        else imported.insertAfter(t.importDeclaration(specs, t.stringLiteral("react")));
      }
      if (!rest) {
        imported.node.specifiers = imported.node.specifiers.filter((x) => x !== whole);
        if (!imported.node.specifiers.length) imported.remove();
      }
    },
  });
}

// a `return;` that only marks the end of the function
function lastReturns(ast) {
  const trim = (list) => {
    const last = list.at(-1);
    if (t.isReturnStatement(last) && !last.argument) {
      list.pop();
      return trim(list);
    }
    if (t.isIfStatement(last)) for (const k of ["consequent", "alternate"]) if (t.isBlockStatement(last[k])) trim(last[k].body);
  };
  traverse(ast, { Function: (p) => void (t.isBlockStatement(p.node.body) && trim(p.node.body.body)) });
}

// `if (a) if (b) save();` becomes `if (a && b) save();`; other statements inside statements get their braces
function nested(ast) {
  const wrap = (node, key) => {
    if (t.isIfStatement(node[key]) || t.isLoop(node[key]) || t.isTryStatement(node[key]) || t.isSwitchStatement(node[key])) node[key] = t.blockStatement([node[key]]);
  };
  traverse(ast, {
    IfStatement: {
      exit(p) {
        const inner = t.isBlockStatement(p.node.consequent) && p.node.consequent.body.length === 1 ? p.node.consequent.body[0] : p.node.consequent;
        if (!p.node.alternate && t.isIfStatement(inner) && !inner.alternate && !inner.leadingComments?.length) {
          p.node.test = t.logicalExpression("&&", p.node.test, inner.test);
          p.node.consequent = inner.consequent;
        }
        wrap(p.node, "consequent");
        if (!t.isIfStatement(p.node.alternate)) wrap(p.node, "alternate");
      },
    },
    Loop: (p) => wrap(p.node, "body"),
  });
}

const parseCode = (text) => parse(text, { sourceType: "module", plugins: ["jsx"] });
export const newStats = () => ({ typeofs: 0, flipped: 0, optional: 0, ifs: 0, voids: 0, returns: 0, hoisted: 0, declarations: 0, joined: 0, vars: 0, constants: 0, react: 0 });
export function idioms(code) {
  let text = code;
  const stats = newStats();
  const print = (ast) => gen(ast, { jsescOption: { minimal: true } }).code + "\n";
  for (let round = 0; round < 40; round++) {
    const ast = parseCode(text);
    if (!rewrite(ast, stats)) break;
    lastReturns(ast);
    text = print(ast);
  }
  for (let round = 0; round < 6; round++) {
    const ast = parseCode(text);
    if (!join(ast, stats)) break;
    text = print(ast);
  }
  const ast = parseCode(text);
  // scratch variables whose only use became `?.`
  traverse(ast, {
    VariableDeclaration(p) {
      if (p.node.declarations.length !== 1 || p.node.declarations[0].init || !t.isIdentifier(p.node.declarations[0].id) || !p.inList) return;
      const b = p.scope.getBinding(p.node.declarations[0].id.name);
      if (b && b.path.parentPath === p && !b.referenced && !b.constantViolations.length && !p.parentPath.isForXStatement()) p.remove();
    },
  });
  text = print(ast);
  const last = parseCode(text);
  constants(last, stats);
  reactNames(last, stats);
  nested(last);
  const out = print(last);
  return { code: Object.values(stats).some(Boolean) ? out : code, stats };
}

export function run(dir) {
  const total = { files: 0, ...newStats() };
  for (const rel of fs.readdirSync(dir, { recursive: true }).filter((x) => x.endsWith(".jsx")).sort()) {
    const file = path.join(dir, rel);
    const before = fs.readFileSync(file, "utf8");
    const { code, stats } = idioms(before);
    if (code === before) continue;
    fs.writeFileSync(file, code);
    total.files++;
    for (const k of Object.keys(stats)) total[k] += stats[k];
  }
  return total;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) console.log("idioms:", JSON.stringify(run(process.argv[2])));
