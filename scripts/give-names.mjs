// Naming pass: gives every variable that still carries a stand-in name (`value3`, `callback`, `flag2`) the name
// its use suggests, and gives minified props (`<X eL={..}>`) the word both sides already use for them.
//
//   names-read.mjs   what each variable is made from and where it is used
//   names-guess.mjs  turns that into names; scripts/hand-names.json holds the ones chosen by reading the code
//   this file        writes the names into the source, then proves nothing but names changed
//
// Edits are made at identifier positions in the text, so formatting and comments stay as they are.
//
//   node scripts/give-names.mjs <modules dir> [pages dir]
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parseFile, traverse, bindingAt, readNames } from "./names-read.mjs";
import { guessNames, isGeneric, RESERVED } from "./names-guess.mjs";

const KEEP_DIGITS = /^(base64|sha\d+|utf\d+|oauth2|h\d|md5|pbkdf2|latin1|es\d+|v\d+)$|(64|256|128|512|\D[xX]\d|V\d)$/i;
const baseOf = (file) => path.posix.basename(file).replace(/\.jsx?$/, "");
const UI_NOUN_VIEW = /^(\w*[a-z](?:Button|Buttons|Dialog|Modal|Panel|Link|Links|Item|Items|Badge|Select|Selector|Toggle|Switch|Checkbox|Input|Form|List|Table|Row|Banner|Section|Header|Footer|Container|Screen|Popover|Tooltip|Switcher|Skeleton|Textarea|Alert|Avatar|Image|Captcha|Menu|Icon|Icons|Card|Cards|Tabs|Bar|Toolbar|Field|Fields|Label|Title|Spinner|Loader|Settings|Editor|Picker|Preview))View\d*$/;
const MADE_UP_FILE = /(callback|handler|helper|part|text|items|options|value|record|number|set|UUID|Type|File|Controller)\d*$|\D\d$/;
const isId = (n) => /^[A-Za-z_$][\w$]*$/.test(n);

export function giveNames(sources, { english = {}, fixed = {}, usedOutside = [], components = {}, moves = {} } = {}) {
  const files = [...sources.keys()].sort().map((f) => readNames(f, sources.get(f), english));
  const byFile = new Map(files.map((f) => [f.file, f]));
  const at = (from, source) => byFile.get(path.posix.join(path.posix.dirname(from), source));
  const resolve = (from, source, name, depth = 0) => {
    if (!source.startsWith(".") || depth > 8) return null;
    const f = at(from, source);
    if (!f) return null;
    if (name === "*") return Object.values(f.exports);
    if (f.exports[name]) return f.exports[name];
    for (const i of f.imports) {
      if (i.local) continue;
      if (i.name === "*" || i.as === name) { const x = resolve(f.file, i.source, i.name === "*" ? name : i.name, depth + 1); if (x) return x; }
    }
    return null;
  };
  const outside = new Set(usedOutside.map(([file, name]) => byFile.get(file) && resolve("x.js", `./${file}`, name)).filter(Boolean));
  for (const f of files) for (const i of f.imports) if (i.name === "*" && i.local) for (const x of resolve(f.file, i.source, "*") || []) outside.add(x);
  for (const f of files) for (const v of f.vars) if (outside.has(v.id)) { v.fixedKeys = true; v.readOnly = true; }
  // `EntityView` -> `UsageLimitEntityRow` (by hand) and `SaveButtonView` -> `SaveButton` (always)
  const spoken = new Set(files.flatMap((f) => [baseOf(f.file), ...Object.keys(f.exports), ...f.vars.filter((v) => v.top).map((v) => v.name)]).map((n) => n.toLowerCase()));
  const byHand = Object.fromEntries(Object.entries(fixed).map(([file, t]) => [file, { ...t }]));
  for (const f of files) {
    const base = baseOf(f.file), id = f.exports[base];
    if (!id || outside.has(id) || !id.startsWith(`${f.file}:`)) { if (components[f.file]) throw new Error(`hand-names: ${f.file} has no component of its own name`); continue; }
    let to = components[f.file];
    if (!to) {
      const m = UI_NOUN_VIEW.exec(base);
      if (!m || spoken.has(m[1].toLowerCase())) continue;
      to = m[1]; spoken.add(to.toLowerCase());
    }
    (byHand[f.file] ||= {})[base] = to;
  }
  const guess = guessNames(files, resolve, byHand);
  const { changed, byId, link, keyNames } = guess;
  const real = (id) => link.get(id) || id;

  // names each file will end up with
  const final = new Map(); // variable id -> name in its own file
  const infos = new Map();
  const taken = (info, b, name) => {
    // would `name` be caught by, or catch, something else?
    if (info.globals.has(name) || RESERVED.has(name)) return true;
    const own = b.scope.uid;
    const nameNow = (x) => final.get(info.id(x)) ?? x.identifier.name;
    for (const other of info.byScope.get(own) || []) if (other !== b && nameNow(other) === name) return true;
    for (const chain of info.refs.get(b) || []) for (const uid of chain) { if (uid === own) break; for (const other of info.byScope.get(uid) || []) if (nameNow(other) === name) return true; }
    for (const uid of info.above.get(own)) for (const other of info.byScope.get(uid) || []) if (nameNow(other) === name && (info.refs.get(other) || []).some((chain) => chain.includes(own))) return true;
    return false;
  };
  const give = (info, b, want, suffix = true) => {
    const old = b.identifier.name;
    for (let i = 1; i < 30; i++) {
      const n = i === 1 ? want : want + i;
      if (n === old) return;
      if (!taken(info, b, n)) { final.set(info.id(b), n); return; }
      if (!suffix) return;
    }
  };
  for (const f of files) {
    const ast = parseFile(sources.get(f.file));
    const info = { file: f.file, globals: new Set(), byScope: new Map(), refs: new Map(), above: new Map(), bindings: new Map(), places: [], id: (b) => `${f.file}:${b.identifier.start}` };
    const chainOf = (scope) => { const c = []; for (let s = scope; s; s = s.parent) c.push(s.uid); return c; };
    const add = (b) => { if (info.bindings.has(b.identifier.start)) return info.bindings.get(b.identifier.start); info.bindings.set(b.identifier.start, b); const u = b.scope.uid; if (!info.byScope.has(u)) info.byScope.set(u, []); info.byScope.get(u).push(b); info.above.set(u, chainOf(b.scope.parent)); info.refs.set(b, []); return b; };
    traverse(ast, {
      Scope(p) { for (const b of Object.values(p.scope.bindings)) add(b); },
      "Identifier|JSXIdentifier"(p) {
        let b = bindingAt(p);
        if (b === undefined) info.globals.add(p.node.name);
        if (!b) return;
        b = add(b);
        info.refs.get(b).push(chainOf(p.scope));
        info.places.push([p.node.start, p.node.end, b.identifier.start]);
      },
    });
    infos.set(f.file, info);
  }
  const exportedAs = new Map(); // variable id -> exported name equal to its own
  for (const f of files) for (const [name, id] of Object.entries(f.exports)) if (byId.get(id)?.name === name) exportedAs.set(id, name);
  // exported names first, everybody else follows them
  for (const wanted of [(id) => exportedAs.has(id), (id) => !exportedAs.has(id)])
    for (const f of files) {
      const info = infos.get(f.file);
      for (const b of [...info.bindings.values()].sort((a, c) => a.identifier.start - c.identifier.start)) {
        const id = info.id(b);
        if (!wanted(id) || outside.has(id)) continue;
        const v = byId.get(id);
        if (link.has(id)) {
          const target = byId.get(link.get(id)), now = final.get(target.id);
          if (now && (b.identifier.name === target.name || isGeneric(b.identifier.name))) give(info, b, now);
        } else if (changed.has(id)) give(info, b, changed.get(id));
      }
    }
  // `siteLocale2` only needs its digit where another `siteLocale` is in the way
  for (const f of files) {
    const info = infos.get(f.file);
    for (const b of info.bindings.values()) {
      const id = info.id(b), n = final.get(id) ?? b.identifier.name, short = n.replace(/\d+$/, "");
      if (short === n || KEEP_DIGITS.test(n) || !isId(short) || short.length < 3 || isGeneric(n) || isGeneric(short) || exportedAs.has(id) || outside.has(id) || (b.kind === "module" && !link.has(id))) continue;
      if (b.kind === "module") { const t = byId.get(link.get(id)); if ((final.get(t.id) ?? t.name) !== short) continue; }
      give(info, b, short, false);
    }
  }

  // write them down
  const out = new Map(), problems = [];
  const nameOfExport = (from, source, name) => {
    const id = resolve(from, source, name);
    return id && exportedAs.get(id) === name && final.has(id) ? final.get(id) : name;
  };
  // a file carries the name of what it exports
  moves = { ...moves };
  const inFolder = new Set(files.map((f) => (moves[f.file] || f.file).toLowerCase()));
  const usedFiles = new Set(usedOutside.map(([file]) => file));
  for (const f of files) {
    if (moves[f.file] || usedFiles.has(f.file) || /(^|\/)index\.jsx?$/.test(f.file)) continue;
    const base = baseOf(f.file), names = Object.keys(f.exports);
    const from = f.exports[base] ? base : names.length === 1 && names[0] !== "default" && (isGeneric(base) || MADE_UP_FILE.test(base)) ? names[0] : null;
    if (!from) continue;
    const id = f.exports[from], now = exportedAs.get(id) === from && final.has(id) ? final.get(id) : from;
    const to = path.posix.join(path.posix.dirname(f.file), now + path.extname(f.file));
    if (now === base || inFolder.has(to.toLowerCase())) continue;
    inFolder.delete(f.file.toLowerCase()); inFolder.add(to.toLowerCase());
    moves[f.file] = to;
  }
  const moved = (file) => moves[file] || file;
  const newSource = (from, source) => {
    const f = source.startsWith(".") && at(from, source);
    if (!f || (moved(f.file) === f.file && moved(from) === from)) return source;
    const r = path.posix.relative(path.posix.dirname(moved(from)), moved(f.file));
    return r.startsWith(".") ? r : `./${r}`;
  };
  const allowed = new Map();
  for (const f of files) {
    const code = sources.get(f.file), info = infos.get(f.file), edits = [], keyAt = new Map();
    for (const [side, owner, key, start] of f.sites) {
      const k = side === "W" ? guess.through?.(owner, key) : `${side}|${real(owner)}|${key}`;
      const to = k && changed.has(k) && guess.keys.has(k) ? keyNames.get(k) : null;
      if (to && to !== key) keyAt.set(start, to);
    }
    const nameAt = new Map();
    for (const [start, , decl] of info.places) { const n = final.get(`${f.file}:${decl}`); if (n) nameAt.set(start, n); }
    const ast = parseFile(code), done = new Set();
    const put = (node, text) => { done.add(node.start); if (code.slice(node.start, node.end) !== text) edits.push([node.start, node.end, text]); };
    const keyText = (n) => (isId(n) ? n : JSON.stringify(n));
    traverse(ast, {
      ImportSpecifier(p) {
        const { imported, local } = p.node, was = imported.name || imported.value;
        const now = nameOfExport(f.file, p.parent.source.value, was), mine = nameAt.get(local.start) || local.name;
        put(p.node, now === mine ? now : `${now} as ${mine}`); done.add(local.start); done.add(imported.start);
      },
      ExportSpecifier(p) {
        const { exported, local } = p.node, source = p.parent.source?.value, out = exported.name || exported.value;
        const from = source ? nameOfExport(f.file, source, local.name) : nameAt.get(local.start) || local.name;
        const id = source ? resolve(f.file, source, local.name) : f.exports[out];
        const to = source ? (out === local.name ? from : out) : exportedAs.get(id) === out && final.has(id) ? final.get(id) : out;
        put(p.node, from === to ? from : `${from} as ${to}`); done.add(local.start); done.add(exported.start);
      },
      "ImportDeclaration|ExportNamedDeclaration|ExportAllDeclaration"(p) { const s = p.node.source; if (s) { const n = newSource(f.file, s.value); if (n !== s.value) put(s, JSON.stringify(n)); } },
      CallExpression(p) { const s = p.node.arguments[0]; if (p.node.callee.type === "Import" && s?.type === "StringLiteral") { const n = newSource(f.file, s.value); if (n !== s.value) put(s, JSON.stringify(n)); } },
      ObjectProperty(p) {
        const n = p.node;
        if (n.computed) return;
        const left = n.value.type === "AssignmentPattern" && p.parentPath.isObjectPattern() ? n.value.left : n.value;
        const oldKey = n.key.name ?? n.key.value, key = keyAt.get(n.key.start) ?? oldKey;
        if (left.type !== "Identifier") { if (key !== oldKey) put(n.key, keyText(key)); else done.add(n.key.start); return; }
        const value = nameAt.get(left.start) || left.name;
        if (!n.shorthand && key === oldKey && value === left.name && key !== value) return;
        const text = key === value ? value : `${typeof key === "string" ? keyText(key) : key}: ${value}`;
        if (n.shorthand) { put(left, text); done.add(n.key.start); }
        else { if (code.slice(n.start, left.end) !== text) edits.push([n.start, left.end, text]); done.add(left.start); done.add(n.key.start); }
      },
    });
    for (const [start, end] of info.places) if (!done.has(start) && nameAt.has(start)) edits.push([start, end, nameAt.get(start)]);
    for (const [, , , start, end] of f.sites) if (!done.has(start) && keyAt.has(start)) { done.add(start); edits.push([start, end, keyText(keyAt.get(start))]); }
    edits.sort((a, b) => b[0] - a[0] || b[1] - a[1]);
    let text = code, limit = Infinity;
    for (const [s, e, x] of edits) { if (e > limit) problems.push(`${f.file}: edits overlap at ${s}`); limit = s; text = text.slice(0, s) + x + text.slice(e); }
    out.set(moved(f.file), text);
    allowed.set(f.file, new Set([...keyAt.values()]));
  }
  if (problems.length) throw new Error(problems.slice(0, 5).join("\n"));
  const left = [...byId.values()].filter((v) => !link.has(v.id) && isGeneric(final.get(v.id) ?? v.name)).map((v) => v.id);
  return { files: out, stats: { renamed: final.size, keys: [...changed.keys()].filter((k) => guess.keys.has(k)).length, stillGeneric: left.length }, left, final, byId, moved, renamedKeys: allowed };
}

// Same tree, same variables: walk both versions side by side and pair up the variables they declare.
export function sameButNames(before, after, renamedKeys = new Set()) {
  const list = (code) => {
    const ast = parseFile(code), seen = [];
    traverse(ast, {
      enter(p) {
        const n = p.node;
        if (n.type === "Identifier" || n.type === "JSXIdentifier") {
          const b = bindingAt(p);
          if (p.parent.type === "ImportSpecifier" || p.parent.type === "ExportSpecifier") { if (b && p.key === "local") seen.push(["v", b.identifier.start]); return; }
          seen.push(b ? ["v", b.identifier.start] : [b === undefined ? "g" : "k", n.name]);
        } else if (n.type === "ObjectProperty" && n.shorthand) seen.push(["ObjectProperty"]);
        else if (n.type === "StringLiteral") seen.push(["s", /(Import|Export)\w*Declaration/.test(p.parent.type) || p.parent.callee?.type === "Import" ? "" : n.value]);
        else seen.push([n.type, n.operator ?? (n.type === "NumericLiteral" ? n.value : n.type === "TemplateElement" ? n.value.raw : undefined)]);
      },
    });
    return seen;
  };
  const a = list(before), b = list(after);
  if (a.length !== b.length) return `${a.length} parts became ${b.length}`;
  const there = new Map(), back = new Map();
  for (let i = 0; i < a.length; i++) {
    const [ka, va] = a[i], [kb, vb] = b[i];
    if (ka !== kb && !(ka === "s" && kb === "k") ) return `part ${i}: ${ka} ${va} became ${kb} ${vb}`;
    if (ka === "v") { if ((there.get(va) ?? vb) !== vb || (back.get(vb) ?? va) !== va) return `part ${i}: a variable now means another one`; there.set(va, vb); back.set(vb, va); }
    else if (va !== vb && !(ka !== "g" && renamedKeys.has(vb))) return `part ${i}: ${ka} ${va} became ${vb}`;
  }
  return null;
}

/**
 * Keys that travel between the parts of one split component (`composer.value26`) carry the numbers the splitter gave
 * them. scripts/hand-names.json `keys` lists, per group of files (a path prefix), what each one is. A key is renamed in
 * the whole group or not at all: a file next to the group that uses it, or a new name that is already a key there, stops the run.
 */
export function renameGroupKeys(sources, groups, { views, apart = [] } = {}) {
  const out = new Map(sources);
  // Components under `views` only take props of their own, so a prop there is not a key of the group (renameProps names those).
  // Files in `apart` touch the group but use the same made-up names for things of their own.
  const tagsFrom = (file, code, own) => new Set([...code.matchAll(/import \{([^}]+)\} from "(\.[^"]+)"/g)].filter((m) => own(path.posix.join(path.posix.dirname(file), m[2]))).flatMap((m) => m[1].split(",").map((x) => x.trim().split(" as ").pop())));
  const viewTags = (file, code) => tagsFrom(file, code, (from) => (views && from.startsWith(views)) || apart.includes(from));
  const keysOf = (code, visit, tags = new Set()) => traverse(parseFile(code), {
    ObjectProperty: (p) => void (!p.node.computed && p.node.key.type === "Identifier" && visit(p.node.key, p.node.shorthand, p.node.value)),
    ObjectMethod: (p) => void (!p.node.computed && p.node.key.type === "Identifier" && visit(p.node.key)),
    MemberExpression: (p) => void (!p.node.computed && visit(p.node.property)),
    OptionalMemberExpression: (p) => void (!p.node.computed && visit(p.node.property)),
    JSXAttribute: (p) => void (p.node.name.type === "JSXIdentifier" && !tags.has(p.parent.name.name) && visit(p.node.name)),
  });
  const importsOf = (file, code) => [...code.matchAll(/from "(\.[^"]+)"/g)].map((m) => path.posix.join(path.posix.dirname(file), m[1]));
  for (const [prefix, table] of Object.entries(groups)) {
    const inside = [...sources.keys()].filter((f) => f.startsWith(prefix) && !(views && f.startsWith(views)));
    const taken = new Set(Object.values(table)), problems = new Set();
    if (taken.size !== Object.keys(table).length) throw new Error(`give-names: ${prefix}: two keys get one name`);
    const near = new Set(inside.flatMap((f) => importsOf(f, sources.get(f))));
    for (const [f, code] of sources) if (!f.startsWith(prefix) && importsOf(f, code).some((x) => x.startsWith(prefix))) near.add(f);
    for (const f of near) if (!f.startsWith(prefix) && sources.has(f)) {
      const complain = (key) => { if (Object.hasOwn(table, key.name)) problems.add(`${f} uses the key ${key.name}`); };
      if (!apart.includes(f)) { keysOf(sources.get(f), complain); continue; }
      const tags = tagsFrom(f, sources.get(f), (from) => from.startsWith(prefix));
      traverse(parseFile(sources.get(f)), { JSXOpeningElement: (p) => { if (tags.has(p.node.name.name)) for (const a of p.node.attributes) if (a.name) complain(a.name); } });
    }
    for (const f of inside) {
      const code = out.get(f), edits = [];
      keysOf(code, (key, shorthand, value) => {
        if (taken.has(key.name)) problems.add(`${f} already has a key ${key.name}`);
        if (Object.hasOwn(table, key.name)) edits.push([key.start, key.end, shorthand ? `${table[key.name]}: ${key.name}` : table[key.name]]);
      }, viewTags(f, code));
      out.set(f, edits.sort((a, b) => b[0] - a[0]).reduce((text, [from, to, name]) => text.slice(0, from) + name + text.slice(to), code));
    }
    if (problems.size) throw new Error(`give-names: keys of ${prefix}: ${[...problems].join("; ")}`);
  }
  return out;
}

/**
 * A prop the minifier renamed (`W10={flag2}`) is one name in two files. scripts/hand-names.json `props` says, per
 * component file, what each one is; the component and every place that renders it are renamed together, along with a
 * made-up local on either side when the new name is free there. Anything unclear stops the run.
 */
export function renameProps(sources, table) {
  const out = new Map(sources), used = new Map(), problems = [];
  const made = (n) => isGeneric(n) || /^(set)?(Flag|flag|Text|text|Items|items|State|state|Value|value|Callback|callback|Count|count)\d*$/.test(n) || /^is[A-Z]$/.test(n);
  const read = (code) => {
    const ids = [], names = new Set(), tags = [], patterns = [];
    traverse(parseFile(code), {
      Function: (p) => { const q = p.node.params[0], o = q?.type === "AssignmentPattern" ? q.left : q; if (o?.type === "ObjectPattern") patterns.push(o); },
      JSXOpeningElement: (p) => void tags.push(p.node),
      enter(p) {
        if (p.node.type !== "Identifier" && p.node.type !== "JSXIdentifier") return;
        const b = bindingAt(p);
        if (b === undefined || b) names.add(p.node.name);
        if (b) ids.push([p, b]);
      },
    });
    return { ids, names, tags, patterns };
  };
  const refEdits = ({ ids }, binding, name, skip) => {
    const edits = new Map();
    for (const [p, b] of ids) if (b === binding && p.node.start !== skip) {
      const own = p.parent.type === "AssignmentPattern" && p.key === "left" ? p.parentPath : p;
      const prop = own.parent.type === "ObjectProperty" ? own.parent : null, short = prop?.shorthand;
      const same = prop && !short && !prop.computed && own.key === "value" && prop.key.name === name; // `label: text` closes up to `label`
      edits.set(p.node.start, [same ? prop.start : p.node.start, p.node.end, short ? `${p.node.name}: ${name}` : name]);
    }
    return [...edits.values()];
  };
  const apply = (file, edits, name) => {
    let code = out.get(file);
    for (const [a, b, text] of edits.sort((x, y) => y[0] - x[0])) code = code.slice(0, a) + text + code.slice(b);
    out.set(file, code);
    if (!used.has(file)) used.set(file, new Set());
    used.get(file).add(name);
  };
  for (const [child, renames] of Object.entries(table)) {
    if (!out.has(child)) { problems.push(`${child}: no such file`); continue; }
    const parents = [];
    for (const [f, code] of out) for (const n of code.includes(baseOf(child)) ? parseFile(code).program.body : []) {
      if (!n.source?.value.startsWith(".") || path.posix.join(path.posix.dirname(f), n.source.value) !== child) continue;
      if (n.type !== "ImportDeclaration") problems.push(`${child}: passed on by ${f}`);
      else parents.push([f, n.specifiers.map((s) => s.local.name)]);
    }
    for (const [key, name] of Object.entries(renames)) {
      const at = `${child}: ${key}`, src = read(out.get(child));
      const propsOf = (o) => o.properties.filter((x) => x.type === "ObjectProperty" && !x.computed);
      const owners = src.patterns.filter((o) => propsOf(o).some((x) => x.key.name === key));
      if (owners.length !== 1) { problems.push(`${at}: ${owners.length} functions take it`); continue; }
      if (propsOf(owners[0]).some((x) => x.key.name === name) || owners[0].properties.some((x) => x.type === "RestElement")) { problems.push(`${at}: ${name} is taken`); continue; }
      const prop = propsOf(owners[0]).find((x) => x.key.name === key);
      const local = prop.value.type === "AssignmentPattern" ? prop.value.left : prop.value;
      if (local.type !== "Identifier") { problems.push(`${at}: taken apart in place`); continue; }
      const free = local.name === name || !src.names.has(name);
      const binding = src.ids.find(([p]) => p.node.start === local.start && p.node.end === local.end)[1];
      const edits = [[prop.start, local.end, free ? name : `${name}: ${local.name}`], ...(free ? refEdits(src, binding, name, local.start) : [])];
      const bad = parents.flatMap(([f, locals]) => {
        const r = read(out.get(f)), own = r.tags.filter((x) => locals.includes(x.name.name));
        const mentions = r.ids.filter(([p]) => locals.includes(p.node.name) && !/^JSX/.test(p.parent.type) && !/^Import/.test(p.parent.type));
        return own.some((x) => x.attributes.some((a) => a.type === "JSXSpreadAttribute" || a.name.name === name)) || mentions.length ? [f] : [];
      });
      if (bad.length || !parents.length) { problems.push(`${at}: cannot follow it into ${bad.join(", ") || "any parent"}`); continue; }
      apply(child, edits, name);
      for (const [f, locals] of parents) {
        const r = read(out.get(f)), attrs = r.tags.filter((x) => locals.includes(x.name.name)).flatMap((x) => x.attributes.filter((a) => a.name.name === key));
        const change = attrs.map((a) => [a.name.start, a.name.end, name]);
        const value = attrs[0]?.value?.expression;
        if (attrs.length === 1 && value?.type === "Identifier" && made(value.name) && name !== "_" && !r.names.has(name)) {
          const b = r.ids.find(([p]) => p.node.start === value.start)?.[1];
          if (b?.constant && b.kind !== "module") {
            change.push(...refEdits(r, b, name));
            const pair = b.path.node.type === "VariableDeclarator" && b.path.node.id.type === "ArrayPattern" ? b.path.node.id.elements : [];
            const setter = pair[0]?.name === value.name && pair[1]?.type === "Identifier" ? pair[1] : null;
            const next = `set${name[0].toUpperCase()}${name.slice(1)}`;
            if (setter && made(setter.name) && !r.names.has(next)) change.push(...refEdits(r, r.ids.find(([p]) => p.node.start === setter.start)[1], next));
          }
        }
        if (change.length) apply(f, change, name);
      }
    }
  }
  for (const [f, names] of used) { const wrong = sameButNames(sources.get(f), out.get(f), names); if (wrong) problems.push(`${f}: ${wrong}`); }
  if (problems.length) throw new Error(`give-names: props:\n${problems.join("\n")}`);
  return out;
}

export function giveNamesDir(dir, pagesDir, { names: fixed = {}, components = {}, files: moves = {}, keys = {}, props = {} } = {}) {
  let sources = new Map();
  for (const f of fs.readdirSync(dir, { recursive: true })) if (/\.jsx?$/.test(f)) sources.set(f.split(path.sep).join("/"), fs.readFileSync(path.join(dir, f), "utf8"));
  sources = renameGroupKeys(sources, keys);
  const usedOutside = [];
  if (pagesDir) for (const f of fs.readdirSync(pagesDir, { recursive: true })) if (/\.jsx?$/.test(f)) {
    const full = path.join(pagesDir, f);
    for (const n of parseFile(fs.readFileSync(full, "utf8")).program.body) {
      if (!n.source?.value.startsWith(".")) continue;
      const target = path.relative(dir, path.resolve(path.dirname(full), n.source.value)).split(path.sep).join("/");
      const file = [target, `${target}.jsx`, `${target}.js`].find((x) => sources.has(x));
      if (file) for (const s of n.specifiers || []) usedOutside.push([file, s.type === "ImportDefaultSpecifier" ? "default" : (s.imported ?? s.local).name]);
    }
  }
  const englishFile = path.join(dir, "catalogs/English.json");
  const english = fs.existsSync(englishFile) ? JSON.parse(fs.readFileSync(englishFile, "utf8")) : {};
  const r = giveNames(sources, { english: english.messages || english, fixed, usedOutside, components, moves });
  for (const [f, before] of sources) {
    const problem = sameButNames(before, r.files.get(r.moved(f)), r.renamedKeys.get(f));
    if (problem) throw new Error(`give-names: ${f}: ${problem}`);
  }
  r.files = renameProps(r.files, props);
  for (const [f] of sources) if (r.moved(f) !== f) fs.rmSync(path.join(dir, f));
  for (const [f, text] of r.files) { fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true }); fs.writeFileSync(path.join(dir, f), text); }
  return r;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const table = JSON.parse(fs.readFileSync(new URL("./hand-names.json", import.meta.url), "utf8"));
  const r = giveNamesDir(process.argv[2], process.argv[3], table);
  console.log("give-names:", JSON.stringify(r.stats));
}
