// First half of the naming pass: read one file and note, for every variable, what it is made from and
// where it is used. The result is plain data (no syntax tree), so the whole program fits in memory.
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import * as t from "@babel/types";

export const traverse = traverseModule.default || traverseModule;
export const parseFile = (code) => parse(code, { sourceType: "module", plugins: ["jsx"] });

// Which variable does this identifier stand for? `null` when it is a key, a label or a global.
export function bindingAt(p) {
  const n = p.node, parent = p.parent, key = p.key;
  if (n.type === "JSXIdentifier") {
    if (key === "name" && parent.type === "JSXAttribute") return null;
    if (key === "property" && parent.type === "JSXMemberExpression") return null;
    if (parent.type === "JSXNamespacedName") return null;
    if (/^[a-z]/.test(n.name) && parent.type !== "JSXMemberExpression") return null;
  } else {
    if (key === "property" && !parent.computed && /MemberExpression$/.test(parent.type)) return null;
    if (key === "key" && !parent.computed && /(Property|Method)$/.test(parent.type)) return null;
    if (key === "label" || parent.type === "MetaProperty") return null;
    if (parent.type === "ExportSpecifier") { if (key !== "local" || p.parentPath.parent.source) return null; }
    else if (key === "imported" || key === "exported") return null;
  }
  const own = key === "id" && (parent.type === "FunctionDeclaration" || parent.type === "ClassDeclaration");
  const scope = own ? p.parentPath.scope.parent : p.scope;
  return scope.getBinding(n.name) || undefined; // undefined: a global
}

const inner = (n) => {
  while (n && (n.type === "ParenthesizedExpression" || n.type === "ChainExpression")) n = n.expression;
  return n;
};
const keyOf = (n) => (n.computed ? null : n.key.type === "Identifier" ? n.key.name : n.key.type === "StringLiteral" ? n.key.value : null);

export function readNames(file, code, english = {}) {
  const ast = parseFile(code);
  const vars = new Map(); // start -> record
  const calls = []; // calls and elements whose props we can follow
  const sites = []; // where a prop or a returned key is written: [side, variable, key, start, end]
  const id = (b) => `${file}:${b.identifier.start}`;
  const rec = (b) => {
    const k = b.identifier.start;
    let r = vars.get(k);
    if (!r) vars.set(k, (r = { id: `${file}:${k}`, name: b.identifier.name, kind: b.kind, top: b.scope.path.isProgram(), from: [], uses: [], props: {}, refs: 0, tag: false, other: 0 }));
    return r;
  };
  const text = (n) => {
    // English words inside an element, looked up from its translation ids
    const out = [];
    t.traverseFast(n, (x) => {
      if (out.length > 1) return;
      if (x.type === "JSXText" && /[A-Za-z]{2}/.test(x.value)) out.push(x.value.trim());
      if (x.type === "JSXElement" && x.openingElement.name.name === "Trans") {
        const a = x.openingElement.attributes.find((q) => q.name?.name === "id")?.value?.value;
        if (typeof english[a] === "string") out.push(english[a]);
      }
      if (x.type === "CallExpression" && x.callee.property?.name === "_" && x.arguments[0]?.type === "StringLiteral" && typeof english[x.arguments[0].value] === "string") out.push(english[x.arguments[0].value]);
    });
    return out[0];
  };
  // a small copy of an expression with its variables resolved
  const S = (n, scope, d = 5) => {
    n = inner(n);
    if (!n || d < 0) return null;
    const s = (x) => S(x, scope, d - 1);
    switch (n.type) {
      case "Identifier": { const b = scope.getBinding(n.name); return ["id", b ? id(b) : null, n.name]; }
      case "ThisExpression": return ["this"];
      case "StringLiteral": return ["s", n.value.slice(0, 200)];
      case "NumericLiteral": return ["n", n.value];
      case "BooleanLiteral": return ["bool"];
      case "NullLiteral": return ["null"];
      case "RegExpLiteral": return ["re"];
      case "TemplateLiteral": return ["t", n.quasis.map((q) => q.value.cooked).join("\0").slice(0, 160), n.expressions.slice(0, 3).map(s)];
      case "MemberExpression": case "OptionalMemberExpression":
        return n.computed ? ["at", s(n.object), s(n.property)] : ["m", s(n.object), n.property.name || n.property.id?.name];
      case "CallExpression": case "OptionalCallExpression": case "NewExpression":
        return [n.type === "NewExpression" ? "new" : "call", s(n.callee), n.arguments.slice(0, 4).map(s)];
      case "AwaitExpression": return ["await", s(n.argument)];
      case "SpreadElement": return ["...", s(n.argument)];
      case "UnaryExpression": return ["u", n.operator, s(n.argument)];
      case "BinaryExpression": return ["b", n.operator, s(n.left), s(n.right)];
      case "LogicalExpression": return ["or", n.operator, s(n.left), s(n.right)];
      case "AssignmentExpression": return s(n.right);
      case "ConditionalExpression": return ["?", s(n.test), s(n.consequent), s(n.alternate)];
      case "ObjectExpression": return ["o", n.properties.slice(0, 30).map((q) => (q.type === "SpreadElement" ? ["...", d > 3 ? s(q.argument) : null] : [keyOf(q)]))];
      case "ArrayExpression": return ["a", n.elements.slice(0, 2).map((x) => x && s(x))];
      case "JSXElement": return ["jsx", n.openingElement.name.name || ""];
      case "FunctionExpression": case "ArrowFunctionExpression": return fn(n, d);
      default: return null;
    }
  };
  const fnScopes = new Map();
  const fn = (n, d = 4) => {
    const scope = fnScopes.get(n);
    if (!scope) return ["f", [], null, [], []];
    let result = null; const done = []; const sets = [];
    const expression = (x) => {
      x = inner(x);
      if (x?.type === "AwaitExpression") x = inner(x.argument);
      if (x?.type === "UnaryExpression" && x.operator === "void") x = x.argument;
      if (x && /^(Optional)?CallExpression$/.test(x.type)) done.push(S(x, scope, 2));
    };
    if (n.body.type !== "BlockStatement") { result = S(n.body, scope, d - 1); expression(n.body); }
    else for (const x of n.body.body) {
      if (x.type === "ExpressionStatement") expression(x.expression);
      if (x.type === "ReturnStatement" && x.argument) result = S(x.argument, scope, d - 1);
      if (x.type === "TryStatement") for (const y of x.block.body) if (y.type === "ExpressionStatement") expression(y.expression);
    }
    return ["f", n.params.slice(0, 4).map((q) => (q.type === "Identifier" ? `${file}:${q.start}` : null)), result, done.slice(0, 4), sets, n.async];
  };
  const bags = new Map(); // function start -> prop names it takes apart
  traverse(ast, { Function(p) { fnScopes.set(p.node, p.scope); } });

  const patternKeys = (pattern, scope, note) => {
    for (const q of pattern.properties) {
      if (q.type === "RestElement") { note(null); continue; }
      const k = keyOf(q);
      if (k === null) { note(null); continue; }
      const v = q.value.type === "AssignmentPattern" ? q.value.left : q.value;
      const b = v.type === "Identifier" ? scope.getBinding(v.name) : null;
      note(k, b ? id(b) : null, q);
    }
  };
  // names for what a pattern takes apart
  const assignPattern = (target, source, scope) => {
    if (!target) return;
    if (target.type === "Identifier") { const b = scope.getBinding(target.name); if (b) rec(b).from.push(source); }
    else if (target.type === "AssignmentPattern") { assignPattern(target.left, source, scope); }
    else if (target.type === "ObjectPattern") for (const q of target.properties) { if (q.type !== "RestElement" && keyOf(q) !== null) assignPattern(q.value, ["m", source, keyOf(q)], scope); else if (q.type === "RestElement") assignPattern(q.argument, ["rest", source], scope); }
    else if (target.type === "ArrayPattern") target.elements.forEach((q, i) => q && assignPattern(q.type === "RestElement" ? q.argument : q, [q.type === "RestElement" ? "tail" : "nth", source, i], scope));
  };
  const use = (n, how, scope) => {
    n = inner(n);
    if (n?.type === "Identifier") { const b = scope.getBinding(n.name); if (b) rec(b).uses.push(how); }
  };
  const functionId = (p) => {
    // the variable a function is stored in
    if (p.node.type === "FunctionDeclaration" && p.node.id) return p.parentPath.scope.getBinding(p.node.id.name);
    if (p.parentPath.isVariableDeclarator() && p.parent.id.type === "Identifier") return p.parentPath.scope.getBinding(p.parent.id.name);
    return null;
  };

  traverse(ast, {
    "Identifier|JSXIdentifier"(p) {
      const b = bindingAt(p);
      if (!b) return;
      const r = rec(b);
      if (p.node === b.identifier) return;
      r.refs++;
      const parent = p.parent, key = p.key;
      if (p.node.type === "JSXIdentifier") { r.tag = true; if (parent.type === "JSXOpeningElement") r.uses.push(["tag"]); else if (parent.type !== "JSXClosingElement") r.other++; return; }
      if (key === "callee" && /^(Optional)?CallExpression$/.test(parent.type)) return;
      if (parent.type === "ExportSpecifier" || parent.type === "ExportDefaultDeclaration") return;
      r.other++;
      if (key === "object" && !parent.computed && /MemberExpression$/.test(parent.type)) {
        const called = p.parentPath.key === "callee";
        const k = (called ? "()" : "") + (parent.property.name || "");
        r.props[k] = (r.props[k] || 0) + 1;
        if (!called) sites.push(["W", id(b), k, parent.property.start, parent.property.end]);
      }
    },
    VariableDeclarator(p) { if (p.node.init) assignPattern(p.node.id, S(p.node.init, p.scope), p.scope); },
    AssignmentExpression(p) {
      const { left, right, operator } = p.node;
      if (operator !== "=" ) return;
      assignPattern(left, S(right, p.scope, 4), p.scope);
      if (left.type === "MemberExpression" && !left.computed && left.property.name === "current" && left.object.type === "Identifier") { const b = p.scope.getBinding(left.object.name); if (b) rec(b).from.push(["held", S(right, p.scope, 3)]); }
      if (left.type === "MemberExpression" && !left.computed) use(right, ["set", left.property.name, S(left.object, p.scope, 1)], p.scope);
    },
    ForOfStatement(p) { if (p.node.left.type === "VariableDeclaration") assignPattern(p.node.left.declarations[0].id, ["each", S(p.node.right, p.scope)], p.scope); },
    ForInStatement(p) { if (p.node.left.type === "VariableDeclaration") assignPattern(p.node.left.declarations[0].id, ["key", S(p.node.right, p.scope)], p.scope); },
    CatchClause(p) { if (p.node.param?.type === "Identifier") rec(p.scope.getBinding(p.node.param.name)).from.push(["caught"]); },
    BinaryExpression(p) {
      const { left, right } = p.node;
      use(left, ["compare", S(right, p.scope, 2)], p.scope); use(right, ["compare", S(left, p.scope, 2)], p.scope);
    },
    ReturnStatement(p) {
      const f = p.getFunctionParent(), b = f && functionId(f);
      if (b) use(p.node.argument, ["returned", id(b)], p.scope);
    },
    "ClassMethod|ObjectMethod"(p) {
      if (p.node.kind === "set") p.node.params.forEach((q) => assignPattern(q, ["name", keyOf(p.node)], p.scope));
      p.node.params.forEach((q, i) => assignPattern(q, ["param", null, i, keyOf(p.node)], p.scope));
    },
    Function(p) {
      if (p.isObjectMethod() || p.isClassMethod()) return;
      const f = functionId(p);
      let source;
      if (f) source = (i) => ["param", id(f), i, null];
      else if ((p.listKey === "arguments") && /^(Optional)?CallExpression$|^NewExpression$/.test(p.parent.type)) {
        const c = S(p.parent.callee, p.parentPath.scope, 4), at = p.key, first = S(p.parent.arguments[0], p.parentPath.scope, 1);
        source = (i) => ["arg", c, at, i, at ? first : null];
        // `const x = useCallback((a) => ..)`: the parameters belong to `x`
        if (p.parentPath.parentPath.isVariableDeclarator() && p.parentPath.parent.id.type === "Identifier" && /^(use[A-Z]|debounce|throttle)/.test(p.parent.callee.name || "")) {
          const b = p.scope.getBinding(p.parentPath.parent.id.name);
          if (b) source = (i) => ["param", id(b), i, null];
        }
      } else if (p.parentPath.isObjectProperty() || p.parentPath.isClassProperty()) source = (i) => ["param", null, i, keyOf(p.parent)];
      else if (p.parentPath.isJSXExpressionContainer() && p.parentPath.parentPath.isJSXAttribute()) source = (i) => ["param", null, i, p.parentPath.parent.name.name];
      else source = () => null;
      p.node.params.forEach((q, i) => { const s = source(i); if (s) assignPattern(q.type === "RestElement" ? q.argument : q, s, p.scope); });
      if (f) {
        const first = p.node.params[0]?.type === "AssignmentPattern" ? p.node.params[0].left : p.node.params[0];
        const r = rec(f);
        r.params = p.node.params.map((q) => (q.type === "Identifier" ? `${file}:${q.start}` : q.type === "AssignmentPattern" && q.left.type === "Identifier" ? `${file}:${q.left.start}` : null));
        if (first?.type === "ObjectPattern") { const keys = {}; let open = false; patternKeys(first, p.scope, (k, v, q) => { if (k === null) open = true; else { keys[k] = v; sites.push(["P", id(f), k, q.key.start, q.key.end]); } }); r.takes = { keys, open }; }
        r.gives = returned(p, id(f));
        r.isFunction = true;
      }
    },
    "CallExpression|OptionalCallExpression|NewExpression"(p) {
      const c = p.node.callee;
      const callee = S(c, p.scope, 3);
      p.node.arguments.forEach((a, i) => use(a, ["passed", callee, i, p.node.arguments.length], p.scope));
      if (c.type === "Identifier") {
        const b = p.scope.getBinding(c.name);
        if (!b) return;
        const a = p.node.arguments[0];
        const call = { to: id(b), args: p.node.arguments.slice(0, 6).map((x) => S(x, p.scope, 3)) };
        if (a?.type === "ObjectExpression") {
          call.keys = {}; call.open = false;
          for (const q of a.properties) { const k = q.type === "SpreadElement" ? null : keyOf(q); if (k !== null) sites.push(["P", id(b), k, q.key.start, q.key.end]); if (k === null) call.open = true; else call.keys[k] = q.type === "ObjectMethod" ? null : S(q.value, p.scope, 3); }
        } else if (a) call.open = true;
        // const { a, b } = call()
        let up = p.parentPath, node = p.node;
        if (up.isAwaitExpression()) { node = up.node; up = up.parentPath; }
        if (up.isVariableDeclarator() && up.node.init === node) {
          if (up.node.id.type === "ObjectPattern") { call.takes = {}; patternKeys(up.node.id, up.scope, (k, v, q) => { if (k === null) call.takesOpen = true; else { call.takes[k] = v; sites.push(["R", id(b), k, q.key.start, q.key.end]); } }); }
          else if (up.node.id.type === "Identifier") call.into = id(up.scope.getBinding(up.node.id.name));
          else call.takesOpen = true;
        } else if (!up.isExpressionStatement()) call.takesOpen = true;
        calls.push(call);
      }
    },
    ObjectProperty(p) {
      if (p.parentPath.isObjectPattern()) return;
      const k = keyOf(p.node);
      if (k) use(p.node.value, ["key", k], p.scope);
    },
    JSXOpeningElement(p) {
      const n = p.node.name;
      const b = n.type === "JSXIdentifier" && !/^[a-z]/.test(n.name) ? p.scope.getBinding(n.name) : null;
      const tag = b ? id(b) : n.name || "";
      const label = p.node.attributes.some((a) => /^on[A-Z]/.test(a.name?.name || "")) ? text(p.parent) || p.node.attributes.map((a) => a.name && /label|title|tooltip|children|content/i.test(a.name.name) && a.value && text({ ...t.jsxFragment(t.jsxOpeningFragment(), t.jsxClosingFragment(), [a.value.type === "JSXExpressionContainer" ? a.value : t.jsxText(a.value.value || "")]) })).find(Boolean) : undefined;
      const call = b && { to: tag, tag: true, keys: {}, open: false, args: [] };
      for (const a of p.node.attributes) {
        if (a.type === "JSXSpreadAttribute") { if (call) call.open = true; continue; }
        const v = a.value?.type === "JSXExpressionContainer" ? a.value.expression : a.value;
        const k = a.name.name;
        if (call) sites.push(["P", tag, k, a.name.start, a.name.end]);
        if (v) {
          use(v, ["attr", k, tag, label], p.scope);
          // `onClick={() => save()}` says as much about `save` as `onClick={save}`
          if (v.type === "ArrowFunctionExpression" && v.body.type === "CallExpression" && !v.body.arguments.length) use(v.body.callee, ["attr", k, tag, label], p.scope);
          if (v.type === "UnaryExpression" && v.operator === "!") use(v.argument, ["attr", k, tag, null, "not"], p.scope);
          const f = v.type === "ObjectExpression" ? null : S(v, p.scope, 3);
          if (call) call.keys[k] = f;
        } else if (call) call.keys[k] = ["bool"];
      }
      if (call) calls.push(call);
    },
    JSXExpressionContainer(p) {
      if (p.parentPath.isJSXAttribute()) return;
      const e = p.node.expression;
      const tag = p.parent.openingElement?.name.name || "";
      use(e, ["child", tag], p.scope);
      if (e.type === "LogicalExpression" && e.operator === "&&" && e.right.type === "JSXElement") use(e.left, ["shows", e.right.openingElement.name.name || "", text(e.right)], p.scope);
      if (e.type === "ConditionalExpression" && e.consequent.type === "JSXElement") use(e.test, ["shows", e.consequent.openingElement.name.name || "", text(e.consequent)], p.scope);
    },
  });

  // the keys of the object a function always returns
  function returned(p, owner) {
    let keys = {}, open = false, seen = 0;
    const one = (n) => {
      n = inner(n);
      if (n?.type !== "ObjectExpression") { open = true; return; }
      seen++;
      for (const q of n.properties) { const k = q.type === "SpreadElement" ? null : keyOf(q); if (k !== null) sites.push(["R", owner, k, q.key.start, q.key.end]); if (k === null) open = true; else keys[k] = q.type === "ObjectMethod" ? null : S(q.value, p.scope, 3); }
    };
    if (p.node.body.type !== "BlockStatement") one(p.node.body);
    else p.traverse({ Function(q) { q.skip(); }, ReturnStatement(q) { one(q.node.argument); } });
    return seen ? { keys, open } : null;
  }

  // module links
  const imports = [], exports = {};
  for (const n of ast.program.body) {
    if (n.type === "ImportDeclaration") for (const s of n.specifiers) imports.push({ local: `${file}:${s.local.start}`, source: n.source.value, name: s.type === "ImportSpecifier" ? s.imported.name || s.imported.value : s.type === "ImportDefaultSpecifier" ? "default" : "*" });
    if (n.type === "ExportAllDeclaration") imports.push({ local: null, source: n.source.value, name: "*" });
    if (n.type === "ExportNamedDeclaration") {
      if (n.source) for (const s of n.specifiers) imports.push({ local: null, source: n.source.value, name: s.local?.name, as: s.exported.name });
      else {
        for (const s of n.specifiers) exports[s.exported.name || s.exported.value] = `${file}:${programBinding(s.local.name)}`;
        if (n.declaration) for (const name of Object.keys(t.getBindingIdentifiers(n.declaration, false, true))) exports[name] = `${file}:${programBinding(name)}`;
      }
    }
    if (n.type === "ExportDefaultDeclaration") { const d = n.declaration; const name = d.type === "Identifier" ? d.name : d.id?.name; if (name) exports.default = `${file}:${programBinding(name)}`; }
  }
  function programBinding(name) { let b; traverse(ast, { Program(p) { b = p.scope.getBinding(name); p.stop(); } }); return b?.identifier.start; }
  return { file, vars: [...vars.values()], calls, imports, exports, sites };
}
