// Last naming pass: names chosen by reading the finished code, for variables, keys and props the automatic pass
// (scripts/give-names.mjs) left as `value3`, `callback2`, `flag`. It runs on the finished tree, so the table in
// scripts/hand-locals.json can point at a variable by its place: `value3#2` is the second `value3` declared in that file.
//
//   { "props": { "<component file>": { "<old prop>": "<new>" } },       see renameProps
//     "keys":  { "<path prefix>":    { "<old key>":  "<new>" } },       see renameGroupKeys
//     "views": "<path prefix>",                                          components in the group whose props are their own
//     "apart": ["<file>"],                                               neighbours using the same made-up names for their own things
//     "locals": { "<file>":          { "<variable>": "<new>" } },
//     "more":   { "<file>":          { "<variable>": "<new>" } } }       a second round, see handLocals
//
//   node scripts/hand-locals.mjs <modules dir>
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parseFile, traverse, bindingAt } from "./names-read.mjs";
import { isGeneric, RESERVED } from "./names-guess.mjs";
import { renameGroupKeys, renameProps, sameButNames } from "./give-names.mjs";

const cap = (s) => s[0].toUpperCase() + s.slice(1);
const low = (s) => s[0].toLowerCase() + s.slice(1);
const MADE_UP = /^(set)?(Flag|flag|Text|text|Items|items|State|state|Value|value|Callback|callback|Helper|helper|Count|count|Record|record|Ref|ref)\d*$/;
const LEFT = /^(isMissing|matches|divRef|htmlRef|inputRef|buttonRef)\d*$|^(isMissing|value|callback|helper|flag|record|text|items|options|matches)\d*Result\d*$/;
const madeUp = (n) => isGeneric(n) || MADE_UP.test(n) || LEFT.test(n);
// A key or prop name that says enough to name the variable it carries.
const telling = (n) => /^[a-z][A-Za-z]{4,}$/.test(n) && !madeUp(n) && !/Result(Flag|Callback|State|Ref)$/.test(n) && !/^(items?|options|state|element|number|props|entry|array|result|class|style|children|content|index|event|error|title|label|input|output|params|config|handler|object|component)$/.test(n) && !/^on[A-Z]/.test(n) && !RESERVED.has(n);
/** `getActiveUser()` gives an `activeUser`, `normalizeText()` a `normalizedText`, `scanFiles()` a `scanFilesResult`. */
const resultName = (fn) => {
  let m = /^(?:get|read|create|fetch|find|build|load|make|resolve|compute)([A-Z][A-Za-z]{4,})$/.exec(fn);
  if (m) return low(m[1]);
  m = /^(normalize|sanitize|encode|decode|escape|serialize)([A-Z][A-Za-z]{2,})$/.exec(fn);
  if (m) return `${m[1]}${m[1].endsWith("e") ? "d" : "ed"}${m[2]}`;
  return /^[a-z][A-Za-z]{4,26}$/.test(fn) && !madeUp(fn) && !/^(use|handle)[A-Z]/.test(fn) ? `${fn}Result` : null;
};

const HOOK_LIKE = /^use((?:User|Installed)[A-Z][A-Za-z]*)$/;
const PICKED = /^(value|items|text|item|record|object|state|options)\d*Entry\d*$/;
/** `updatesByID[id]` gives an `update`, `parentPath[index]` a `parentPathEntry`. */
const entryName = (list) => {
  const plain = /^[A-Z][A-Z0-9_]+$/.test(list) ? list.toLowerCase().replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase()) : list;
  if (madeUp(plain) || /^handle[A-Z]/.test(plain) || !/^[a-z][A-Za-z]{4,}$/.test(plain)) return null;
  const all = plain.replace(/By[A-Z][A-Za-z]*$/, "");
  if (/(ss|us|is)$/.test(all) || !all.endsWith("s")) return `${all}Entry`;
  return all.endsWith("ies") ? `${all.slice(0, -3)}y` : all.slice(0, /(ias|us)es$/.test(all) ? -2 : -1);
};

/** Renames `table` (file -> variable -> name), plus what follows from it: a state setter, and a local that only repeats a key. */
export function renameLocals(sources, table, newKeys = new Set()) {
  const out = new Map(sources), problems = [], stats = { chosen: 0, followed: 0 };
  for (const file of Object.keys(table)) if (!sources.has(file)) problems.push(`${file}: no such file`);
  for (const [file, code] of sources) {
    const wanted = table[file] || {};
    const uses = new Map(), names = new Set(), aliases = [], states = [], given = new Map(), results = [], picked = [];
    traverse(parseFile(code), {
      enter(p) {
        const n = p.node;
        if (n.type === "VariableDeclarator" && n.id.type === "Identifier" && LEFT.test(n.id.name)) {
          const call = n.init?.type === "AwaitExpression" ? n.init.argument : n.init;
          if (call?.type === "CallExpression" && call.callee.type === "Identifier") results.push([n.id.start, call.callee.start, call.callee.name]);
        }
        if (n.type === "VariableDeclarator" && n.id.type === "Identifier" && PICKED.test(n.id.name)) {
          const from = n.init?.type === "LogicalExpression" ? n.init.left : n.init;
          if (/^(Optional)?MemberExpression$/.test(from?.type) && from.computed && from.object.type === "Identifier") picked.push([n.id.start, from.object.start, from.object.name]);
        }
        if (n.type === "VariableDeclarator" && n.id.type === "ArrayPattern" && n.id.elements.length === 2 && n.id.elements.every((x) => x?.type === "Identifier")) states.push(n.id.elements.map((x) => x.start));
        if (n.type !== "Identifier" && n.type !== "JSXIdentifier") return;
        const b = bindingAt(p);
        if (b !== null) names.add(n.name);
        if (!b) return;
        if (!uses.has(b)) uses.set(b, new Map());
        uses.get(b).set(n.start, p);
        const own = p.parent.type === "AssignmentPattern" && p.key === "left" ? p.parentPath : p, prop = own.parent;
        if (prop.type === "ObjectProperty" && own.key === "value" && !prop.computed && !prop.shorthand && prop.key.type === "Identifier" && madeUp(n.name) && newKeys.has(prop.key.name)) aliases.push([b, prop.key.name]);
        // The one name a variable is read from or handed on under.
        const taken = prop.type === "ObjectProperty" && own.key === "value" && !prop.computed && own.parentPath.parent.type === "ObjectPattern" ? prop.key.name : null;
        const tag = p.parentPath.parentPath?.parent;
        const passed = p.parent.type === "JSXExpressionContainer" && p.parentPath.parent.type === "JSXAttribute" && tag.type === "JSXOpeningElement" && /^[A-Z]/.test(tag.name.name || "") ? p.parentPath.parent.name.name : null;
        const as = taken || passed;
        if (as && as !== n.name && madeUp(n.name)) given.set(b, (given.get(b) || new Set()).add(as));
      },
    });
    const bindings = [...uses.keys()].filter((b) => b.kind !== "module").sort((a, b) => a.identifier.start - b.identifier.start);
    const label = new Map(), at = new Map(), seen = {}, chosen = new Map();
    for (const b of bindings) { const n = b.identifier.name, k = (seen[n] = (seen[n] || 0) + 1); label.set(k > 1 ? `${n}#${k}` : n, b); at.set(b.identifier.start, b); }
    const exported = (b) => b.scope.path.isProgram() && b.referencePaths.some((p) => /^Export/.test(p.type) || /^Export/.test(p.parent.type));
    // Two variables may share a name only when neither can see the other.
    const clash = (b, name) => [...chosen].some(([o, n]) => n === name && o !== b && touches(o, b));
    const inside = (a, b) => a === b || a.path.isDescendant(b.path);
    const touches = (a, b) => inside(a.scope, b.scope) || inside(b.scope, a.scope);
    const free = (b, name) => {
      if (!/^[A-Za-z_$][\w$]*$/.test(name) || RESERVED.has(name)) return `${name} cannot be a name`;
      const there = bindings.filter((o) => o.identifier.name === name && !chosen.has(o));
      const outer = names.has(name) && !bindings.some((o) => o.identifier.name === name);
      return outer || there.some((o) => touches(o, b)) || clash(b, name) ? `${name} is taken` : null;
    };
    const handChosen = Object.entries(wanted).map(([key, name]) => [key, name, label.get(key)]);
    for (const [key, , b] of handChosen) {
      if (!b) problems.push(`${file}: ${key}: no such variable`);
      else if (exported(b)) problems.push(`${file}: ${key}: it is exported`);
      else chosen.set(b, ""); // its old name becomes free
    }
    for (const [key, name, b] of handChosen) if (b && !exported(b)) {
      const no = free(b, name);
      if (no) problems.push(`${file}: ${key}: ${no}`); else { chosen.set(b, name); stats.chosen++; }
    }
    const follow = (b, name) => { if (b && !chosen.has(b) && (madeUp(b.identifier.name) || PICKED.test(b.identifier.name)) && b.kind !== "module" && !exported(b) && !free(b, name)) { chosen.set(b, name); stats.followed++; } };
    for (const [b, name] of aliases) follow(b, name);
    for (const [b, all] of given) if (all.size === 1 && telling([...all][0]) && !(/^set[A-Z]/.test(b.identifier.name) && !/^set[A-Z]/.test([...all][0]))) follow(b, [...all][0]);
    for (const [a, z] of states) {
      const x = at.get(a), set = at.get(z);
      if (!x || !set) continue;
      const kept = chosen.get(x) || (!chosen.has(x) && !madeUp(x.identifier.name) && x.identifier.name);
      if (kept) follow(set, `set${cap(kept)}`);
      const setter = chosen.get(set) || set.identifier.name;
      if (!chosen.has(x) && /^set[A-Z]/.test(setter) && !madeUp(setter)) follow(x, low(setter.slice(3)));
    }
    const owner = (start) => bindings.find((b) => uses.get(b).has(start));
    for (const [start, from, name] of results) {
      const callee = owner(from), called = (callee && chosen.get(callee)) || name, next = resultName(called);
      if (next) follow(at.get(start), next);
    }
    for (const [start, from, name] of picked) {
      const list = owner(from), next = entryName((list && chosen.get(list)) || name);
      if (next) follow(at.get(start), next);
    }
    // Data named after its storage key (`TM_useUserPrompts`) reads like a hook.
    for (const b of bindings) {
      const m = HOOK_LIKE.exec(b.identifier.name), init = b.path.node.init;
      if (!m || chosen.has(b) || exported(b) || /Function/.test(b.path.node.type) && b.kind !== "param" || /Function/.test(init?.type || "") || init?.type === "CallExpression") continue;
      const name = init?.type === "LogicalExpression" || init?.type === "AwaitExpression" ? `stored${m[1]}` : low(m[1]);
      if (!free(b, name)) { chosen.set(b, name); stats.followed++; }
    }
    const edits = [];
    for (const [b, name] of chosen) if (name) for (const p of uses.get(b).values()) {
      const own = p.parent.type === "AssignmentPattern" && p.key === "left" ? p.parentPath : p, prop = own.parent, n = p.node;
      const isProp = prop.type === "ObjectProperty" && own.key === "value" && !prop.computed;
      if (prop.type === "ObjectProperty" && prop.shorthand) edits.push([n.start, n.end, `${n.name}: ${name}`]);
      else if (isProp && prop.key.name === name) edits.push([prop.start, n.end, name]);
      else edits.push([n.start, n.end, name]);
    }
    const once = [...new Map(edits.map((e) => [e[1], e])).values()].sort((a, b) => b[0] - a[0]);
    const text = once.reduce((t, [a, b, name]) => t.slice(0, a) + name + t.slice(b), code);
    const wrong = once.length && sameButNames(code, text);
    if (wrong) problems.push(`${file}: ${wrong}`);
    out.set(file, text);
  }
  if (problems.length) throw new Error(`hand-locals:\n${problems.join("\n")}`);
  return { files: out, stats };
}

// `more` was written later, by reading the tree with `locals` already in it, so its places (`value#2`) count what is
// left after `locals`. It runs second, on that tree. A change to `locals` can move those places.
export function handLocals(sources, { props = {}, keys = {}, views, apart = [], locals = {}, more = {} }) {
  const named = renameProps(renameGroupKeys(sources, keys, { views, apart }), props);
  const newKeys = new Set(Object.values(keys).flatMap((t) => Object.values(t)));
  const first = renameLocals(named, locals, newKeys);
  if (!Object.keys(more).length) return first;
  const second = renameLocals(first.files, more, newKeys);
  return { files: second.files, stats: { ...second.stats, chosen: first.stats.chosen + second.stats.chosen, followed: first.stats.followed + second.stats.followed } };
}

export function readDir(dir) {
  const sources = new Map();
  for (const f of fs.readdirSync(dir, { recursive: true })) if (/\.jsx?$/.test(f)) sources.set(f.split(path.sep).join("/"), fs.readFileSync(path.join(dir, f), "utf8"));
  return sources;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const table = JSON.parse(fs.readFileSync(new URL("./hand-locals.json", import.meta.url), "utf8"));
  const sources = readDir(process.argv[2]), { files, stats } = handLocals(sources, table);
  for (const [f, text] of files) if (text !== sources.get(f)) fs.writeFileSync(path.join(process.argv[2], f), text);
  console.log("hand-locals:", JSON.stringify(stats));
}
