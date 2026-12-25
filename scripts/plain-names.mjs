#!/usr/bin/env node
// Gives the values, and the properties that carry them from file to file, one name that says what they are.
//
// Earlier passes split big components into hooks, handlers and views, and numbered whatever had no name of its own:
// `isOpen5` in one file travels as `isOpen3` to the next and arrives as `chatWorkspaceViewFlag2`. This pass follows
// each value through calls, returns, props and destructuring, over all files at once. A value named in one place
// (a component's prop, a hand written entry in scripts/plain-names.json) gets that name everywhere it goes.
//
//   node scripts/plain-names.mjs <modules dir> [--report]
//
// Bindings are renamed with their scope checked. A property is renamed only when every place that mentions it is known.
import fs from "node:fs";
import path from "node:path";
import { run as nameMessages } from "./message-names.mjs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import * as t from "@babel/types";
import { jsxFiles } from "./presets.mjs";
import { renameExports } from "./unbundle.mjs";

const traverse = traverseModule.default || traverseModule;
export const TABLE = path.join(path.dirname(fileURLToPath(import.meta.url)), "plain-names.json");
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const low = (s) => (/^[A-Z]{2}/.test(s) ? s : s[0].toLowerCase() + s.slice(1));

// ---------------------------------------------------------------- which names say nothing
const NUMBER_IS_MEANT = /(sha|utf|base|md|mp|h|v|s|r|ec|gpt|o|size|part|step|claude|gemini|grok|sonnet|opus|llama|kimi|glm|col|row|x|y|z|m|p|square|squareBox|int|uint|float|iso|es|web|oauth|level|heading|http|ipv|b|a|c|d|e|f|w|l|n|t|i|j|k|g|q|u)\d+$/i;
const MACHINE = /^(set)?(callback|flag|state|chatWorkspaceView(Flag|State|Value|Text|Data)|agentEditorState|isMissing|items?|array|object|text|list|data|value|ref|count|amount|number|string|result|record|map|condition|enabled|isOpen|isActive|isVisible|isReady|isLoading|loading|content|element|entry|entries|fn|params|options|temp|tmp|set)\d*$|^\$\d+$|^_\d+(Result)?$|^[a-z]{1,2}[$_]\d+$/i;
const RESULT = /(ResultResult|^(handle|get|set|on)[A-Z]\w*Result)\d*$/;
const VIEW = /^_|View[a-z]?\d*$|^View[A-Z]/;
export const isBad = (n) => /[a-zA-Z]\d+$/.test(n) && numberedWord(n) || MACHINE.test(n) || RESULT.test(n);
function numberedWord(n) {
  if (/^[A-Z0-9_]+$/.test(n)) return false;
  const word = /([A-Z]?[a-z]+|[A-Z]+)\d+$/.exec(n)?.[1];
  return !(word && NUMBER_IS_MEANT.test(`${word}1`) && NUMBER_IS_MEANT.exec(`${word}1`)[0].length === word.length + 1);
}
// Names good enough for one place but too general to carry to another.
const GENERAL = /^(value|onClick|onChange|onClose|onOpen|onSelect|onSubmit|onDelete|onToggle|onRemove|onOpenChange|setIsOpen|setOpen|open|show|children|className|label|title|name|id|key|type|kind|checked|disabled|active|selected|icon|style|src|href|url|event|error|index|message|description|default|current|args|props|user|model|chat|children|body|status|size|variant|position|initial|input|output|acc|a|b|e|i|x|y|n|self|onConfirm|onCancel|onError|onSuccess|onSave|onUpdate|when|as|as_|to|from|test|check|handler|get|run|action|min|max|step|rows|defaultValue|placeholder|visible|expanded|isSelected|isDisabled|isChecked|files|file|options|config|settings|state|t|variables|headers|method|before|after|left|right|first|last|start|end|top|bottom)$/;

// ---------------------------------------------------------------- reading every file
class Flow {
  constructor(root) {
    this.root = root;
    this.files = new Map();
    this.up = [];
    this.info = []; // per root: { fields: Map, params: [], ret, elems: Map }
    this.uses = []; // every mention of a property: { f, at, end, key, on, short, local }
    this.bind = new Map(); // Binding -> variable
    this.bindings = []; // { b, f, name, v }
    this.exports = new Map(); // file -> Map(name -> { b } | { from, name })
    this.seen = new Map();
    this.loose = new Map(); // key -> count of mentions that could not be placed
    for (const f of jsxFiles(root)) {
      const code = fs.readFileSync(path.join(root, f), "utf8");
      const ast = parse(code, { sourceType: "module", plugins: ["jsx"] });
      let program;
      traverse(ast, { Program: (p) => void (program = p) && p.stop() });
      this.files.set(f, { code, ast, program });
    }
    for (const [f, file] of this.files) this.readExports(f, file);
    for (const [f, file] of this.files) this.readFile(f, file);
  }
  fresh() {
    this.up.push(this.up.length);
    this.info.push(null);
    return this.up.length - 1;
  }
  find(v) {
    while (this.up[v] !== v) v = this.up[v] = this.up[this.up[v]];
    return v;
  }
  of(v) {
    v = this.find(v);
    return (this.info[v] ||= { fields: new Map(), params: [], ret: null });
  }
  join(a, b) {
    if (a == null || b == null) return;
    const todo = [[a, b]];
    while (todo.length) {
      let [x, y] = todo.pop();
      x = this.find(x);
      y = this.find(y);
      if (x === y) continue;
      this.up[y] = x;
      const [p, q] = [this.info[x], this.info[y]];
      this.info[y] = null;
      if (!q) continue;
      if (!p) {
        this.info[x] = q;
        continue;
      }
      for (const [k, v] of q.fields) p.fields.has(k) ? todo.push([p.fields.get(k), v]) : p.fields.set(k, v);
      q.params.forEach((v, i) => (p.params[i] != null && v != null ? todo.push([p.params[i], v]) : v != null && (p.params[i] = v)));
      if (q.ret != null) p.ret != null ? todo.push([p.ret, q.ret]) : (p.ret = q.ret);
    }
  }
  field(v, key) {
    if (v == null) return null;
    const { fields } = this.of(v);
    if (!fields.has(key)) fields.set(key, this.fresh());
    return fields.get(key);
  }
  param(v, i) {
    const o = this.of(v);
    if (o.params[i] == null) {
      const made = this.fresh();
      this.of(v).params[i] = made;
    }
    return this.of(v).params[i];
  }
  ret(v) {
    if (this.of(v).ret == null) {
      const made = this.fresh();
      this.of(v).ret = made;
    }
    return this.of(v).ret;
  }
  resolve(from, spec) {
    if (!spec.startsWith(".")) return null;
    const to = path.posix.normalize(path.posix.join(path.posix.dirname(from), spec));
    return this.files.has(to) ? to : null;
  }
  readExports(f, { ast, program }) {
    const map = new Map();
    const stars = [];
    for (const n of ast.program.body) {
      if (t.isExportNamedDeclaration(n)) {
        const from = n.source && this.resolve(f, n.source.value);
        if (n.declaration) for (const k of Object.keys(t.getBindingIdentifiers(n.declaration, false, true))) map.set(k, { b: program.scope.getBinding(k) });
        for (const s of n.specifiers) {
          if (n.source) from && t.isExportSpecifier(s) && map.set(s.exported.name, { from, name: s.local.name });
          else map.set(s.exported.name, { b: program.scope.getBinding(s.local.name) });
        }
      }
      if (t.isExportDefaultDeclaration(n)) {
        const id = t.isIdentifier(n.declaration) ? n.declaration : n.declaration.id;
        if (id) map.set("default", { b: program.scope.getBinding(id.name) });
      }
      if (t.isExportAllDeclaration(n) && !n.exported) stars.push(this.resolve(f, n.source.value));
    }
    map.stars = stars.filter(Boolean);
    this.exports.set(f, map);
  }
  exported(f, name, deep = 0) {
    const map = this.exports.get(f);
    if (!map || deep > 20) return null;
    const e = map.get(name);
    if (e) return e.b ? { b: e.b, f } : e.from ? this.exported(e.from, e.name, deep + 1) : null;
    for (const s of map.stars) {
      const r = this.exported(s, name, deep + 1);
      if (r) return r;
    }
    return null;
  }
  origin(f, b) {
    if (b?.kind !== "module") return b;
    const s = b.path.node;
    const from = this.resolve(f, b.path.parent.source.value);
    if (!from) return b;
    const name = t.isImportSpecifier(s) ? s.imported.name : t.isImportDefaultSpecifier(s) ? "default" : null;
    return (name && this.exported(from, name)?.b) || b;
  }
  variable(f, b) {
    if (!b) return null;
    if (this.bind.has(b)) return this.bind.get(b);
    const o = this.origin(f, b);
    if (o !== b) {
      const v = this.variable(f, o);
      this.bind.set(b, v);
      return v;
    }
    const v = this.fresh();
    this.bind.set(b, v);
    return v;
  }
  readFile(f, { program, code }) {
    const flow = this;
    const seen = new Map();
    const fromLib = (scope, name) => {
      const b = scope.getBinding(name);
      return b?.kind === "module" && !b.path.parent.source.value.startsWith(".") ? (b.path.node.imported?.name || "default") : null;
    };
    const libName = (callee, scope) => (t.isIdentifier(callee) ? fromLib(scope, callee.name) : t.isMemberExpression(callee) && t.isIdentifier(callee.object) && /^React$/.test(callee.object.name) ? callee.property.name : null);
    const keyOf = (n) => (n.computed ? (t.isStringLiteral(n.key || n.property) ? (n.key || n.property).value : null) : t.isIdentifier(n.key || n.property) ? (n.key || n.property).name : t.isStringLiteral(n.key) ? n.key.value : null);
    const use = (on, node, key, extra) => flow.uses.push({ f, at: node.start, end: node.end, key, on, quoted: t.isStringLiteral(node), ...extra });
    // A pattern on the left takes apart what is on the right.
    const pattern = (p, v) => {
      const n = p.node;
      if (!n) return;
      if (t.isIdentifier(n)) return flow.join(flow.variable(f, p.scope.getBinding(n.name)), v);
      if (t.isAssignmentPattern(n)) {
        flow.join(v, value(p.get("right")));
        return pattern(p.get("left"), v);
      }
      if (t.isRestElement(n)) return pattern(p.get("argument"), v);
      if (t.isObjectPattern(n))
        for (const q of p.get("properties")) {
          if (q.isRestElement()) {
            pattern(q.get("argument"), v);
            continue;
          }
          const key = keyOf(q.node);
          if (key == null) {
            value(q.get("key"));
            pattern(q.get("value"), flow.fresh());
            continue;
          }
          const inner = t.isAssignmentPattern(q.node.value) ? q.node.value.left : q.node.value;
          use(v, q.node.key, key, { short: q.node.shorthand, local: t.isIdentifier(inner) ? q.scope.getBinding(inner.name) : null, prop: q.node, inner });
          pattern(q.get("value"), flow.field(v, key));
        }
      if (t.isArrayPattern(n)) p.get("elements").forEach((q, i) => q.node && pattern(q, flow.field(v, `#${i}`)));
      if (t.isMemberExpression(n)) flow.join(value(p), v);
    };
    const value = (p) => {
      const n = p.node;
      if (!n) return null;
      if (seen.has(n)) return seen.get(n);
      const keep = (v) => (seen.set(n, v), v);
      if (t.isIdentifier(n)) return keep(flow.variable(f, p.scope.getBinding(n.name)));
      if (t.isParenthesizedExpression(n) || t.isAwaitExpression(n)) return keep(value(p.get(t.isAwaitExpression(n) ? "argument" : "expression")));
      if (t.isObjectExpression(n)) {
        const v = keep(flow.fresh());
        for (const q of p.get("properties")) {
          if (q.isSpreadElement()) {
            flow.join(v, value(q.get("argument")));
            continue;
          }
          const key = keyOf(q.node);
          if (key == null) {
            value(q.get("key"));
            q.isObjectProperty() && value(q.get("value"));
            continue;
          }
          const inner = q.node.value;
          use(v, q.node.key, key, { short: q.node.shorthand, local: t.isIdentifier(inner) ? q.scope.getBinding(inner.name) : null, prop: q.node, inner, given: true });
          if (q.isObjectProperty()) flow.join(flow.field(v, key), value(q.get("value")));
          else functionOf(q, flow.field(v, key));
        }
        return v;
      }
      if (t.isMemberExpression(n) || t.isOptionalMemberExpression(n)) {
        const on = value(p.get("object"));
        const key = keyOf(n);
        if (key == null || t.isPrivateName(n.property)) {
          value(p.get("property"));
          return keep(on != null && n.computed ? flow.field(on, t.isNumericLiteral(n.property) ? `#${n.property.value}` : "#each") : null);
        }
        if (on == null) flow.loose.set(key, (flow.loose.get(key) || 0) + 1);
        else use(on, n.property, key, {});
        return keep(on == null ? null : flow.field(on, key));
      }
      if (t.isFunction(n)) return functionOf(p, keep(flow.fresh()));
      if (t.isCallExpression(n) || t.isOptionalCallExpression(n) || t.isNewExpression(n)) {
        const args = p.get("arguments");
        const lib = libName(n.callee, p.scope);
        if (lib && /^(memo|forwardRef|useCallback|observer|useEffectEvent|useDebouncedCallback)$/.test(lib)) {
          const v = keep(value(args[0]));
          args.slice(1).forEach((a) => value(a));
          return v;
        }
        if (lib === "useMemo") {
          const fn = value(args[0]);
          value(args[1]);
          return keep(fn == null ? null : flow.ret(fn));
        }
        if (lib === "useRef" || lib === "createRef") {
          const v = keep(flow.fresh());
          args[0] && flow.join(flow.field(v, "current"), value(args[0]));
          return v;
        }
        if (lib === "useState") {
          const v = keep(flow.fresh());
          if (args[0]) {
            const first = value(args[0]);
            first != null && flow.join(flow.field(v, "#0"), args[0].isFunction() ? flow.ret(first) : first);
          }
          return v;
        }
        const c = value(p.get("callee"));
        const at = args.map((a) => (a.isSpreadElement() ? (value(a.get("argument")), null) : value(a)));
        if (lib || c == null || (t.isMemberExpression(n.callee) && !flow.known?.(c))) {
          // A library or built-in: nothing is known about what it does with its arguments.
          return keep(flow.fresh());
        }
        at.forEach((v, i) => v != null && flow.join(flow.param(c, i), v));
        return keep(flow.ret(c));
      }
      if (t.isConditionalExpression(n)) {
        value(p.get("test"));
        const [a, b] = [value(p.get("consequent")), value(p.get("alternate"))];
        flow.join(a, b);
        return keep(a ?? b);
      }
      if (t.isLogicalExpression(n)) {
        const [a, b] = [value(p.get("left")), value(p.get("right"))];
        if (n.operator === "&&") return keep(b);
        flow.join(a, b);
        return keep(a ?? b);
      }
      if (t.isAssignmentExpression(n)) {
        const v = value(p.get("right"));
        if (n.operator === "=" ) pattern(p.get("left"), v ?? flow.fresh());
        else value(p.get("left"));
        return keep(v);
      }
      if (t.isSequenceExpression(n)) return keep(p.get("expressions").map(value).at(-1));
      if (t.isArrayExpression(n)) {
        const v = keep(flow.fresh());
        p.get("elements").forEach((q, i) => q.node && (q.isSpreadElement() ? value(q.get("argument")) : flow.join(flow.field(v, `#${i}`), value(q))));
        return v;
      }
      if (t.isJSXElement(n) || t.isJSXFragment(n)) {
        keep(null);
        if (t.isJSXElement(n)) {
          const open = p.get("openingElement");
          const tag = open.node.name;
          let c = null;
          if (t.isJSXIdentifier(tag) && /^[A-Z_$]/.test(tag.name)) c = flow.variable(f, p.scope.getBinding(tag.name));
          if (t.isJSXMemberExpression(tag) && t.isJSXIdentifier(tag.object)) {
            const on = flow.variable(f, p.scope.getBinding(tag.object.name));
            on != null && use(on, tag.property, tag.property.name, {});
            c = on == null ? null : flow.field(on, tag.property.name);
          }
          const props = c == null ? null : flow.param(c, 0);
          for (const a of open.get("attributes")) {
            if (a.isJSXSpreadAttribute()) {
              flow.join(props, value(a.get("argument")));
              continue;
            }
            const q = a.get("value");
            const inner = q.isJSXExpressionContainer() ? q.get("expression") : q;
            const v = inner.node ? value(inner) : null;
            const key = a.node.name.name;
            if (typeof key !== "string") continue;
            if (props == null) {
              flow.loose.set(key, (flow.loose.get(key) || 0) + 1);
              continue;
            }
            use(props, a.node.name, key, { local: t.isIdentifier(inner.node) ? p.scope.getBinding(inner.node.name) : null, tag: tag.name, given: true, inner: inner.node });
            flow.join(flow.field(props, key), v);
          }
        }
        for (const q of p.get("children")) q.isJSXExpressionContainer() ? value(q.get("expression")) : q.isJSXSpreadChild() || value(q);
        return null;
      }
      // Anything else: look inside, promise nothing.
      keep(null);
      walk(p);
      return null;
    };
    const functionOf = (p, v) => {
      seen.set(p.node, v);
      p.get("params").forEach((q, i) => pattern(q, flow.param(v, i)));
      const body = p.get("body");
      if (body.isExpression()) {
        const r = value(body);
        r != null && flow.join(flow.ret(v), r);
      } else {
        stack.push(v);
        walk(body);
        stack.pop();
      }
      return v;
    };
    const stack = [];
    const walk = (p) => {
      for (const key of t.VISITOR_KEYS[p.node.type] || []) {
        const c = p.get(key);
        for (const q of [c].flat()) q.node && visit(q);
      }
    };
    const visit = (p) => {
      if (p.isVariableDeclarator()) {
        const v = p.node.init ? value(p.get("init")) : null;
        return pattern(p.get("id"), v ?? flow.fresh());
      }
      if (p.isReturnStatement()) {
        const v = p.node.argument ? value(p.get("argument")) : null;
        return void (v != null && stack.length && flow.join(flow.ret(stack.at(-1)), v));
      }
      if (p.isFunctionDeclaration()) {
        const v = p.node.id ? flow.variable(f, p.scope.parent.getBinding(p.node.id.name)) : flow.fresh();
        return void functionOf(p, v ?? flow.fresh());
      }
      if (p.isCatchClause()) {
        p.node.param && pattern(p.get("param"), flow.fresh());
        return walk(p.get("body"));
      }
      if (p.isClassMethod() || p.isClassPrivateMethod()) return void functionOf(p, flow.fresh());
      if (p.isImportDeclaration()) return;
      if (p.isExpression()) return void value(p);
      walk(p);
    };
    walk(program);
    // Every binding in the file.
    const scopes = new Set();
    program.traverse({ Scopable: (p) => void scopes.add(p.scope) });
    scopes.add(program.scope);
    const own = new Set();
    for (const s of scopes) for (const b of Object.values(s.bindings)) if (!own.has(b)) own.add(b), flow.bindings.push({ b, f, name: b.identifier.name });
    void code;
  }
}
export { Flow, cap, low, GENERAL, MACHINE, RESULT, VIEW, numberedWord };

// ---------------------------------------------------------------- one name for each value
const isBadKey = (n) => numberedWord(n) && /[a-zA-Z]\d+$/.test(n) || RESULT.test(n) || /^(set)?(callback|flag|chatWorkspaceView(Flag|State|Value|Text|Data)|agentEditorState|isMissing)$/i.test(n);
const TOO_PLAIN = new RegExp(`${GENERAL.source}|${MACHINE.source}`, "i");
const unquote = (n) => n.replace(/^set(?=[A-Z])/, "");

export function plan(flow, hand = {}) {
  // Things that need a name: a binding, or a property of one kind of object.
  const nodes = [];
  const byBinding = new Map();
  const byField = new Map();
  for (const { b, f, name } of flow.bindings) {
    if (b.kind === "module") continue;
    const n = { b, f, name, uses: [], bad: isBad(name) || !!hand[`${f}:${name}`] || (/^(get|handle|build|create|compute)[A-Z]/.test(name) && holdsValue(b)), links: new Set(), hints: new Map() };
    byBinding.set(b, n);
    nodes.push(n);
  }
  for (const u of flow.uses) {
    const id = `${flow.find(u.on)}|${u.key}`;
    if (!byField.has(id)) {
      const n = { key: u.key, name: u.key, uses: [], bad: isBadKey(u.key), links: new Set(), hints: new Map() };
      byField.set(id, n);
      nodes.push(n);
    }
    byField.get(id).uses.push(u);
    u.node = byField.get(id);
  }
  // A property that nothing here builds comes from outside (stored data, a library): its name is not ours to change.
  for (const n of byField.values()) if (n.bad && (!n.uses.some((u) => u.given) || n.uses.some((u) => u.quoted))) n.outside = true;
  const at = new Map();
  for (const u of flow.uses) at.set(`${u.f}:${u.at}`, u);
  const hint = (n, given, weight) => {
    // An API's `prompt_tokens` is `promptTokens` once it is a value of ours; a letter or a slot number is no name.
    const name = /^[a-z]+(_[a-z]+)+$/.test(given) && n.b ? given.replace(/_([a-z])/g, (_, c) => c.toUpperCase()) : given;
    if (!/^[a-zA-Z][a-zA-Z0-9]*$/.test(name) || /^(set|is|setIs|has|get)?[A-Za-z]$/.test(name)) return;
    n.hints.set(name, (n.hints.get(name) || 0) + weight);
  };
  for (const u of flow.uses) {
    // `<Panel onPick={actions.value3} />`: two properties hold the same value.
    if (t.isMemberExpression(u.inner) && !u.inner.computed) {
      const from = at.get(`${u.f}:${u.inner.property.start}`)?.node;
      if (from && from !== u.node) {
        from.links.add(u.node);
        u.node.links.add(from);
        if (from.bad && !u.node.bad && !TOO_PLAIN.test(u.key)) hint(from, u.key, 2);
        if (u.node.bad && !from.bad && !TOO_PLAIN.test(from.key)) hint(u.node, from.key, 3);
      }
    }
    if (!u.local) continue;
    const b = byBinding.get(flow.origin(u.f, u.local));
    if (!b || b === u.node) continue;
    b.links.add(u.node);
    u.node.links.add(b);
    if (b.bad && u.tag && !/^(App|Base|Themed|Ui)?(Dialog|Modal|Transition|Popover|Menu|Panel|Tooltip|Disclosure)(Root|View|Panel)?$/.test(u.tag) && /^(isOpen|open|show|isVisible|visible|isShowing)$/.test(u.key)) hint(b, `is${u.tag.replace(/^_|\d+$/g, "").replace(/View$/, "")}Open`, 2);
    if (b.bad && !u.node.bad && !TOO_PLAIN.test(u.key)) hint(b, u.key, u.given ? 2 : 3);
    if (u.node.bad && !b.bad && !TOO_PLAIN.test(b.name)) hint(u.node, b.name, 3);
  }
  // `const [x, setX] = useState()`: the two share a name.
  const pairs = [];
  for (const [f, { program }] of flow.files)
    program.traverse({
      VariableDeclarator(p) {
        if (!t.isArrayPattern(p.node.id) || p.node.id.elements.length !== 2) return;
        const [a, b] = p.node.id.elements.map((e) => t.isIdentifier(e) && byBinding.get(p.scope.getBinding(e.name)));
        if (a && b && /^set[A-Z]/.test(b.name)) pairs.push([a, b]);
        void f;
      },
    });
  // Groups: things that hold the same value and have no name of their own.
  const groups = [];
  for (const n of nodes) {
    if (!n.bad || n.group) continue;
    const g = { nodes: [], hints: new Map() };
    const todo = [n];
    n.group = g;
    while (todo.length) {
      const x = todo.pop();
      g.nodes.push(x);
      for (const [k, w] of x.hints) g.hints.set(k, (g.hints.get(k) || 0) + w);
      for (const y of x.links) if (y.bad && !y.group) (y.group = g), todo.push(y);
    }
    groups.push(g);
  }
  for (const [a, b] of pairs) {
    if (a.group) (a.group.setter = b.group || b), (a.group.setterName = b.name);
    if (b.group) (b.group.getter = a.group || a);
  }
  for (const g of groups) {
    for (const n of g.nodes) {
      const id = n.b ? `${n.f}:${n.name}` : null;
      if (id && hand[id]) (g.name = hand[id]), (g.byHand = true);
      if (n.b && hand[`${id}@${n.b.identifier.loc.start.line}`]) (g.name = hand[`${id}@${n.b.identifier.loc.start.line}`]), (g.byHand = true);
      if (!n.b) for (const u of n.uses) if (hand[`${u.f}:.${n.key}`]) (g.name = hand[`${u.f}:.${n.key}`]), (g.byHand = true);
    }
    if (!g.name && g.hints.size) {
      const best = [...g.hints].sort((x, y) => y[1] - x[1] || x[0].length - y[0].length)[0];
      g.name = best[0];
    }
  }
  for (let i = 0; i < 2; i++)
    for (const g of groups) {
      if (g.byHand) continue;
      const other = g.getter;
      if (other && (other.byHand || !other.nodes || !g.name)) {
        const name = other.nodes ? other.name : other.bad ? null : other.name;
        if (name && (other.byHand || !TOO_PLAIN.test(name))) (g.name = `set${cap(name)}`), (g.byHand = other.byHand);
      }
      const s = g.setter;
      if (!g.name && s) {
        const name = s.nodes ? s.name : s.name;
        if (name && /^set[A-Z]/.test(name) && !isBad(name)) g.name = low(unquote(name));
      }
    }
  return { groups, nodes, byBinding, byField, at };
}

// ---------------------------------------------------------------- names read off the code itself
const VALUE_METHODS = /^(map|filter|reduce|sort|toSorted|slice|concat|flatMap|join|trim|split|find|some|every|includes|toLowerCase|toUpperCase|replace|replaceAll)$/;
/** The expression a variable starts with, and how the variable takes it apart. */
const startOf = (b) => (b.path.isVariableDeclarator() && t.isIdentifier(b.path.node.id) ? b.path.node.init : null);
const calls = (n, name) => t.isCallExpression(n) && (t.isIdentifier(n.callee, { name }) || (t.isMemberExpression(n.callee) && t.isIdentifier(n.callee.property, { name })));
const inside = (n) => {
  const fn = n.arguments[0];
  if (!t.isFunction(fn)) return null;
  if (!t.isBlockStatement(fn.body)) return fn.body;
  return fn.body.body.findLast((s) => t.isReturnStatement(s))?.argument;
};
function holdsValue(b) {
  let n = startOf(b);
  if (calls(n, "useMemo")) n = inside(n);
  if (!n || t.isFunction(n)) return false;
  // Something with `.length` or `.id` read from it, and that nobody calls, is a thing and not a deed.
  const plainRead = (r) => r.parentPath.isMemberExpression() && r.key === "object" && !r.parent.computed && !/^(call|apply|bind|current|displayName|toString)$/.test(r.parent.property.name);
  if (b.referencePaths.some(plainRead) && !b.referencePaths.some((r) => r.key === "callee")) return true;
  if (t.isConditionalExpression(n)) n = n.consequent;
  if (t.isAwaitExpression(n)) n = n.argument;
  if (t.isCallExpression(n) && t.isMemberExpression(n.callee)) return VALUE_METHODS.test(n.callee.property.name || "") && !(n.callee.property.name === "reduce" && false);
  return t.isLiteral(n) || t.isBinaryExpression(n) || t.isArrayExpression(n) || t.isObjectExpression(n) || t.isNewExpression(n) || t.isUnaryExpression(n);
}
export function singular(name) {
  const m = /^(.*?)([A-Z]?[a-z]+)$/.exec(name);
  if (!m) return null;
  const [, head, last] = m;
  if (/(ss|us|is|ious|data|media)$/.test(last) || !/s$/.test(last) || last.length < 4) return null;
  if (/ies$/.test(last) && !/(movies|cookies)$/i.test(last)) return `${head}${last.slice(0, -3)}y`;
  if (/(ches|shes|xes|sses)$/.test(last)) return head + last.slice(0, -2);
  return head + last.slice(0, -1);
}
const VERBS = /^(get|find|create|build|parse|load|fetch|resolve|compute|calculate|classify|extract|collect|read|generate|make|prepare|normalize|use|handle|convert|format|select|pick|to)(?=[A-Z])/;
const WORDY = /^[a-z][a-zA-Z]{2,28}$/;

function deriver(flow, nodes, at) {
  const { byBinding } = nodes;
  const refs = new Map();
  for (const { b } of flow.bindings) for (const r of b.referencePaths) refs.set(r.node, b);
  const nameOf = (f, n) => {
    n = t.isParenthesizedExpression(n) ? n.expression : n;
    if (t.isTSNonNullExpression(n)) n = n.expression;
    if (t.isIdentifier(n)) {
      const b = refs.get(n);
      const x = b && byBinding.get(flow.origin(f, b));
      const name = x?.group?.name || x?.newName || n.name;
      return x?.bad && !x.group?.name && !x.newName ? null : name;
    }
    if (t.isMemberExpression(n) && !n.computed) {
      const x = at.get(`${f}:${n.property.start}`)?.node;
      if (n.property.name === "current") return nameOf(f, n.object)?.replace(/Ref$/, "") || null;
      return x?.group?.name || (x?.bad ? null : n.property.name);
    }
    if (t.isOptionalMemberExpression(n) && !n.computed) return isBad(n.property.name) ? null : n.property.name;
    if (t.isLogicalExpression(n)) return nameOf(f, n.left);
    return null;
  };
  const short = (s) => s && s.replace(/^(has|is|show|should|can)(?=[A-Z])/, "").replace(/^./, (c) => c.toLowerCase());
  const word = (n) => {
    if (t.isStringLiteral(n) && /^[a-z][a-z]+([-_ ][a-z]+)*$/i.test(n.value) && n.value.length < 24) return n.value.split(/[-_ ]/).map((w, i) => (i ? cap(w) : w)).join("");
    if (t.isMemberExpression(n) && !n.computed && /^[A-Z][A-Z0-9_]+$/.test(n.property.name)) return n.property.name.toLowerCase().split("_").map((w, i) => (i ? cap(w) : w)).join("");
    return null;
  };
  const is = (w) => (/^(is|has|can|should|are|show|allow|use|enable|did|was|needs)[A-Z]/.test(w) ? w : `is${cap(w)}`);
  function from(f, n, old) {
    if (!n) return null;
    if (t.isAwaitExpression(n)) return from(f, n.argument, old);
    if (calls(n, "useMemo")) return from(f, inside(n), old);
    if (calls(n, "useRouter")) return "router";
    if (calls(n, "setTimeout")) return "timeoutID";
    if (calls(n, "setInterval")) return "intervalID";
    if (calls(n, "requestAnimationFrame")) return "frameID";
    if (calls(n, "createContext")) return null;
    if (t.isMemberExpression(n) || t.isOptionalMemberExpression(n)) {
      if (!n.computed && n.property.name === "length") {
        const list = nameOf(f, n.object);
        return list && !/^(value|text|string)$/.test(list) ? (singular(list) ? `${singular(list)}Count` : `${list}Length`) : null;
      }
      const x = nameOf(f, n);
      return x && !TOO_PLAIN.test(x) ? x : null;
    }
    if (t.isLogicalExpression(n, { operator: "||" }) || t.isLogicalExpression(n, { operator: "??" })) return t.isLiteral(n.right) || t.isArrayExpression(n.right) || t.isObjectExpression(n.right) ? from(f, n.left, old) : null;
    if (t.isUnaryExpression(n, { operator: "!" })) {
      const twice = t.isUnaryExpression(n.argument, { operator: "!" });
      const x = twice ? n.argument.argument : n.argument;
      if (t.isLogicalExpression(x)) return null;
      if (calls(x, "isChatFeatureEnabled") && t.isStringLiteral(x.arguments[0])) return `is${cap(x.arguments[0].value.replace(/^show/, ""))}Hidden`;
      const name = nameOf(f, x);
      if (!name || TOO_PLAIN.test(name)) return null;
      if (twice) return /^(is|has|can|should|are|show|allow|use|enable)[A-Z]/.test(name) ? name : `has${cap(name)}`;
      return /^(is|are)[A-Z]/.test(name) ? name.replace(/^(is|are)/, "$1Not") : /^has[A-Z]/.test(name) ? name.replace(/^has/, "hasNo") : /^(can|should|show|allow|use|enable)/.test(name) ? null : `has${"No"}${cap(name)}`;
    }
    if (t.isBinaryExpression(n) && /^===?$/.test(n.operator)) {
      const w = word(n.right);
      if (w) {
        const left = nameOf(f, n.left);
        if (/^(typeof|undefined|function|object|string|number|boolean)$/.test(w)) return null;
        if (left && /^(on|off|none|all|default|auto|yes|no|other|error|success|start|end|left|right)$/.test(w) && !TOO_PLAIN.test(left)) return `is${cap(left)}${cap(w)}`;
        return is(w);
      }
      if (t.isMemberExpression(n.left) && n.left.property.name === "length" && t.isNumericLiteral(n.right, { value: 0 })) {
        const list = nameOf(f, n.left.object);
        return list && !TOO_PLAIN.test(list) ? `hasNo${cap(list)}` : null;
      }
      const [a, b] = [nameOf(f, n.left), nameOf(f, n.right)];
      if (b && /^(current|selected|active)[A-Z]/.test(b)) return `is${/^[a-z]+/.exec(b)[0].replace(/^./, (c) => c.toUpperCase())}`;
      void a;
      return null;
    }
    if (t.isBinaryExpression(n, { operator: ">" }) && t.isNumericLiteral(n.right, { value: 0 }) && (t.isMemberExpression(n.left) || t.isOptionalMemberExpression(n.left)) && n.left.property.name === "length") {
      const list = nameOf(f, n.left.object);
      return list && !TOO_PLAIN.test(list) ? `has${cap(short(list))}` : null;
    }
    if (t.isNewExpression(n) && t.isIdentifier(n.callee)) {
      const kind = n.callee.name;
      if (/^(Set|Map|WeakMap)$/.test(kind)) {
        let a = n.arguments[0];
        if (t.isCallExpression(a) && t.isMemberExpression(a.callee) && a.callee.property.name === "map") {
          const list = nameOf(f, a.callee.object);
          const got = t.isFunction(a.arguments[0]) && t.isMemberExpression(a.arguments[0].body) ? a.arguments[0].body.property.name : null;
          const one = list && singular(list);
          if (one && got && /^id$/i.test(got)) return `${one}IDs`;
          if (one && kind === "Map") return `${one}ByID`;
          return null;
        }
        a = a && nameOf(f, a);
        return a && !TOO_PLAIN.test(a) ? `${a}Set` : null;
      }
      if (/^(URL|URLSearchParams|AbortController|FileReader|FormData|Blob|Headers|TextDecoder|TextEncoder|Date|Image|Audio|MutationObserver|ResizeObserver|IntersectionObserver|JSZip|Worker|WebSocket|MessageChannel)$/.test(kind))
        return { URL: "url", URLSearchParams: "searchParams", Date: "date", JSZip: "zip" }[kind] || low(kind);
      return kind.length > 4 && !isBad(kind) ? low(kind) : null;
    }
    if (t.isCallExpression(n) || t.isOptionalCallExpression(n)) {
      const c = n.callee;
      if (calls(n, "isChatFeatureEnabled") && t.isStringLiteral(n.arguments[0])) return `is${cap(n.arguments[0].value.replace(/^show/, ""))}Enabled`;
      if (t.isMemberExpression(c) || t.isOptionalMemberExpression(c)) {
        const m = c.property.name;
        const list = nameOf(f, c.object);
        const good = list && !TOO_PLAIN.test(list);
        if (t.isIdentifier(c.object, { name: "Object" }) && /^(keys|values|entries)$/.test(m)) {
          const x = nameOf(f, n.arguments[0]);
          return x && !TOO_PLAIN.test(x) ? `${singular(x) || x}${{ keys: "Keys", values: "Values", entries: "Entries" }[m]}` : null;
        }
        if (t.isIdentifier(c.object, { name: "JSON" })) return m === "stringify" ? "json" : "parsed";
        if (t.isIdentifier(c.object, { name: "Math" })) return null;
        if (m === "createElement" && t.isStringLiteral(n.arguments[0]) && n.arguments[0].value.length > 1) return `${n.arguments[0].value}Element`;
        if (m === "getContext") return "context";
        if (m === "getBoundingClientRect") return "rect";
        if (m === "json" && !n.arguments.length) return "json";
        if (good) {
          if (m === "filter" && singular(list)) return calls(n, "filter") && t.isIdentifier(n.arguments[0], { name: "Boolean" }) ? null : `filtered${cap(list)}`;
          if ((m === "sort" || m === "toSorted") && singular(list)) return `sorted${cap(list)}`;
          if (m === "find" && singular(list)) return `matching${cap(singular(list))}`;
          if (m === "trim") return `trimmed${cap(list)}`;
          if (m === "map" && singular(list) && t.isFunction(n.arguments[0])) {
            const body = n.arguments[0].body;
            if (t.isMemberExpression(body) && !body.computed && /^(id|url|name|title|key|label)$/i.test(body.property.name)) {
              const w = body.property.name;
              return `${singular(list)}${/^id$/i.test(w) ? "ID" : /^url$/i.test(w) ? "URL" : cap(w)}s`;
            }
          }
        }
        if (VALUE_METHODS.test(m)) return null;
        const got = m.replace(VERBS, "");
        if (got !== m && got.length > 2 && !/Result/.test(got)) return low(got);
        return null;
      }
      if (t.isIdentifier(c)) {
        const got = c.name.replace(/\d+$/, "").replace(VERBS, "");
        if (/^(is|has|can|should)[A-Z]/.test(got) && RESULT.test(old)) return got === c.name ? null : got;
        if (got !== c.name.replace(/\d+$/, "") && got.length > 2 && !isBad(got)) return low(got.replace(/^By[A-Z]\w*/, ""));
      }
      return null;
    }
    if (t.isArrayExpression(n) && n.elements.length === 1 && t.isSpreadElement(n.elements[0])) {
      const x = nameOf(f, n.elements[0].argument);
      return x && !TOO_PLAIN.test(x) ? `${x}Copy` : null;
    }
    return null;
  }
  return { from, nameOf };
}

// ---------------------------------------------------------------- choosing and writing
const RESERVED = /^(break|case|catch|class|const|continue|debugger|default|delete|do|else|export|extends|finally|for|function|if|import|in|instanceof|new|return|super|switch|this|throw|try|typeof|var|void|while|with|yield|let|static|enum|await|implements|package|protected|interface|private|public|null|true|false|undefined|arguments|eval|name|top|self|window|document|location|history|navigator|status|open|close|event|parent|origin|length|find|stop|print|focus|blur|scroll|alert|confirm|prompt|fetch)$/;
/** `(allModel) =>` over `allModels`: the word that tells about the list says nothing about one of them. */
const ABOUT_LIST = /^(getAll|get|all|filtered|sorted|unique|matching|remaining|visible)(?=[A-Z])/;
const HOOK = /^use[A-Z]/;
const LOOP = /^(map|filter|find|findIndex|findLast|some|every|forEach|flatMap)$/;
const DULL = /^(item|entry|element|el|e|t|obj|object|value|record|data)\d*$/;

export function choose(flow, hand = {}) {
  const made = plan(flow, hand);
  const { groups, nodes, at } = made;
  const { from, nameOf } = deriver(flow, made, at);
  // Names read off the code, for groups that nobody named.
  for (let i = 0; i < 3; i++) {
    for (const g of groups) {
      if (g.name) continue;
      for (const n of g.nodes) {
        const init = n.b && startOf(n.b);
        const name = init && from(n.f, init, n.name);
        if (name && WORDY.test(name) && !isBad(name) && !RESERVED.test(name)) {
          g.name = name;
          g.read = true;
          break;
        }
      }
    }
    for (const g of groups) {
      if (g.name || !g.getter) continue;
      const other = g.getter.nodes ? g.getter.name : g.getter.bad ? null : g.getter.name;
      if (other && !isBad(other)) g.name = `set${cap(other)}`;
    }
  }
  // State nobody named: what is put in it says what it is.
  for (const g of groups) {
    if (g.name || !g.getter || !g.getter.nodes || g.getter.name) continue;
    const given = [];
    for (const n of g.nodes) if (n.b) for (const r of n.b.referencePaths) if (r.key === "callee" && r.parent.arguments.length === 1) given.push([n.f, r.parent.arguments[0], r]);
    const told = given.filter(([, x]) => !t.isLiteral(x) && !t.isIdentifier(x, { name: "undefined" }));
    if (!told.length) continue;
    const failed = ([f, x, r]) => {
      const code = flow.files.get(f).code.slice(x.start, x.end);
      return (/i18n\._\(|\.message\b|String\(/.test(code) && !!r.findParent((q) => q.isCatchClause())) || /^(error|err|e)\.message\b|\.userMessage \|\|/i.test(code);
    };
    const typed = ([, x]) => t.isMemberExpression(x) && x.property.name === "value" && /^(currentT|t)arget$/.test(x.object.property?.name || "");
    const names = new Set(told.map(([f, x]) => from(f, x, "") || (t.isIdentifier(x) && nameOf(f, x)) || ""));
    const only = names.size === 1 ? [...names][0] : "";
    const name = told.some(failed) || /[a-z]Message$/.test(only) ? "errorMessage" : only && WORDY.test(only) && !TOO_PLAIN.test(only) && !isBad(only) && !/^(parsed|json|date|url)$/.test(only) ? only : told.some(typed) ? "inputText" : "";
    if (!name) continue;
    g.getter.name = name;
    g.name = `set${cap(name)}`;
    g.read = g.getter.read = true;
  }
  // A second hook of the same name: the stored value behind it.
  for (const g of groups)
    for (const n of g.nodes) {
      const init = n.b && HOOK.test(n.name) && startOf(n.b);
      if (init && calls(init, "createPersistedState") && t.isStringLiteral(init.arguments[0]) && !g.byHand) g.name = `useStored${cap(init.arguments[0].value.replace(/^use(?=[A-Z])/, ""))}`;
    }
  // Still nothing: `getChats` holding a list is `chats`, `buttonRef2` is `buttonRef` wherever that is free.
  for (const g of groups) {
    if (g.name) continue;
    const tally = new Map();
    for (const n of g.nodes) {
      let name = isBad(n.name) ? n.name.replace(/([a-zA-Z])\d+$/, "$1") : n.name;
      if (n.b && holdsValue(n.b)) name = name.replace(/^(get|handle|build|create|compute)(?=[A-Z][a-z]{2})/, "").replace(/^[A-Z](?![A-Z])/, (c) => c.toLowerCase()).replace(/^forEach$|^map$|^filter$|^sorted$|^total$|^built$/, () => n.name);
      if (name !== n.name) tally.set(name, (tally.get(name) || 0) + (n.b ? 2 : 1));
    }
    const best = [...tally].sort((x, y) => (MACHINE.test(x[0]) ? 1 : 0) - (MACHINE.test(y[0]) ? 1 : 0) || y[1] - x[1])[0];
    if (best && !RESERVED.test(best[0])) (g.name = best[0]), (g.plain = true);
  }

  // Which names are in use, scope by scope, kept up to date while renaming.
  const own = new Map();
  const inScope = (s) => {
    if (!own.has(s)) own.set(s, new Map(Object.entries(s.bindings)));
    return own.get(s);
  };
  const places = (b) => [...b.referencePaths, ...b.constantViolations];
  const free = (b, name) => {
    for (let s = b.scope; s; s = s.parent) {
      const there = inScope(s).get(name);
      if (there && there !== b) return false;
      if (!s.parent && name in s.globals) return false;
    }
    for (const r of places(b)) for (let s = r.scope; s && s !== b.scope; s = s.parent) if (inScope(s).has(name)) return false;
    return true;
  };
  const exported = new Set();
  for (const map of flow.exports.values()) for (const e of map.values()) if (e.b) exported.add(e.b);
  const isTag = (b) => b.referencePaths.some((r) => r.isJSXIdentifier());
  const report = { locals: 0, keys: 0, items: 0, kept: 0 };
  const shapes = new Map(); // shape -> names in use
  for (const [id, n] of made.byField) {
    const shape = id.slice(0, id.indexOf("|"));
    if (!shapes.has(shape)) shapes.set(shape, new Map());
    shapes.get(shape).set(n.key, n);
    n.shape = shapes.get(shape);
  }
  const rename = (n, name) => {
    if (n.newName || n.name === name) return n.name === name;
    if (n.b && HOOK.test(n.name) && !HOOK.test(name) && n.b.referencePaths.some((r) => r.key === "callee")) return false;
    const upper = /^[A-Z]/.test(n.name) !== /^[A-Z]/.test(name);
    if (upper && (!n.b || isTag(n.b) || /^[A-Z]/.test(name))) return false;
    if (n.b) {
      if (exported.has(n.b) || RESERVED.test(name) || !free(n.b, name)) return false;
      const names = inScope(n.b.scope);
      names.delete(n.name);
      names.set(name, n.b);
    } else {
      if (n.outside || flow.loose.has(n.key) || flow.loose.has(name) && isBad(name)) return false;
      if (!n.uses.some((u) => !u.given)) return false;
      if (n.shape.has(name)) return false;
      n.shape.delete(n.key);
      n.shape.set(name, n);
    }
    n.newName = name;
    return true;
  };
  const ordered = groups.filter((g) => g.name).sort((a, b) => (b.byHand ? 1 : 0) - (a.byHand ? 1 : 0) || (a.plain ? 1 : 0) - (b.plain ? 1 : 0));
  for (let i = 0; i < 4; i++) for (const g of ordered) for (const n of g.nodes) rename(n, g.name);
  // A dull name that a better one can replace: `chats.map((item) => …)` is about a chat.
  const { byBinding } = made;
  for (const [f, { program }] of flow.files)
    program.traverse({
      CallExpression(p) {
        const c = p.node.callee;
        if (!t.isMemberExpression(c) || !LOOP.test(c.property.name || "") || !t.isFunction(p.node.arguments[0])) return;
        const param = p.node.arguments[0].params[0];
        if (!t.isIdentifier(param)) return;
        const one = param.name.replace(ABOUT_LIST, "").replace(/^[A-Z](?![A-Z])/, (x) => x.toLowerCase());
        if (one !== param.name && one.length > 2) {
          const n = byBinding.get(p.get("arguments.0").scope.bindings[param.name]);
          if (n && !n.newName && !RESERVED.test(one) && rename(n, one)) report.items++;
          return;
        }
        if (!DULL.test(param.name)) return;
        let list = c.object;
        while (t.isCallExpression(list) && t.isMemberExpression(list.callee) && /^(filter|slice|sort|toSorted|toReversed|reverse|concat)$/.test(list.callee.property.name || "")) list = list.callee.object;
        let name = nameOf(f, list);
        name = name && singular(name.replace(/^(filtered|sorted|visible|all|unique|matching|remaining)(?=[A-Z])/, "").replace(/^[A-Z](?![A-Z])/, (x) => x.toLowerCase()));
        if (!name || !WORDY.test(name) || TOO_PLAIN.test(name) || isBad(name)) return;
        const b = p.get("arguments.0").scope.bindings[param.name];
        const n = b && byBinding.get(b);
        if (n && !n.newName && rename(n, name)) report.items++;
      },
    });
  // `setChats((items) => …)` is given the previous chats, `import(…).then((result) => …)` a module.
  for (const [f, { program }] of flow.files)
    program.traverse({
      CallExpression(p) {
        const { callee: c, arguments: args } = p.node;
        if (!t.isFunction(args[0]) || !t.isIdentifier(args[0].params[0])) return;
        const b = p.get("arguments.0").scope.bindings[args[0].params[0].name];
        const n = b && byBinding.get(b);
        if (!n || n.newName || !(n.bad || DULL.test(n.name) || TOO_PLAIN.test(n.name))) return;
        let name = null;
        if (t.isMemberExpression(c) && c.property.name === "then" && t.isImport(c.object.callee)) name = "module";
        else if (t.isIdentifier(c)) {
          const set = nameOf(f, c);
          if (set && /^set[A-Z][a-z]/.test(set) && !isBad(set) && !TOO_PLAIN.test(low(set.slice(3)))) name = `previous${set.slice(3)}`;
        }
        if (name && rename(n, name)) report.items++;
      },
    });
  for (const n of nodes) if (n.newName) n.b ? report.locals++ : report.keys++;
  for (const n of nodes) if (n.bad && !n.newName) report.kept++;
  return { ...made, report };
}

export function write(flow, made) {
  const edits = new Map([...flow.files.keys()].map((f) => [f, { ids: new Map(), props: [] }]));
  for (const n of made.nodes) {
    if (!n.newName) continue;
    if (!n.b) {
      for (const u of n.uses) edits.get(u.f).ids.set(`k${u.at}`, { at: u.at, end: u.end, name: n.newName });
      continue;
    }
    const { ids } = edits.get(n.f);
    const add = (x) => ids.set(`v${x.start}`, { at: x.start, end: x.start + n.name.length, name: n.newName });
    add(n.b.identifier);
    for (const r of n.b.referencePaths) {
      add(r.node);
      if (r.isJSXIdentifier() && t.isJSXOpeningElement(r.parent) && r.parentPath.parent.closingElement) add(r.parentPath.parent.closingElement.name);
    }
    for (const v of n.b.constantViolations) for (const x of Object.values(t.getBindingIdentifiers(v.node, true)).flat()) if (x.name === n.name) add(x);
  }
  const out = new Map();
  for (const [f, { ids }] of edits) {
    if (!ids.size) continue;
    const { code, ast } = flow.files.get(f);
    const list = [];
    const used = new Set();
    traverse(ast, {
      ObjectProperty(p) {
        const { key, value, computed, shorthand } = p.node;
        if (computed || !t.isIdentifier(key)) return;
        const local = t.isAssignmentPattern(value) ? value.left : value;
        if (!t.isIdentifier(local)) return;
        const [k, v] = [ids.get(`k${key.start}`), ids.get(`v${local.start}`)];
        if (!k && !v) return;
        const [a, b] = [k?.name || key.name, v?.name || local.name];
        if (!shorthand && a !== b) return;
        used.add(`k${key.start}`).add(`v${local.start}`);
        list.push({ at: key.start, end: shorthand ? key.start + key.name.length : local.start + local.name.length, name: a === b ? a : `${a}: ${b}` });
      },
    });
    for (const [id, e] of ids) if (!used.has(id)) list.push(e);
    list.sort((a, b) => b.at - a.at);
    let text = code;
    for (const e of list) text = text.slice(0, e.at) + e.name + text.slice(e.end);
    out.set(f, text);
  }
  return out;
}

/** Every name given, for reading through: old, new, file, how it was found. */
export const listing = (made) => made.nodes.filter((n) => n.newName).map((n) => [n.name, n.newName, n.f || n.uses[0].f, n.b ? "value" : "key", n.group ? (n.group.byHand ? "hand" : n.group.read ? "read" : n.group.plain ? "plain" : "flow") : "loop"]);

export function run(root, table = JSON.parse(fs.readFileSync(TABLE, "utf8"))) {
  nameMessages(root);
  if (table.exports) renameExports(root, table.exports);
  const flow = new Flow(root);
  const made = choose(flow, table.values);
  if (process.env.NAMES_LIST) fs.writeFileSync(process.env.NAMES_LIST, listing(made).map((r) => r.join("\t")).join("\n"));
  if (process.env.NAMES_LEFT) fs.writeFileSync(process.env.NAMES_LEFT, made.nodes.filter((n) => n.bad && !n.newName).map((n) => [n.name, n.f || n.uses[0].f, n.b ? "value" : n.outside ? "outside" : "key", n.b ? n.b.identifier.loc.start.line : "", n.group?.name || "", n.b && t.isVariableDeclarator(n.b.path.node) && n.b.path.node.init ? flow.files.get(n.f).code.slice(n.b.path.node.init.start, n.b.path.node.init.end).replace(/\s+/g, " ").slice(0, 110) : n.b?.kind || ""].join("\t")).join("\n"));
  for (const [f, text] of write(flow, made)) {
    try {
      parse(text, { sourceType: "module", plugins: ["jsx"] });
    } catch (e) {
      throw new Error(`plain-names: ${f}: ${e.message} near ${text.slice(Math.max(0, e.pos - 120), e.pos + 80)}`);
    }
    fs.writeFileSync(path.join(root, f), text);
  }
  return made.report;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const r = run(process.argv[2]);
  console.log(`plain-names: ${r.locals} values and ${r.keys} properties renamed (${r.items} of them the thing in a loop), ${r.kept} dull names left`);
}
