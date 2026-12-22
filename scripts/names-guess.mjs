// Second half of the naming pass: turn what `names-read` noted into names. Pure data in, names out.
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const low = (s) => (/^[A-Z]{2,}(?=[A-Z][a-z]|$|s$)/.test(s) ? s.replace(/^[A-Z]+(?=[A-Z][a-z]|$|s$)/, (x) => x.toLowerCase()) : s.charAt(0).toLowerCase() + s.slice(1));
const WORDS = "value|callback|flag|helper|handler|text|options|ref|result|element|map|list|array|object|fn|component|data|regex|number|record|set|state|item|items|props|error|event|index|_Viewe?|amount|count|entry|entries|args|input|output|Component|Item";
const NUMBERED = new RegExp(`^(${WORDS})\\d+$`);
const ALONE = /^(value|callback|flag|helper|handler|record|object)$/;
const SOFT = /^(text|items|item|options|state|ref|element|set|map|number|props|data|entry|list|array|result)$/;
export const RESERVED = new Set("break case catch class const continue debugger default delete do else enum export extends false finally for function if import in instanceof new null return super switch this throw true try typeof var void while with yield let static await async arguments eval undefined NaN Infinity package interface private protected public implements window document self globalThis React".split(" "));
// What is left of a minified name: `ek2`, `H10`, `eL`.
const LEFTOVER = /^(?!(id|ok|db|to|up|on|io|ms|v|h|x|y|s3|as|rx|ry|cx|cy|dx|dy|x1|x2|y1|y2|h1|h2|h3|h4|h5|h6|en|fn|el|ai|ip|ui|os|no|is|in|by|at|of|or|if|do|go|me|my|we|us|gb|mb|kb|px|em|dt|md|js|ts|ns|qs|fs|a|b|i|j|k|n|e|t)$)([A-Za-z]{1,2}\d{1,3}|[A-Za-z]{2}|[A-Z])$/;
export const isGeneric = (n) => LEFTOVER.test(n) || NUMBERED.test(n) || ALONE.test(n) || /^_\d+$/.test(n);
const SHORT_PROPS = /^(id|as|to|on|ok|up|x|y|d|x1|x2|y1|y2|cx|cy|r|h1|h2|h3|fn|[mp][trblxy]?|w|h)$/;
// What the minifier called a prop: `eL`, `t2`, `_`. `w`, `h` and friends are real only on layout components.
export const isMinifiedKey = (k) => /^([a-zA-Z_$]|[a-zA-Z_$][a-zA-Z0-9_$]|[a-z][A-Z][a-z0-9])$/.test(k) && !SHORT_PROPS.test(k);
const isGenericKey = (k) => isGeneric(k) || isMinifiedKey(k);
const isBadExport = (n) => /(Callback|Handler)\d*$/.test(n) && !/^(handle|use|on)[A-Z]/.test(n);
const good = (n) => typeof n === "string" && /^[A-Za-z][A-Za-z0-9]{1,41}$/.test(n) && !RESERVED.has(n) && !isGeneric(n) && !SOFT.test(n) && !isBadExport(n) && (n.length > 2 || /^(id|ok|db|to)$/.test(n));
// True words that say nothing, or say something wrong, about what they are attached to.
const POOR = /^(many|show|lowerCased|amount|and[A-Z]\w*|this\w*|\w+Handle[A-Z]\w*|\w*Result(State|Ref|Flag|Result)|\w+(Value|Callback|Handler)Result|(handle|get)(From|Map|FlatMap|Filter|Some|Every|Find|Join|Slice|Split|Match|Test|Keys|Values|Entries|FromEntries|Push|Concat|Includes|Log|Error|Warn|Stringify|Parse|Set|Get|Now|Call|Apply|Resolve|All|Array|Object|Promise|String|Number|Sort|Replace|Trim|Click|Change)(Object|Array)?)$/;
const plain = (n) => (/^(base64|sha\d+|utf\d+|oauth2|h\d|md5|pbkdf2|latin1|es\d+|v\d+)$/i.test(n) || /(64|256|128|512|\D[xX]\d|V\d)$/.test(n) ? n : n.replace(/\d+$/, ""));
const singular = (n) => {
  if (!n) return null;
  const m = /^(?:all|filtered|sorted|visible|selected|unique|merged|existing|available|enabled|new|my|recent|matched|remaining|valid)([A-Z].*s)$/.exec(n);
  if (m) n = low(m[1]);
  if (/(ies)$/.test(n) && !/(movies|series)$/.test(n)) return n.replace(/ies$/, "y");
  if (/(sses|xes|ches|shes)$/.test(n)) return n.replace(/es$/, "");
  if (/[^s]s$/.test(n) && !/(status|alias|canvas|progress|class|address|bus|css|args|props|news|focus|series|analytics|access)$/i.test(n)) return n.slice(0, -1);
  if (/(List|Array)$/.test(n) && n.length > 6) return singular(n.replace(/(List|Array)$/, "")) || n.replace(/(List|Array)$/, "");
  if (/(ById|Map|ByID|ByKey)$/.test(n) && n.length > 5) return singular(n.replace(/(ById|Map|ByID|ByKey)$/, "")) || n.replace(/(ById|Map|ByID|ByKey)$/, "");
  return null;
};
const plural = (n) => (!n ? null : /s$/.test(n) ? n : /[^aeiou]y$/.test(n) ? n.replace(/y$/, "ies") : /(x|ch|sh)$/.test(n) ? n + "es" : n + "s");
const camel = (s) => { const w = s.replace(/^TM_|^tm_/, "").split(/[^A-Za-z0-9]+/).filter(Boolean); if (!w.length) return null; const up = s === s.toUpperCase(); const parts = w.map((x) => (up ? x.toLowerCase() : x)); return low(parts[0]) + parts.slice(1).map(cap).join(""); };
const pascalLabel = (s) => { const w = (s || "").replace(/[’']/g, "").match(/[A-Za-z]+/g); if (!w || w.length > 5 || s.length > 45) return null; return w.map((x) => cap(x.toLowerCase())).join(""); };
const VERBS = /^(?:get|fetch|load|read|resolve|compute|calculate|build|create|find|parse|use|make|extract|select|prepare|pick|lookup|derive|normalize|format|generate|convert|collect|query|request|decode|encode|render|to|retrieve|gather|detect|infer|determine|merge|sanitize)(?=[A-Z])/;
const noun = (fn) => {
  if (!good(fn) && !/^use[A-Z]/.test(fn || "")) return null;
  const m = VERBS.exec(fn);
  if (!m) return null;
  let r = fn.slice(m[0].length);
  if (m[0] !== "to") r = r.replace(/(?<=[a-z\d])(By|From|For|Of|With|In|To|Using|Via|If|On)[A-Z].*$/, "");
  r = low(r);
  return good(plain(r)) ? plain(r) : null;
};
const SHORT = new Set("id uuid name title type content text url value data status label description key role kind path size length message code source model date time color icon image index count version email".split(" "));
const EACH = new Set("map filter find some every forEach flatMap findIndex findLast findLastIndex".split(" "));
const SAME = new Set("slice sort reverse concat toSorted toReversed flat toString valueOf normalize then catch finally clone".split(" "));
const HTML = { div: "container", span: "label", input: "input", textarea: "textarea", button: "button", canvas: "canvas", img: "image", video: "video", audio: "audio", iframe: "iframe", form: "form", ul: "list", pre: "code", a: "link", table: "table", video2: "video" };
const strip = (tag) => tag.replace(/(View|Component)?\d*$/, "");

export function guessNames(files, resolve, fixed = {}) {
  const byId = new Map();
  for (const f of files) for (const v of f.vars) { v.file = f.file; byId.set(v.id, v); }
  const link = new Map(); // import local -> what it imports
  for (const f of files) for (const i of f.imports) if (i.local) { const x = resolve(f.file, i.source, i.name); if (x && byId.has(x)) link.set(i.local, x); }
  const real = (id) => link.get(id) || id;
  const names = new Map(), settled = new Set(), changed = new Map();
  for (const v of byId.values()) names.set(v.id, v.name);
  const nameOf = (id, fallback) => { const n = names.get(real(id)) ?? fallback; return n; };
  const isExported = new Set(files.flatMap((f) => Object.values(f.exports)));

  // who calls what, and with which props
  const callsTo = new Map();
  for (const f of files) for (const c of f.calls) { const k = real(c.to); if (!callsTo.has(k)) callsTo.set(k, []); callsTo.get(k).push(c); }
  const otherUses = new Map();
  for (const v of byId.values()) if (v.other) otherUses.set(real(v.id), (otherUses.get(real(v.id)) || 0) + v.other);
  for (const f of files) for (const i of f.imports) if (i.name === "*") for (const x of resolve(f.file, i.source, "*") || []) otherUses.set(x, 1);

  // Props and returned keys that can be renamed on both sides: every caller is known and spells them out.
  const keys = new Map(); // "P|fn|key" -> { locals, given }
  for (const v of byId.values()) {
    if (!v.isFunction || otherUses.get(v.id) || v.fixedKeys) continue;
    const calls = callsTo.get(v.id) || [];
    if (!calls.length) continue;
    if (v.takes && !v.takes.open && calls.every((c) => !c.open && c.keys)) for (const [k, local] of Object.entries(v.takes.keys)) keys.set(`P|${v.id}|${k}`, { fn: v.id, key: k, side: "P", locals: [local], given: calls.map((c) => c.keys[k]).filter(Boolean) });
    if (v.takes && !v.takes.open) for (const c of calls) if (c.keys) c.known = true;
    if (v.gives && !v.gives.open && calls.every((c) => !c.tag && !c.takesOpen && (c.takes || c.into))) {
      // a result kept whole is fine when only its fields are read
      const whole = calls.filter((c) => c.into).map((c) => byId.get(c.into));
      if (whole.some((w) => !w || isExported.has(w.id) || w.from.length !== 1 || w.refs !== Object.values(w.props).reduce((a, b) => a + b, 0) || Object.keys(w.props).some((p) => p.startsWith("()") || !(p in v.gives.keys)))) continue;
      for (const [k, s] of Object.entries(v.gives.keys)) keys.set(`R|${v.id}|${k}`, { fn: v.id, key: k, side: "R", locals: calls.map((c) => c.takes?.[k]).filter(Boolean), given: [s], whole: whole.map((w) => w.id) });
    }
  }
  const readThrough = new Map(); // whole result variable -> function
  for (const v of keys.values()) for (const w of v.whole || []) readThrough.set(w, v.fn);
  const throughKey = (o, p) => { const fn = o?.[0] === "id" && o[1] && readThrough.get(o[1]); return fn ? `R|${fn}|${p}` : null; };
  const keyNames = new Map([...keys].map(([k, v]) => [k, v.key]));
  const keysOfLocal = new Map(), keysOfValue = new Map();
  for (const [k, v] of keys) {
    for (const l of v.locals) if (l) (keysOfLocal.get(l) || keysOfLocal.set(l, []).get(l)).push(k);
    for (const g of v.given) if (g?.[0] === "id" && g[1]) (keysOfValue.get(g[1]) || keysOfValue.set(g[1], []).get(g[1])).push(k);
  }

  // what the well-named variables of this program teach about property names
  const LEARN = /^(length|map|filter|forEach|current|then|id|uuid|name|type|value|toString|\(\)(map|filter|find|forEach|some|every|push|join|slice|includes|trim|split|get|set|has|then|catch|reduce|toLowerCase|replace|startsWith|flatMap|sort|indexOf|endsWith|match))$/;
  const learn = () => {
    const seen = new Map();
    for (const v of byId.values()) {
      if (link.has(v.id) || v.kind === "module") continue;
      const n = plain(names.get(v.id));
      if (!good(n)) continue;
      for (const p of Object.keys(v.props)) if (!LEARN.test(p)) { let m = seen.get(p); if (!m) seen.set(p, (m = new Map([["", 0]]))); m.set("", m.get("") + 1); m.set(n, (m.get(n) || 0) + 1); }
    }
    return seen;
  };
  let known = learn();
  const byProps = (v) => {
    const props = Object.keys(v.props).filter((p) => !LEARN.test(p));
    if (!props.length) return null;
    const score = new Map(); let strong = 0;
    for (const p of props) {
      const m = known.get(p); if (!m) continue;
      const total = m.get("");
      if (total >= 2) strong++;
      for (const [n, c] of m) if (n && (c > 1 || total < 3)) score.set(n, (score.get(n) || 0) + c / (total + 1));
    }
    const [best, second] = [...score].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));
    if (!best || !strong) return null;
    const share = best[1] / strong;
    if (strong >= 2 ? share < 0.34 || (second && second[1] > best[1] * 0.8) : share < 0.6) return null;
    return [best[0], strong >= 2 ? 2.2 : 1.6];
  };

  const expr = (s, d = 6) => {
    if (!s || d < 0) return null;
    const e = (x) => expr(x, d - 1);
    switch (s[0]) {
      case "id": { if (!s[1]) return null; const n = plain(nameOf(s[1], s[2]) || ""); return good(n) && !/^[A-Z]/.test(n) ? n : null; }
      case "m": {
        const o = s[1]; let p = s[2];
        if (!p) return null;
        const key = throughKey(o, p);
        if (key && keyNames.has(key)) { p = keyNames.get(key); return good(plain(p)) && !isMinifiedKey(p) ? plain(p) : null; }
        if (isMinifiedKey(p)) return null;
        if (p === "current") return (e(o) || "").replace(/Ref$/, "") || null;
        if (p === "length") { const x = singular(e(o)); return x ? x + "Count" : null; }
        if (p === "value" && o?.[0] === "m" && /^(current)?[tT]arget$/.test(o[2])) return "inputValue";
        if (p === "files" && o?.[0] === "m" && /^(current)?[tT]arget$/.test(o[2])) return "files";
        if (p === "default") return e(o);
        const q = plain(p.replace(/^_+/, ""));
        if (SHORT.has(q) || SOFT.test(q) || isGeneric(q)) { const x = e(o); if (x && x.length + q.length < 28 && !x.toLowerCase().endsWith(q.toLowerCase())) return x + (q === "id" ? "ID" : q === "uuid" ? "UUID" : cap(q)); return x && x.length < 28 ? x : isGeneric(q) || SOFT.test(q) || q === "value" || q === "data" ? null : q; }
        return good(q) ? (/^[A-Z][A-Z_\d]+$/.test(q) ? camel(q) : low(q)) : null;
      }
      case "await": case "...": return e(s[1]);
      case "jsx": return s[1] && /^[A-Za-z]\w*$/.test(s[1]) && !/^(Fragment|span|div|p)$/.test(s[1]) ? (s[1] === "Trans" ? "message" : low(strip(byTag(s[1]) || s[1])) + (/^[a-z]/.test(s[1]) ? "Element" : "Node")) : s[1] ? "content" : null;
      case "or": return s[1] === "&&" ? null : e(s[2]) || e(s[3]);
      case "?": return e(s[2]) || e(s[3]);
      case "at": { const x = e(s[1]); return singular(x); }
      case "each": return singular(e(s[1]));
      case "nth": { const c = s[1]; if (c?.[0] === "call" && c[1]?.[0] === "id" && /^use[A-Z]\w{4,}/.test(c[1][2] || "") && !/^use(State|Reducer|Transition|LocalStorage|Persistent|SyncedState|Atom)/.test(c[1][2])) { const n = noun(c[1][2]); return !n ? null : s[2] === 0 ? n : s[2] === 1 ? "set" + cap(n) : null; } if (c?.[0] === "each" || c?.[0] === "arg") { const src = c[0] === "each" ? c[1] : c[1]?.[1]; if (src?.[0] === "call" && src[1]?.[0] === "m" && src[1][2] === "entries") { const of = e(src[2]?.[0]) || e(src[1][1]); return s[2] === 0 ? "key" : of ? singular(of) || of + "Entry" : null; } } return null; }
      case "u": { if (s[1] === "!" && s[2]?.[0] === "u" && s[2][1] === "!") { const x = e(s[2][2]); return x && !/^(is|has|can|should|show)[A-Z]/.test(x) ? "has" + cap(x) : x; } return s[1] === "await" ? e(s[2]) : null; }
      case "b": {
        const [, op, l, r] = s;
        if (/^===?$/.test(op) && r?.[0] === "s" && /^[a-zA-Z][\w-]{2,24}$/.test(r[1])) return "is" + cap(camel(r[1]) || "");
        if (/^(>|!==|>=)$/.test(op) && l?.[0] === "m" && l[2] === "length" && r?.[0] === "n") { const x = e(l[1]); return x ? "has" + cap(x) : null; }
        if (/^===?$/.test(op) && l?.[0] === "m" && l[2] === "length" && r?.[0] === "n" && r[1] === 0) { const x = e(l[1]); return x ? "is" + cap(x) + "Empty" : null; }
        return null;
      }
      case "s": {
        if (/^[A-Z][A-Z\d]+(_[A-Z\d]+)+$/.test(s[1])) return camel(s[1]) + "Key";
        if (/^#[\da-f]{3,8}$/i.test(s[1])) return "color";
        if (/(^| )(flex|grid|absolute|relative|text-|bg-|rounded|px-|py-|border|w-|h-|overflow)/.test(s[1])) return "className";
        if (/^https?:/.test(s[1])) return "url";
        return null;
      }
      case "t": return /^(https?:|\/api|\/)/.test(s[1]) || /^\0\/[a-z]/.test(s[1]) ? "url" : /(^| )(flex|absolute|relative|text-|bg-|rounded|px-|py-|border|overflow)/.test(s[1]) ? "className" : null;
      case "new": {
        const c = s[1]?.[0] === "id" ? s[1][2] : s[1]?.[2];
        if (c === "Set" || c === "Map" || c === "WeakMap") { const a = s[2]?.[0]; const x = a && e(a[0] === "id" || a[0] === "m" || a[0] === "call" || a[0] === "or" ? a : null); return x ? (c === "Set" ? singular(x) || x : x) + c : null; }
        if (c === "Promise") return null;
        if (c === "Date") return "date"; if (c === "RegExp") return "pattern"; if (c === "Error") return "error"; if (c === "URLSearchParams") return "searchParams"; if (c === "URL") return "parsedUrl"; if (c === "TextDecoder") return "decoder"; if (c === "TextEncoder") return "encoder"; if (c === "Uint8Array") return "bytes"; if (c === "FileReader") return "reader"; if (c === "Array") return null;
        return c && good(low(c)) ? low(c) : null;
      }
      case "call": {
        const [, c, a = []] = s;
        if (c?.[0] === "id") {
          const f = nameOf(c[1], c[2]);
          if (!f) return null;
          if (f === "useMemo") return a[0]?.[0] === "f" ? e(a[0][2]) : null;
          if (f === "useRef") { const x = e(a[0]); return x ? x + "Ref" : null; }
          if (f === "useContext") { const x = a[0]?.[2]; return x && good(low(x.replace(/Context$/, ""))) ? low(x.replace(/Context$/, "")) : null; }
          if (f === "useState" || f === "useCallback" || f === "useReducer") return null;
          if (f === "useDeferredValue") { const x = e(a[0]); return x ? "deferred" + cap(x) : null; }
          if (/^(String|Number|Boolean|structuredClone|asArray|Array|cloneDeep)$/.test(f)) return e(a[0]);
          if (f === "parseInt" || f === "parseFloat" || f === "encodeURIComponent" || f === "decodeURIComponent") return e(a[0]);
          if (f === "setTimeout") return "timer"; if (f === "setInterval") return "interval"; if (f === "requestAnimationFrame") return "animationFrame"; if (f === "fetch") return "response"; if (f === "uuidv4") return "uuid"; if (f === "createContext") return null;
          return noun(f);
        }
        if (c?.[0] !== "m") return null;
        const o = c[1], m = c[2], g = o?.[0] === "id" && !o[1] ? o[2] : null;
        if (g === "Object") { const x = e(a[0]); if (!x) return null; return m === "keys" ? (singular(x) || x) + "Keys" : m === "values" ? plural(singular(x) || x) : m === "entries" ? (singular(x) || x) + "Entries" : m === "assign" || m === "freeze" ? x : null; }
        if (g === "JSON") { if (m === "parse") { const x = e(a[0]); return x ? "parsed" + cap(x) : "parsed"; } const x = e(a[0]); return x ? x + "JSON" : "json"; }
        if (g === "Array") return m === "from" ? e(a[0]) : null;
        if (g === "Promise") return e(a[0]);
        if (g === "Math" || g === "Number") return null;
        if (g === "Date" && m === "now") return "now";
        if (g === "crypto" && m === "randomUUID") return "uuid";
        if ((m === "getItem" || m === "get" || m === "getPref") && a[0]?.[0] === "s") return camel(a[0][1]);
        if (g === "document" && m === "createElement") return a[0]?.[0] === "s" ? (a[0][1] === "a" ? "link" : HTML[a[0][1]] || a[0][1]) : "element";
        if (SAME.has(m)) return e(o);
        if (m === "trim") { const x = e(o); return x ? "trimmed" + cap(x) : null; }
        if (m === "toLowerCase") { const x = e(o); return x ? "lowercase" + cap(x) : null; }
        if (m === "toUpperCase") return e(o);
        if (m === "filter") { const x = e(o); return x ? (/^(filtered|matching)/.test(x) ? x : "filtered" + cap(x)) : null; }
        if (m === "find" || m === "findLast" || m === "at" || m === "pop" || m === "shift") return singular(e(o));
        if (/^(findIndex|indexOf|findLastIndex|lastIndexOf)$/.test(m)) { const x = singular(e(o)) || e(o); return x ? x + "Index" : null; }
        if (m === "map" || m === "flatMap") { const f = a[0]; if (f?.[0] !== "f" || !f[2]) return null; const r = f[2]; if (r[0] === "o" || r[0] === "jsx") return null; return plural(e(r)); }
        if (m === "split") { const x = e(o); return a[0]?.[1] === "\n" ? "lines" : x ? x + "Parts" : null; }
        if (m === "join" || m === "replace" || m === "replaceAll" || m === "substring" || m === "substr" || m === "padStart") return e(o);
        if (m === "match" || m === "exec") return "match"; if (m === "matchAll") return "matches";
        if (m === "json") return "responseData"; if (m === "text") return "responseText"; if (m === "blob") return "blob"; if (m === "arrayBuffer") return "arrayBuffer"; if (m === "getContext") return "context"; if (m === "getBoundingClientRect") return "bounds"; if (m === "getReader") return "reader"; if (m === "querySelector" || m === "getElementById" || m === "closest") return null; if (m === "toISOString") return "isoDate"; if (m === "getTime") return "timestamp";
        if (m === "keys") { const x = e(o); return x ? (singular(x) || x) + "Keys" : null; } if (m === "values") return plural(singular(e(o)) || e(o)); if (m === "entries") { const x = e(o); return x ? (singular(x) || x) + "Entries" : null; }
        if (m === "get") { const x = e(o); return singular(x); }
        if (m === "includes" || m === "has") { const x = singular(low((e(o) || "").replace(/(Set|Map)$/, "") + (/(Set|Map)$/.test(e(o) || "") ? "s" : ""))); const q = a[0]?.[0] === "s" && /^[a-z][\w-]{2,20}$/i.test(a[0][1]) ? camel(a[0][1]) : null; return q ? "has" + cap(q) : x ? "is" + cap(x) : null; }
        if (m === "some") { const x = singular(e(o)); return x ? "hasMatching" + cap(x) : null; }
        if (m === "every") { const x = e(o); return x ? "all" + cap(x) + "Match" : null; }
        if (/^(startsWith|endsWith|test|push|reduce|add|set|call|apply|bind)$/.test(m)) return null;
        return noun(m);
      }
      default: return null;
    }
  };

  // wrappers: `const save = (...args) => saveChat(...)` names the function it only passes on to
  const wrappedBy = new Map();
  const functionIn = (s) => (s?.[0] === "f" ? s : s?.[0] === "call" && /^(use[A-Z]\w*|debounce|throttle|memo)$/.test(s[1]?.[2] || "") && s[2]?.[0]?.[0] === "f" ? s[2][0] : null);
  for (const v of byId.values()) for (const s of v.from) {
    const f = functionIn(s);
    if (!f) continue;
    v.isFunction = true; v.body = f;
    const c = f[3].length === 1 ? f[3][0] : null;
    if (c?.[1]?.[0] === "id" && c[1][1]) { const k = real(c[1][1]); (wrappedBy.get(k) || wrappedBy.set(k, []).get(k)).push(v.id); }
  }
  const pairs = new Map(); // setter -> state
  for (const f of files) {
    const states = new Map();
    for (const v of f.vars) for (const s of v.from) if (s?.[0] === "nth" && s[1]?.[0] === "call" && /^use(State|LocalStorage\w*|Persistent\w*|SyncedState)$/.test(s[1][1]?.[2] || "")) { let m = states.get(s[1]); if (!m) states.set(s[1], (m = [])); m[s[2]] = v; v.isState = s[2] === 0 ? s[1] : null; }
    for (const [state, setter] of states.values()) if (setter) pairs.set(setter.id, state?.id || null);
  }
  const stateSetter = new Map([...pairs].map(([a, b]) => [b, a]));

  const setterCalls = new Map();
  for (const f of files) for (const c of f.calls) if (pairs.has(c.to) && c.args.length === 1) (setterCalls.get(c.to) || setterCalls.set(c.to, []).get(c.to)).push(c.args[0]);

  const evidence = (v) => {
    const isFn = !!v.isFunction;
    const votes = new Map();
    const handlerLike = isFn || v.from.some((s) => (s?.[0] === "m" && s[1]?.[0] === "param") || (s?.[0] === "call" && /^(use(Callback|EffectEvent|Debounced?\w*)|debounce|throttle)$/.test(s[1]?.[2] || "")));
    const vote = (n, w) => { if (!n) return; n = plain(n).replace(/^typingmindcloud(?=[A-Z])/i, "cloud"); if (POOR.test(n) || (/^handle[A-Z]/.test(n) && !handlerLike)) return; if (good(n)) votes.set(n, (votes.get(n) || 0) + w); };
    const bool = v.from.some((s) => s?.[0] === "bool") || v.isState?.[2]?.[0]?.[0] === "bool";
    const flag = (n) => (!n ? null : /^(is|has|can|should|show|was|did|are|hide|use|enable|allow|needs|include)[A-Z]/.test(n) ? n : null);
    // state and its setter share one name
    if (pairs.has(v.id)) { const s = pairs.get(v.id), n = s && names.get(s); if (n && good(plain(n))) vote("set" + cap(plain(n)), 9); else if (!s) for (const u of v.uses) if (u[0] === "attr" && /^on[A-Z]/.test(u[1])) vote("set" + cap(strip(byTag(u[2]) || "") || u[1].slice(2)), 1); if (s) return votes; }
    const setter = stateSetter.get(v.id);
    if (setter) { const n = names.get(setter); if (/^set[A-Z]/.test(n) && good(low(n.slice(3)))) vote(low(n.slice(3)), 4); for (const a of setterCalls.get(setter) || []) { const x = a?.[0] === "f" ? null : expr(a); if (x && !bool && !/^(inputValue|url|className)$/.test(x)) vote(x, 1); } }
    if (v.isState) { const x = expr(v.isState[2]?.[0]); if (x) vote(x, 1.2); }

    for (const s of v.from) {
      if (!s) continue;
      if (s[0] === "caught") vote("error", 5);
      else if (s[0] === "each") { vote(singular(expr(s[1])), 3); }
      else if (s[0] === "key") vote("key", 2);
      else if (s[0] === "rest") vote("rest", 2);
      else if (s[0] === "held") { const x = expr(s[1]); if (x) vote(x + "Ref", 1.5); }
      else if (s[0] === "param") {
        const [, fnId, i, key] = s;
        if (fnId) {
          const calls = (callsTo.get(real(fnId)) || []).filter((c) => !c.tag);
          const got = new Map();
          for (const c of calls) { const x = expr(c.args[i]); if (x) got.set(x, (got.get(x) || 0) + 1); }
          const all = [...got.values()].reduce((a, b) => a + b, 0);
          for (const [x, n] of got) vote(x, (2 * n) / all);
          const f = byId.get(fnId);
          if (f && !calls.length && f.uses.some((u) => (u[0] === "attr" && /^on[A-Z]/.test(u[1])) || (u[0] === "passed" && u[1]?.[2] === "addEventListener")) && i === 0 && eventLike(v)) vote("event", 4);
        } else if (key) {
          if (/^on[A-Z]/.test(key) && i === 0 && eventLike(v)) vote("event", 4);
          else if (i === 0 && /^on[A-Z]\w+Change$/.test(key)) vote(low(key.slice(2, -6)), 1.2);
          else if (i === 0 && /^set[A-Z]/.test(key)) vote(low(key.slice(3)), 2);
        }
      } else if (s[0] === "arg") {
        const [, c, at, i, first] = s;
        if (c?.[0] === "m") {
          const m = c[2];
          if (EACH.has(m) && at === 0) { if (i === 0) { vote(singular(expr(c[1])), 3); if (c[1]?.[0] === "call" && c[1][1]?.[2] === "keys") vote("key", 2); } else if (i === 1) vote("index", 3); }
          else if (m === "reduce" && at === 0) { if (i === 0) vote("accumulator", 2); else if (i === 1) vote(singular(expr(c[1])), 3); else vote("index", 2); }
          else if (/^(sort|toSorted)$/.test(m)) { const n = i === 0 ? "a" : "b"; votes.set(n === "a" ? "first" : "second", 2); }
          else if (m === "then" && i === 0 && at === 0) vote(expr(c[1]), 2);
          else if (m === "catch" || (m === "then" && at === 1)) vote("error", 4);
          else if (m === "addEventListener") vote("event", 4);
          else if (/^replace(All)?$/.test(m) && i === 0) vote("match", 2);
          else if (m === "from" && i === 1) vote("index", 3);
          else if ((m === "on" || m === "once") && i === 0 && first?.[0] === "s") vote(/error/i.test(first[1]) ? "error" : camel(first[1]) + "Event", 2);
        } else if (c?.[0] === "id") {
          const f = nameOf(c[1], c[2]) || "";
          if (/^set[A-Z]/.test(f) && i === 0 && good(low(f.slice(3)))) vote("previous" + f.slice(3), 2.5);
          if (f === "Promise") vote(i === 0 ? "resolve" : "reject", 4);
          if (f === "forwardRef") vote(i === 0 ? "props" : "ref", 3);
          if (f === "useSubscription" || f === "useEventListener") vote("event", 1);
        }
      } else if (!functionIn(s)) {
        let x = expr(s);
        if (x && isFn) x = null;
        const direct = s[0] === "m" && s[2] && s[2] !== "current" && !SHORT.has(s[2]);
        vote(x, direct ? 3 : 2);
      }
    }
    // functions: what they do, and what they are plugged into
    if (isFn) {
      for (const g of new Set(wrappedBy.get(v.id) || [])) { const n = plain(names.get(g)); if (good(n)) vote(/^handle[A-Z]/.test(n) && n.length > 9 ? low(n.slice(6)) : n, 2.5); }
      const f = v.body;
      if (f) {
        const r = f[2];
        if (r?.[0] === "jsx" && r[1]) vote("render" + cap(strip(r[1])), 2);
        else if (r && !(f[3].length === 1 && r[0] === "call" && !expr(r))) { const x = expr(r); if (x) { if (flag(x)) vote(x, 2); else if (r[0] !== "id" || f[1].length === 0) vote("get" + cap(x.replace(/^(filtered|parsed)(?=[A-Z])/, "")), 1.6); } }
        const did = f[3].map((c) => { const k = c[1]; if (k?.[0] === "id") { const n = plain(nameOf(k[1], k[2]) || ""); return good(n) || /^[a-z]+$/.test(n) ? n : null; } if (k?.[0] === "m") { const m = k[2]; const o = expr(k[1]); return m && (m.length > 6 && /[A-Z]/.test(m) ? m : o && /^(open|close|add|remove|delete|update|clear|reset|save|load|start|stop|cancel|abort|toggle|show|hide|submit|reload|refresh|play|pause|focus|select)$/.test(m) ? m + cap(o) : null); } return null; }).filter((n) => n && !/^(alert|fetch|setTimeout|require|isNaN|clearTimeout|confirm|catch|then|stopPropagation|preventDefault|requestAnimationFrame|encodeURIComponent|String|asArray)$/.test(n));
        if (did.length === 1) { const n = did[0]; if (/^set[A-Z]/.test(n)) vote("update" + n.slice(3), 1.4); else if (!/^(is|has|use)[A-Z]/.test(n) && good(n)) vote("handle" + cap(n.replace(/^(handle|on)(?=[A-Z])/, "")), 1.3); }
        else if (did.length > 1) { const n = did.find((x) => !/^(set|is|has)[A-Z]/.test(x) && good(x)); if (n) vote("handle" + cap(n.replace(/^(handle|on)(?=[A-Z])/, "")), 1.1); }
      }
    }
    for (const u of v.uses) {
      if (u[0] === "attr") {
        const [, k, tagId, label, not] = u;
        if (isMinifiedKey(k)) continue;
        const tag = strip(byTag(tagId) || ""), component = /^[A-Z]/.test(tag);
        if (/^on[A-Z]/.test(k)) {
          if (!isFn && !v.from.some((s) => s?.[0] === "m")) { if (k.length > 8 && component) vote(k, 1); continue; }
          const l = pascalLabel(label);
          if (/^on(Click|Press|Confirm|Submit)$/.test(k)) { if (l) vote("handle" + l, 3); else if (component && !/^(Button|ActionButton|Stack|ContainerBox|IconButton)/.test(tag)) vote("handle" + tag + k.slice(2), 1.5); else vote("handle" + k.slice(2), 1); }
          else if (k.length > 8 && !/^on(KeyDown|KeyUp|Mouse\w+|Change|Pointer\w+|OpenChange|ValueChange|Double\w+|Checked\w+|Drag\w*|Touch\w+)$/.test(k)) vote("handle" + k.slice(2), 2.5);
          else vote("handle" + (component && !/^(Button|Stack|ContainerBox|Input|Select|Textarea)$/.test(tag) ? tag : "") + k.slice(2), 1.4);
        } else if (k === "className") vote((component ? low(tag) : HTML[tag] || tag) + "ClassName", 1.6);
        else if (k === "ref") vote((component ? low(tag) : HTML[tag] || tag) + "Ref", 2.5);
        else if (/^(open|isOpen|visible|show|isVisible)$/.test(k)) vote("is" + (component ? tag : "") + "Open", not ? 0 : 2.5);
        else if (/^(disabled|isDisabled|loading|isLoading|checked|selected|active)$/.test(k)) { const w = k.replace(/^is/, ""); if (!not && (bool || v.isState)) vote("is" + cap(low(w)), 1.6); }
        else if (/^(key|children|value|style|as|width|height|id|type|name|size|variant|data|content|text|label|title|d|items|item|options|state|x|y|defaultValue)$/.test(k)) { if (component && !SOFT.test(k) && !/^(key|as|variant|size|x|y|d|data|value|children)$/.test(k)) vote(low(k), 0.9); else if (k === "style") vote("style", 1.5); }
        else if (bool && !/^(is|has|can|should|show|allow|enable|use|hide|dis)/.test(k)) vote("is" + cap(k), 1.2);
        else if (!/-/.test(k)) vote(low(k), 2);
      } else if (u[0] === "key") { const k = u[1]; if (isGenericKey(k) || SOFT.test(k)) continue; vote(low(k), SHORT.has(k) ? 0.8 : 2); }
      else if (u[0] === "set") { if (!SHORT.has(u[1]) && u[1] !== "current" && !/^on[a-z]+$/.test(u[1])) vote(low(u[1]), 1.5); }
      else if (u[0] === "shows") { const [, tag, label] = u; if (bool) { const l = pascalLabel(label), g = strip(tag); vote("show" + (/^[A-Z]/.test(g) && !/^(Button|Text|Stack|ContainerBox|Trans|Fragment)/.test(g) ? g : l || ""), 1.3); } }
      else if (u[0] === "compare") { const o = u[1]; if (o?.[0] === "m" && (o[2] === "id" || o[2] === "uuid" || !SHORT.has(o[2])) && o[2] !== "length" && !isFn) vote(expr(o), 1.6); else if (o?.[0] === "id") vote(expr(o), 0.4); }
      else if (u[0] === "returned") { const n = noun(nameOf(u[1], "") || ""); if (n && !isFn) vote(n, 1.4); }
      else if (u[0] === "passed") {
        const [, c, i] = u;
        if (c?.[0] === "id") {
          const f = plain(nameOf(c[1], c[2]) || "");
          if (/^set[A-Z]/.test(f) && i === 0) { const x = low(f.slice(3)); if (good(x) && !isFn) vote(/^(is|show|has)/.test(x) || v.isState ? null : x, 1.4); }
          const fv = c[1] && byId.get(real(c[1])); const pid = fv?.params?.[i];
          if (pid) { const n = plain(names.get(pid) || ""); if (good(n) && n !== "event") vote(n, 1.8); }
          if (f === "clearTimeout") vote("timer", 3); if (f === "clearInterval") vote("interval", 3); if (f === "fetch" && i === 0) vote("url", 2); if (f === "URL" && i === 0) vote("url", 1.5);
        } else if (c?.[0] === "m") {
          const m = c[2], g = c[1]?.[0] === "id" && !c[1][1] ? c[1][2] : null;
          if (g === "JSON" && m === "parse") vote("json", 1.2);
          else if ((m === "push" || m === "add" || m === "unshift" || m === "includes" || m === "has") && !isFn) { const x = expr(c[1]); vote(singular((x || "").replace(/Set$/, "") + (/Set$/.test(x || "") ? "s" : "")), 1.5); }
          else if (/^(add|remove)EventListener$/.test(m) && i === 1) vote("handleEvent", 0.5);
          else if (/^set[A-Z]\w{3,}/.test(m) && i === 0) vote(low(m.slice(3)), 1.4);
          else if (g === "URL" && m === "revokeObjectURL") vote("objectURL", 2);
        }
      }
    }
    for (const k of keysOfLocal.get(v.id) || []) { const n = keyNames.get(k); if (good(plain(n))) vote(n, 3); }
    for (const k of keysOfValue.get(v.id) || []) { const n = keyNames.get(k); if (good(plain(n))) vote(n, 1.5); }
    if (!isFn) { const x = byProps(v); if (x) vote(...x); }
    if (eventLike(v) && !votes.size) vote("event", 1.5);
    return votes;
  };
  const eventLike = (v) => Object.keys(v.props).some((p) => /^(target|currentTarget|clipboardData|dataTransfer|nativeEvent|\(\)(preventDefault|stopPropagation|stopImmediatePropagation))$/.test(p)) || (v.props.key && (v.props.shiftKey || v.props.ctrlKey || v.props.metaKey));
  const byTag = (tag) => (byId.has(real(tag)) || names.has(tag) ? nameOf(tag, tag) : /:\d+$/.test(tag) ? "" : tag);

  // hand-made names win
  for (const [file, table] of Object.entries(fixed)) for (const [k, to] of Object.entries(table)) {
    const [name, nth = "1"] = k.split("#");
    const v = files.find((f) => f.file === file)?.vars.filter((x) => x.name === name && !link.has(x.id) && x.kind !== "module").sort((a, b) => a.id.split(":").pop() - b.id.split(":").pop())[nth - 1];
    if (!v) throw new Error(`names table: no ${k} in ${file}`);
    names.set(v.id, to); settled.add(v.id); changed.set(v.id, to);
  }
  const wanted = [...byId.values()].filter((v) => !link.has(v.id) && v.kind !== "module" && !settled.has(v.id) && !v.readOnly);
  const pick = (votes) => [...votes].sort((a, b) => b[1] - a[1] || b[0].length - a[0].length || (a[0] < b[0] ? -1 : 1))[0];
  for (const limit of [2.5, 2.5, 2.5, 2, 2, 2, 1.5, 1.5, 1.5, 1.5, 1.2, 1.2, 1.2, 1, 1, 1, 0.8, 0.8, 0.8]) {
    for (const v of wanted) {
      if (settled.has(v.id)) continue;
      const hard = isGeneric(v.name) || isBadExport(v.name), soft = SOFT.test(v.name);
      if (!hard && !soft) continue;
      if (isExported.has(v.id) && !hard) continue;
      const best = pick(evidence(v));
      if (!best || best[1] < (soft ? Math.max(limit, 2.4) : limit)) continue;
      let n = best[0];
      if (n.length > 32) continue;
      if (v.tag) { n = cap(n); } else if (/^[A-Z]/.test(n)) n = low(n);
      if (!good(n)) continue;
      settled.add(v.id); names.set(v.id, n); changed.set(v.id, n);
    }
    for (const [k, v] of keys) {
      if (!isGenericKey(v.key) || changed.has(k)) continue;
      const votes = new Map();
      for (const l of v.locals) { const n = l && plain(names.get(l) || ""); if (good(n)) votes.set(n, (votes.get(n) || 0) + 2); }
      for (const g of v.given) { const n = expr(g); if (n) votes.set(n, (votes.get(n) || 0) + 2 / v.given.length); }
      const best = pick(votes);
      if (!best || best[1] < Math.min(limit, 1.2)) continue;
      changed.set(k, best[0]); keyNames.set(k, best[0]);
    }
    known = learn();
  }
  // A minified prop nobody could name takes the name its component already uses for it.
  for (const [k, v] of keys) if (isMinifiedKey(v.key) && !changed.has(k)) { const n = v.locals[0] && names.get(v.locals[0]); if (n && !isMinifiedKey(n) && !RESERVED.has(n)) changed.set(k, n); }
  // keys of one object stay different from each other
  const taken = new Map();
  for (const [k, v] of keys) { const o = `${v.side}|${v.fn}`; if (!taken.has(o)) taken.set(o, new Set()); if (!changed.has(k)) taken.get(o).add(v.key); }
  for (const [k, v] of keys) if (changed.has(k)) { const set = taken.get(`${v.side}|${v.fn}`); let n = changed.get(k), i = 2; while (set.has(n)) n = changed.get(k) + i++; set.add(n); keyNames.set(k, n); changed.set(k, n); }
  const through = (whole, key) => (readThrough.has(whole) ? `R|${readThrough.get(whole)}|${key}` : null);
  return { through, names, changed, keys, keyNames, link, byId, isExported, callsTo, real };
}
