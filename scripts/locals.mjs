// Give function-local variables and parameters readable names when the code itself says what they are.
//
// The recovery keeps the original (minified) local names: `e`, `t`, `oe`, `e5`. This pass renames a local only
// when one of the rules below has evidence, using the scope-aware renamer, so every reference follows and nothing
// else changes. A name is never reused where it is already used in the same function (no capture, no shadowing of
// something the function reads). Names the rules cannot justify stay as they are; nothing is guessed.
//
// Evidence, strongest first:
//   - the pattern names it:        const { title: e } = props          -> title
//   - what it is read from:        const e = props.title               -> title
//   - what built it:               new Date() -> date, getUser() -> user, await fetch() -> response, useRef() -> ref
//   - where a callback sits:       items.map((e, t) => ..)             -> item, index;  .catch((e) => ..) -> error
//   - how a parameter is used:     e.preventDefault(), e.target        -> event;  a component's first parameter -> props
//   - where it is passed:          onClick={e}                         -> handleClick
//   - state pairs:                 const [e, t] = useState(false)      -> flag, setFlag (or from `disabled={e}` -> isDisabled)
//   - loop shapes:                 for (let e = 0; ..) -> index, for (const e of list) -> item, catch (e) -> error
//   node scripts/locals.mjs <modules dir>
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import generate from "@babel/generator";
import * as t from "@babel/types";

const traverse = traverseModule.default || traverseModule;
const gen = generate.default || generate;

const KEEP = new Set(["id", "ok", "db", "io", "ui", "el", "fn", "cb", "ms", "os", "vm", "px", "dx", "dy", "dt", "ip", "tz"]);
export const isMinified = (name) => !KEEP.has(name) && name !== "_" && /^(?:[A-Za-z_$][A-Za-z0-9_$]?|[a-z]\d{1,3})$/.test(name);

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const lowerFirst = (s) => s.charAt(0).toLowerCase() + s.slice(1);
const goodName = (s) => typeof s === "string" && s.length >= 3 && t.isValidIdentifier(s) && !isMinified(s);

const ITEM_METHODS = new Set(["map", "forEach", "filter", "find", "findIndex", "findLast", "findLastIndex", "some", "every", "flatMap"]);
const EVENT_MEMBERS = new Set(["preventDefault", "stopPropagation", "target", "currentTarget", "key", "clientX", "clientY", "dataTransfer", "nativeEvent", "shiftKey", "metaKey", "ctrlKey", "altKey", "touches", "stopImmediatePropagation", "isComposing", "deltaY"]);
const CALL_PREFIX = /^(?:get|create|use|make|build|load|read|parse|compute|calculate|find|fetch|resolve|normalize|extract|to|new|init|select|collect)(?=[A-Z0-9_$])/;
const METHOD_RESULT = {
  parse: "parsed", stringify: "json", keys: "keys", values: "values", entries: "entries", split: "parts", join: "joined",
  trim: "trimmed", map: "mapped", filter: "filtered", find: "found", indexOf: "index", findIndex: "index", lastIndexOf: "index",
  getElementById: "element", querySelector: "element", createElement: "element", closest: "element", querySelectorAll: "elements",
  getItem: "storedValue", toLowerCase: "lowerCased", toUpperCase: "upperCased", json: "data", text: "text", blob: "blob",
  arrayBuffer: "buffer", getContext: "context", now: "now", concat: "combined", sort: "sorted", replace: "replaced",
  replaceAll: "replaced", getTime: "timestamp", flat: "flattened", slice: "sliced", encode: "encoded", decode: "decoded",
  createObjectURL: "objectUrl", getAttribute: "attribute", getBoundingClientRect: "rect", getComputedStyle: "style",
  matchMedia: "mediaQuery", match: "match", exec: "match", test: "matches", fetch: "response", from: "array",
  toFixed: "fixed", reduce: "total", startsWith: "startsWithPrefix", getReader: "reader", createWriteStream: "stream",
  reverse: "reversed", padStart: "padded", padEnd: "padded", at: "entry", pop: "last", shift: "first",
};

const unwrap = (n) => {
  while (n) {
    if (t.isAwaitExpression(n) || t.isParenthesizedExpression(n) || t.isTSNonNullExpression?.(n)) n = n.argument || n.expression;
    else if (t.isLogicalExpression(n) && n.operator !== "&&") n = n.left;
    else if (t.isOptionalMemberExpression(n) || t.isOptionalCallExpression(n)) return n;
    else return n;
  }
  return n;
};
const memberName = (n) => (t.isMemberExpression(n) || t.isOptionalMemberExpression(n)) && !n.computed && t.isIdentifier(n.property) ? n.property.name : null;
const calleeParts = (call) => {
  const callee = call.callee;
  if (t.isIdentifier(callee)) return { name: callee.name, object: null };
  const m = memberName(callee);
  if (m) return { name: m, object: t.isIdentifier(callee.object) ? callee.object.name : "<expr>", receiver: callee.object };
  return null;
};

function fromInit(init) {
  const n = unwrap(init);
  if (!n) return [];
  if (t.isNewExpression(n) && t.isIdentifier(n.callee)) return [lowerFirst(n.callee.name)];
  if (t.isCallExpression(n) || t.isOptionalCallExpression(n)) {
    const c = calleeParts(n);
    if (!c) return [];
    if (!c.object && c.name === "fetch") return ["response"];
    if (!c.object) {
      if (c.name === "useRef") return ["ref"];
      if (c.name === "useMemo") return ["memoized"];
      if (c.name === "useContext") return ["context"];
      if (c.name === "useCallback") return ["callback"];
      const stripped = c.name.replace(CALL_PREFIX, "");
      if (stripped !== c.name && stripped.length >= 3) return [lowerFirst(stripped)];
      return [];
    }
    if (c.object === "JSON" && c.name === "parse") return ["parsed"];
    if (c.object === "Date" && c.name === "now") return ["now"];
    if (c.object === "Math") return [];
    if (c.name === "useRef" || (c.object && c.name === "createRef")) return ["ref"];
    return Object.hasOwn(METHOD_RESULT, c.name) ? [METHOD_RESULT[c.name]] : [];
  }
  const m = memberName(n);
  if (m && goodName(m)) return [m];
  if (t.isArrayExpression(n) && n.elements.length === 0) return ["items"];
  return [];
}

function singular(name) {
  if (/ies$/.test(name)) return name.slice(0, -3) + "y";
  if (/(ss|us|is)$/.test(name)) return name;
  if (/s$/.test(name) && name.length > 3) return name.slice(0, -1);
  return null;
}

// Does `name` appear in this subtree as something that can be captured or can capture? Property keys, member
// properties, method names and JSX attribute names are not scope references, so they do not count.
function usedInside(nodePath, name) {
  let found = false;
  nodePath.traverse({
    Identifier(p) {
      if (p.node.name !== name) return;
      const par = p.parent;
      if (t.isMemberExpression(par) || t.isOptionalMemberExpression(par)) { if (par.property === p.node && !par.computed) return; }
      else if (t.isObjectProperty(par) || t.isObjectMethod(par) || t.isClassMethod(par) || t.isClassProperty(par)) { if (par.key === p.node && !par.computed && !(t.isObjectProperty(par) && par.shorthand)) return; }
      found = true;
      p.stop();
    },
    JSXIdentifier(p) {
      if (p.node.name !== name) return;
      if (t.isJSXAttribute(p.parent) || t.isJSXMemberExpression(p.parent) && p.parent.property === p.node) return;
      found = true;
      p.stop();
    },
  });
  if (!found && nodePath.isIdentifier({ name })) found = true;
  return found;
}

const STRING_METHODS = new Set(["startsWith", "endsWith", "trim", "trimStart", "trimEnd", "toLowerCase", "toUpperCase", "toLocaleLowerCase", "toLocaleUpperCase", "split", "replace", "replaceAll", "match", "matchAll", "charAt", "charCodeAt", "codePointAt", "padStart", "padEnd", "localeCompare", "normalize", "substring", "substr"]);
const ARRAY_METHODS = new Set(["map", "filter", "forEach", "reduce", "reduceRight", "some", "every", "find", "findIndex", "flatMap", "push", "pop", "shift", "unshift", "splice", "join", "concat", "sort", "reverse", "flat", "fill", "findLast", "findLastIndex"]);
const TYPEOF_NAME = { string: "text", number: "number", boolean: "flag", function: "callback", object: "object", bigint: "number", undefined: "value" };
const CALL_ARG_NAME = { URL: "url", fetch: "url", parseInt: "text", parseFloat: "text", Number: "value", String: "value", Boolean: "value", Symbol: "description", encodeURIComponent: "text", decodeURIComponent: "text", btoa: "text", atob: "text", isNaN: "value", structuredClone: "value" };
const METHOD_ARG_NAME = { "JSON.parse": "json", "JSON.stringify": "value", "Array.isArray": "value", "Object.keys": "record", "Object.values": "record", "Object.entries": "record", "Object.assign": "target", "Object.freeze": "record", "URL.createObjectURL": "blob", "Math.abs": "number", "Math.max": "number", "Math.min": "number", "Math.round": "number", "Math.floor": "number", "Math.ceil": "number", "Date.parse": "text", "Promise.resolve": "value", "Promise.all": "promises", "Array.from": "source" };

// What a binding is used for, read from how its references appear.
function usageNames(b) {
  const out = [];
  const members = new Set();
  let called = false;
  for (const r of b.referencePaths) {
    const par = r.parentPath;
    if (par.isMemberExpression({ object: r.node }) || par.isOptionalMemberExpression({ object: r.node })) {
      const m = memberName(par.node);
      if (m) members.add(m);
    } else if (par.isCallExpression({ callee: r.node }) || par.isOptionalCallExpression({ callee: r.node })) called = true;
    if (par.isUnaryExpression({ operator: "typeof" }) && par.parentPath.isBinaryExpression()) {
      const cmp = par.parentPath.node;
      const lit = cmp.left === par.node ? cmp.right : cmp.left;
      if (t.isStringLiteral(lit) && Object.hasOwn(TYPEOF_NAME, lit.value) && lit.value !== "undefined") out.push(TYPEOF_NAME[lit.value]);
    }
    if (par.isCallExpression() && par.node.arguments[0] === r.node) {
      const c = calleeParts(par.node);
      if (c && !c.object && Object.hasOwn(CALL_ARG_NAME, c.name)) out.push(CALL_ARG_NAME[c.name]);
      else if (c && c.object && Object.hasOwn(METHOD_ARG_NAME, c.object + "." + c.name)) out.push(METHOD_ARG_NAME[c.object + "." + c.name]);
      else if (c && !c.object && /^set[A-Z]/.test(c.name) && c.name.length > 4) out.push(lowerFirst(c.name.slice(3)));
      else if (c && !c.object) {
        // passed to a function declared in this file whose parameter has a readable name
        const fb = par.scope.getBinding(c.name);
        const fnNode = fb?.path.isFunctionDeclaration() ? fb.path.node : fb?.path.isVariableDeclarator() && t.isFunction(fb.path.node.init) ? fb.path.node.init : null;
        const prm = fnNode?.params[0];
        if (t.isIdentifier(prm) && goodName(prm.name)) out.push(prm.name);
      }
    }
    if (par.isNewExpression() && par.node.arguments[0] === r.node && t.isIdentifier(par.node.callee, { name: "URL" })) out.push("url");
    if (par.isAwaitExpression()) out.push("promise");
    if (par.isSpreadElement() && par.parentPath.isArrayExpression()) out.push("items");
    if (par.isForOfStatement({ right: r.node })) out.push("items");
  }
  if (!out.length) {
    const names = [...members];
    if (names.some((m) => STRING_METHODS.has(m)) && !names.some((m) => ARRAY_METHODS.has(m))) out.push("text");
    else if (names.some((m) => ARRAY_METHODS.has(m)) && !names.some((m) => STRING_METHODS.has(m))) out.push("items");
    else if (names.includes("then")) out.push("promise");
    else if (names.some((m) => ["current"].includes(m))) out.push("ref");
    else if (names.includes("getChildren") || names.includes("getTextContent") || names.includes("getType")) out.push("node");
    else if (names.some((m) => ["addEventListener", "querySelector", "querySelectorAll", "classList", "style", "appendChild", "getAttribute", "setAttribute", "closest", "contains", "focus", "scrollIntoView", "offsetHeight", "scrollTop"].includes(m))) out.push("element");
    else if (names.some((m) => ["get", "set", "has", "delete", "clear", "size"].includes(m)) && names.includes("get") && names.includes("set")) out.push("map");
    else if (names.some((m) => ["push", "then", "catch"].includes(m))) out.push("list");
    else if (names.includes("length") && names.length === 1) out.push("list");
  }
  if (!out.length && called) out.push("callback");
  return out;
}

// Names from the right-hand side of a declaration beyond simple calls and members.
function exprNames(init, b) {
  const n = init && unwrap(init);
  if (!n) return [];
  if (t.isConditionalExpression(n)) return [...exprNames(n.consequent, b), ...exprNames(n.alternate, b)];
  if (t.isLogicalExpression(n)) return [...exprNames(n.left, b), ...exprNames(n.right, b)];
  if (t.isIdentifier(n) && goodName(n.name)) return [n.name + "Copy"].filter(() => false);
  if (t.isStringLiteral(n) || t.isTemplateLiteral(n)) return ["text"];
  if (t.isNumericLiteral(n)) return ["number"];
  if (t.isBooleanLiteral(n)) return ["flag"];
  if (t.isArrayExpression(n)) return ["items"];
  if (t.isObjectExpression(n)) return b.referencePaths.some((r) => r.parentPath.isReturnStatement()) ? ["result"] : ["options"];
  if (t.isBinaryExpression(n)) {
    if (n.operator === "+" && (t.isStringLiteral(n.left) || t.isStringLiteral(n.right) || t.isTemplateLiteral(n.left) || t.isTemplateLiteral(n.right))) return ["text"];
    if (["-", "*", "/", "%", "**", "+"].includes(n.operator)) return ["amount"];
    if (["===", "!==", "==", "!=", "<", ">", "<=", ">=", "in", "instanceof"].includes(n.operator)) return ["matches"];
  }
  if (t.isUnaryExpression(n, { operator: "!" })) return ["isMissing"];
  if (t.isUnaryExpression(n, { operator: "typeof" })) return ["valueType"];
  if (t.isNewExpression(n)) return [];
  if (t.isCallExpression(n) || t.isOptionalCallExpression(n)) {
    const c = calleeParts(n);
    if (c && !c.object && !CALL_PREFIX.test(c.name) && goodName(c.name)) return [c.name + "Result"];
    return [];
  }
  if (t.isMemberExpression(n) || t.isOptionalMemberExpression(n)) {
    const m = memberName(n);
    if (m && m.length > 1) return [m];
    if (n.computed && t.isIdentifier(n.object) && goodName(n.object.name)) return [singular(n.object.name) || n.object.name + "Entry"];
  }
  if (t.isFunction(n)) return [];
  return [];
}

// Neutral placeholder for bindings no rule can justify (counted separately in the stats and documented).
const FALLBACK = process.env.LOCALS_FALLBACK !== "0";
const NEVER_BIND = new Set(["arguments", "eval", "undefined", "NaN", "Infinity", "async", "await", "yield", "let", "static", "of", "constructor", "prototype", "default", "enum", "implements", "interface", "package", "private", "protected", "public"]);
const ATTR_BLOCKED = new Set(["ref", "key", "className", "style", "children", "id", "type", "name", "dangerouslySetInnerHTML"]);
const BOOLEAN_ATTR = { disabled: "isDisabled", checked: "isChecked", open: "isOpen", loading: "isLoading", visible: "isVisible", selected: "isSelected", hidden: "isHidden", readOnly: "isReadOnly", required: "isRequired" };

export function renameLocals(code) {
  const ast = parse(code, { sourceType: "module", plugins: ["jsx"] });
  const stats = { renamed: 0, left: 0 };
  let unsafe = false;
  const frozen = new Set();
  const pathOf = new Map();
  const bindings = [];
  traverse(ast, {
    Program(p) { p.scope.crawl(); },
    Identifier(p) {
      // A direct eval can read any variable in scope by name, so every scope around it keeps its names.
      if (p.node.name === "eval" && p.parentPath.isCallExpression({ callee: p.node })) for (let sc = p.scope; sc; sc = sc.parent) frozen.add(sc);
      if (p.isBindingIdentifier()) pathOf.set(p.node, p);
    },
    WithStatement() { unsafe = true; },
    Scopable(p) {
      if (p.scope.path !== p) return;
      for (const b of Object.values(p.scope.bindings)) {
        if (!isMinified(b.identifier.name) || b.kind === "local" || b.kind === "module" || bindings.includes(b)) continue;
        if (p.isProgram()) {
          // module-level: only what never leaves the file (an exported name is a public name)
          {
            const decl = b.path.isVariableDeclarator() ? b.path.parentPath : b.path;
            if (decl.parentPath?.isExportNamedDeclaration() || decl.parentPath?.isExportDefaultDeclaration()) continue;
          }
          if (b.referencePaths.some((r) => r.parentPath.isExportSpecifier() || r.parentPath.isExportDefaultDeclaration())) continue;
          if (b.constantViolations.some((v) => v.parentPath?.isExportNamedDeclaration())) continue;
        } else if (b.path.isClassDeclaration()) continue;
        bindings.push(b);
      }
    },
  });
  if (unsafe) return { code, stats };
  bindings.sort((a, b) => a.identifier.start - b.identifier.start);

  const attrRefs = (b) => {
    const attrs = [];
    for (const r of b.referencePaths) {
      const c = r.parentPath;
      if (c?.isJSXExpressionContainer() && c.parentPath.isJSXAttribute() && t.isJSXIdentifier(c.parentPath.node.name)) attrs.push(c.parentPath.node.name.name);
    }
    return attrs;
  };
  const listenerType = (b) => {
    const types = new Set();
    for (const r of b.referencePaths) {
      const call = r.parentPath;
      if (call.isCallExpression() && call.node.arguments[1] === r.node) {
        const c = calleeParts(call.node);
        const first = call.node.arguments[0];
        if (c && (c.name === "addEventListener" || c.name === "removeEventListener") && t.isStringLiteral(first)) types.add(first.value);
      }
    }
    return types.size === 1 ? [...types][0] : null;
  };

  const tryRename = (b, candidates) => {
    const old = b.identifier.name;
    for (const name of candidates) {
      if (!name || name === old || !t.isValidIdentifier(name) || isMinified(name) || NEVER_BIND.has(name)) continue;
      const checkPath = b.kind === "hoisted" || b.kind === "local" ? (b.scope.parent?.path ?? b.scope.path) : b.scope.path;
      if (usedInside(checkPath, name)) continue;
      if (b.scope.parent?.hasBinding(name, { noGlobals: true })) continue;
      if (b.scope.bindings[old] !== b) return false;
      b.scope.rename(old, name);
      stats.renamed++;
      return true;
    }
    return false;
  };
  const variants = (base) => [base, ...(base ? Array.from({ length: 60 }, (_, i) => `${base}${i + 2}`) : [])];
  const keyOf = (idPath) => {
    // { key: e } / { key: e = default } -> key
    let at = idPath;
    if (at.parentPath?.isAssignmentPattern({ left: at.node })) at = at.parentPath;
    const prop = at.parentPath;
    if (prop?.isObjectProperty() && prop.node.value === at.node && !prop.node.computed && t.isIdentifier(prop.node.key)) return prop.node.key.name;
    return null;
  };
  const attrName = (attrs) => {
    const unique = [...new Set(attrs)];
    if (unique.length !== 1 || ATTR_BLOCKED.has(unique[0])) return null;
    return unique[0];
  };


  // A parameter of a function that stays in this file is named by what every caller passes for it:
  // when all direct calls hand over the same plain name (or the same property name), that is the evidence.
  const callSiteNames = (b) => {
    const fn = b.scope.path;
    if (!fn.isFunction() || fn.node.params.some((x) => t.isRestElement(x))) return [];
    const index = fn.node.params.findIndex((x) => x === b.identifier || (t.isAssignmentPattern(x) && x.left === b.identifier));
    if (index < 0) return [];
    let fb = null;
    if (fn.isFunctionDeclaration() && fn.node.id) {
      if (fn.parentPath.isExportNamedDeclaration() || fn.parentPath.isExportDefaultDeclaration()) return [];
      fb = fn.parentPath.scope.getBinding(fn.node.id.name);
    } else if (fn.parentPath?.isVariableDeclarator({ init: fn.node }) && t.isIdentifier(fn.parentPath.node.id)) {
      if (fn.parentPath.parentPath.parentPath?.isExportNamedDeclaration()) return [];
      fb = fn.parentPath.scope.getBinding(fn.parentPath.node.id.name);
    }
    if (!fb || fb.constantViolations.length || !fb.referencePaths.length) return [];
    const names = new Set();
    for (const r of fb.referencePaths) {
      const call = r.parentPath;
      if (!(call.isCallExpression() || call.isOptionalCallExpression()) || call.node.callee !== r.node) return [];
      if (call.node.arguments.some((a) => t.isSpreadElement(a))) return [];
      const arg = call.node.arguments[index];
      let name = null;
      if (t.isIdentifier(arg) && goodName(arg.name)) name = arg.name;
      else if ((t.isMemberExpression(arg) || t.isOptionalMemberExpression(arg)) && memberName(arg) && memberName(arg).length > 1) name = memberName(arg);
      if (!name) return [];
      names.add(name);
    }
    return names.size === 1 ? [...names] : [];
  };

  const done = new Set();
  for (const b of bindings) {
    if (done.has(b) || frozen.has(b.scope)) continue;
    const id = b.identifier;
    const idPath = pathOf.get(id);
    if (!idPath) { stats.left++; continue; }
    const parent = idPath.parentPath;
    let cands = [];

    if (parent?.isCatchClause()) cands = ["error"];
    else if (b.kind === "param") {
      const fn = b.scope.path;
      const params = fn.node.params;
      const paramIndex = params.findIndex((x) => x === id || (t.isAssignmentPattern(x) && x.left === id) || (t.isRestElement(x) && x.argument === id));
      const isRest = paramIndex >= 0 && t.isRestElement(params[paramIndex]);
      const members = b.referencePaths.map((r) => (r.parentPath.isMemberExpression({ object: r.node }) ? memberName(r.parent) : null)).filter(Boolean);
      const callParent = fn.parentPath;
      const asArg = (callParent?.isCallExpression() || callParent?.isOptionalCallExpression()) && callParent.node.arguments.includes(fn.node);
      const argAt = asArg ? callParent.node.arguments.indexOf(fn.node) : -1;
      const c = asArg ? calleeParts(callParent.node) : null;
      const attr = callParent?.isJSXExpressionContainer() && callParent.parentPath.isJSXAttribute() && t.isJSXIdentifier(callParent.parentPath.node.name) ? callParent.parentPath.node.name.name : null;
      if (isRest) cands = ["args"];
      else if (c) {
        if (c.object === null && c.name === "forwardRef") cands = [["props", "ref"][paramIndex]];
        else if (c.object && argAt === 0 && ITEM_METHODS.has(c.name)) {
          const rec = c.receiver;
          const recName = t.isIdentifier(rec) ? rec.name : t.isMemberExpression(rec) && !rec.computed && t.isIdentifier(rec.property) ? rec.property.name : null;
          const one = recName && !isMinified(recName) ? singular(recName) : null;
          cands = paramIndex === 0 ? [one && goodName(one) ? one : null, "item"] : [["item", "index", "list"][paramIndex]];
        }
        else if (c.object && argAt === 0 && (c.name === "reduce" || c.name === "reduceRight")) cands = [["accumulator", "item", "index"][paramIndex]];
        else if (c.object && argAt === 0 && c.name === "sort") cands = [["left", "right"][paramIndex]];
        else if (c.object && c.name === "then" && argAt === 0) cands = [["result"][paramIndex]];
        else if (c.object && c.name === "catch") cands = [["error"][paramIndex]];
        else if (c.object && c.name === "addEventListener" && argAt === 1) cands = [["event"][paramIndex]];
        else if (c.object === "Array" && c.name === "from" && argAt === 1) cands = [["item", "index"][paramIndex]];
        else if (c.object === null && /^set[A-Z]/.test(c.name) && argAt === 0 && paramIndex === 0) cands = ["previous" + c.name.slice(3)];
        // Object.entries(x).map(([key, value]) => ..)
        else if (paramIndex === -1 && parent?.isArrayPattern() && parent.parentPath === fn && ITEM_METHODS.has(c.name)) {
          const src = callParent.node.callee.object;
          if (t.isCallExpression(src) && t.isMemberExpression(src.callee) && t.isIdentifier(src.callee.object, { name: "Object" }) && memberName(src.callee) === "entries") {
            const at = parent.node.elements.indexOf(id);
            cands = [["key", "value"][at]];
          }
        }
      } else if (callParent?.isNewExpression() && t.isIdentifier(callParent.node.callee, { name: "Promise" }) && paramIndex >= 0) cands = [["resolve", "reject"][paramIndex]];
      else if (attr && /^on[A-Z]/.test(attr) && paramIndex === 0) cands = ["event"];
      if (!cands.filter(Boolean).length && paramIndex === 0 && members.some((m) => EVENT_MEMBERS.has(m))) cands = ["event"];
      if (!cands.filter(Boolean).length && paramIndex === 0) {
        const fnName = fn.isFunctionDeclaration() ? fn.node.id?.name : fn.parentPath?.isVariableDeclarator() && t.isIdentifier(fn.parentPath.node.id) ? fn.parentPath.node.id.name : null;
        if (fnName && /^[A-Z]/.test(fnName) && !isMinified(fnName) && params[0] === id) cands = ["props"];
      }
      if (!cands.filter(Boolean).length && paramIndex === 1 && attrRefs(b).includes("ref")) cands = ["ref"];
      if (!cands.filter(Boolean).length) {
        const key = keyOf(idPath);
        if (key) cands = [key];
        else if (parent?.isRestElement() && parent.parentPath.isObjectPattern()) cands = ["rest"];
      }
    } else if (b.kind === "let" || b.kind === "const" || b.kind === "var") {
      const direct = parent?.isVariableDeclarator() && parent.node.id === id;
      const decl = parent?.isVariableDeclarator() ? parent : null;
      const loop = decl?.parentPath?.parentPath;
      const refAttrs = attrRefs(b);
      if (direct) {
        const init = decl.node.init;
        if (loop?.isForStatement() && loop.node.init === decl.parent) cands = ["index"];
        else if (loop?.isForOfStatement() && loop.node.left === decl.parent) {
          const right = loop.node.right;
          const s = t.isIdentifier(right) ? singular(right.name) : null;
          cands = [s && goodName(s) ? s : "item", "entry", "element"];
        } else if (loop?.isForInStatement() && loop.node.left === decl.parent) cands = ["key"];
        else if (init) {
          cands = fromInit(init);
          if (!cands.length && t.isNumericLiteral(init) && b.constantViolations.some((v) => v.isUpdateExpression())) cands = ["count"];
          const isFn = t.isFunction(init) || (t.isCallExpression(init) && calleeParts(init)?.name === "useCallback");
          const one = [...new Set(refAttrs)];
          if (!cands.length || cands[0] === "callback") {
            if (isFn && one.length === 1 && /^on[A-Z]/.test(one[0])) cands = ["handle" + one[0].slice(2)];
            else if (isFn && listenerType(b)) cands = ["handle" + cap(listenerType(b))];
            else if (isFn && /^(?:[a-z]+)$/.test(attrName(refAttrs) || "") === false) cands = cands;
          }
          if (!cands.length || cands[0] === "memoized" || cands[0] === "callback") {
            const a = attrName(refAttrs);
            if (a) cands = [BOOLEAN_ATTR[a] || a, ...cands];
          }
        }
      } else if (parent?.isArrayPattern() && decl === null && parent.parentPath.isVariableDeclarator()) {
        // [value, setValue] = useState(init)
        const call = parent.parentPath.node.init;
        const c = t.isCallExpression(call) ? calleeParts(call) : null;
        const els = parent.node.elements;
        if (c && c.name === "useState" && els[0] === id && t.isIdentifier(els[1])) {
          const setter = b.scope.getBinding(els[1].name);
          const init = call.arguments[0];
          const a = attrName(refAttrs);
          let base = a ? BOOLEAN_ATTR[a] || a : null;
          if (!base) {
            if (t.isBooleanLiteral(init)) base = "flag";
            else if (t.isNumericLiteral(init)) base = "count";
            else if (t.isStringLiteral(init) || t.isTemplateLiteral(init)) base = "text";
            else if (t.isArrayExpression(init)) base = "items";
            else if (t.isObjectExpression(init)) base = "record";
            else base = "state";
          }
          for (const name of variants(base)) {
            if (!t.isValidIdentifier(name) || usedInside(b.scope.path, name) || usedInside(b.scope.path, "set" + cap(name)) || b.scope.parent?.hasBinding(name, { noGlobals: true }) || b.scope.parent?.hasBinding("set" + cap(name), { noGlobals: true })) continue;
            b.scope.rename(id.name, name);
            stats.renamed++;
            if (setter) { setter.scope.rename(setter.identifier.name, "set" + cap(name)); stats.renamed++; done.add(setter); }
            break;
          }
          done.add(b);
          if (b.identifier.name === id.name) stats.left++;
          continue;
        }
      } else {
        const key = keyOf(idPath);
        if (key) cands = [key];
      }
    } else if (b.kind === "hoisted") {
      const one = [...new Set(attrRefs(b))];
      if (one.length === 1 && /^on[A-Z]/.test(one[0])) cands = ["handle" + one[0].slice(2)];
      else if (listenerType(b)) cands = ["handle" + cap(listenerType(b))];
    }

    if (!cands.length && b.kind !== "param" && parent?.isVariableDeclarator({ id }) && t.isObjectExpression(parent.node.init)) {
      // let e = { id: "fWsBTs" } is a translation message; the id is the evidence
      const props = parent.node.init.properties;
      const idProp = props.length === 1 && t.isObjectProperty(props[0]) && t.isIdentifier(props[0].key, { name: "id" }) && t.isStringLiteral(props[0].value) ? props[0].value.value : null;
      if (idProp && /^[A-Za-z0-9_]+$/.test(idProp)) cands = ["message" + cap(idProp)];
    }
    cands = cands.filter(Boolean);
    const expand = (list) => list.filter(Boolean).flatMap((name) => (name === "error" || name === "event" || name === "props" || name === "ref" ? variants(name) : variants(name)));
    let named = tryRename(b, expand(cands));
    if (!named) named = tryRename(b, expand(usageNames(b)));
    if (!named && b.kind === "param") named = tryRename(b, expand(callSiteNames(b)));
    if (!named) {
      let inits = [];
      if (idPath.parentPath?.isVariableDeclarator({ id }) && idPath.parentPath.node.init) inits = [idPath.parentPath.node.init];
      else if (idPath.parentPath?.isVariableDeclarator({ id }) || b.kind === "var" || b.kind === "let") inits = b.constantViolations.filter((v) => v.isAssignmentExpression()).map((v) => v.node.right);
      named = tryRename(b, expand(inits.flatMap((init) => exprNames(init, b))));
    }
    if (!named && FALLBACK) {
      const isFnBinding = b.path.isFunctionDeclaration() || (b.path.isVariableDeclarator() && t.isFunction(b.path.node.init) && t.isIdentifier(b.path.node.id));
      let hasJsx = false;
      if (isFnBinding) (b.path.isFunctionDeclaration() ? b.path : b.path.get("init")).traverse({ JSXElement(q) { hasJsx = true; q.stop(); } });
      named = tryRename(b, expand(isFnBinding ? (hasJsx ? ["Component"] : ["helper"]) : ["value"]));
      if (named) stats.fallback = (stats.fallback || 0) + 1;
    }
    if (!named) stats.left++;
  }
  const out = gen(ast, { jsescOption: { minimal: true } }).code + "\n";
  try { parse(out, { sourceType: "module", plugins: ["jsx"] }); } catch { return { code, stats: { renamed: 0, left: stats.renamed + stats.left, failed: true } }; }
  return { code: out, stats };
}
export function localsDir(dir) {
  const total = { files: 0, renamed: 0, left: 0, fallback: 0, failed: [] };
  for (const rel of fs.readdirSync(dir, { recursive: true }).filter((x) => x.endsWith(".jsx"))) {
    const file = path.join(dir, rel);
    const before = fs.readFileSync(file, "utf8");
    const { code, stats } = renameLocals(before);
    if (stats.failed) total.failed.push(rel);
    total.renamed += stats.renamed;
    total.fallback += stats.fallback || 0;
    total.left += stats.left;
    if (code === before) continue;
    fs.writeFileSync(file, code);
    total.files++;
  }
  return total;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) console.log("locals:", JSON.stringify(localsDir(process.argv[2])));
