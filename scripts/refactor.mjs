// Moves code between modules of the hand-maintained source and repairs every import.
// Used from small plan files (see scripts/refactors/); it never runs as part of a build.
//   const project = openProject("source");
//   project.merge("shared/utils/browser.ts", ["modules/.../isMacOS.jsx", ...]);   whole files into one
//   project.move("modules/ChatPage.jsx", ["useModelPresets"], "features/models/useModelPresets.js");
//   project.rename("shared/utils/browser.ts", { oldName: "newName" });
//   project.bypass("modules/ChatUtilities.jsx");   importers go straight to the file behind a re-export
//   project.save();
import fs from "node:fs";
import path from "node:path";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import prettier from "prettier";
const traverse = traverseModule.default || traverseModule;
const parseModule = (code) => parse(code, { sourceType: "module", plugins: ["jsx"] });
const nameOf = (node) => (node.type === "StringLiteral" ? node.value : node.name);

const declaredNames = (node) => {
  if (!node) return [];
  if (node.type === "VariableDeclaration") return node.declarations.flatMap((d) => patternNames(d.id));
  return /^(Function|Class)Declaration$/.test(node.type) && node.id ? [node.id.name] : [];
};
const patternNames = (node) => {
  if (!node) return [];
  if (node.type === "Identifier") return [node.name];
  if (node.type === "ObjectPattern") return node.properties.flatMap((p) => patternNames(p.value ?? p.argument));
  if (node.type === "ArrayPattern") return node.elements.flatMap(patternNames);
  return patternNames(node.left ?? node.argument);
};

export function openProject(sourceDir) {
  const root = path.resolve(sourceDir);
  const list = fs.readdirSync(root, { recursive: true }).filter((f) => /\.jsx?$/.test(f) && !/^(out|\.next|node_modules|public)\//.test(f));
  const present = new Set(list);
  const cache = new Map();
  const changed = new Set();
  const removed = new Set();
  const candidates = (base) => [base, ...[".jsx", ".js", "/index.jsx", "/index.js"].map((end) => base + end)];
  const toTarget = (from, spec) => {
    if (!spec.startsWith(".")) return spec;
    const base = path.normalize(path.join(path.dirname(from), spec));
    return "@/" + (candidates(base).find((f) => present.has(f)) ?? base);
  };
  const toSpec = (from, target) => {
    if (!target.startsWith("@/")) return target;
    const rel = path.relative(path.dirname(from), target.slice(2));
    return rel.startsWith(".") ? rel : "./" + rel;
  };

  // A module as data: imports, body statements, exports.
  function read(file) {
    if (cache.has(file)) return cache.get(file);
    const module = { imports: new Map(), bare: [], order: [], body: [], exports: new Map(), stars: [] };
    cache.set(file, module);
    if (!present.has(file)) { present.add(file); return module; }
    const code = fs.readFileSync(path.join(root, file), "utf8");
    const ast = parseModule(code);
    let consumed = 0;
    const directives = ast.program.directives.map((d) => code.slice(d.start, d.end)).join("\n");
    if (directives) module.directives = directives;
    for (const node of ast.program.body) {
      const comments = (node.leadingComments ?? []).filter((c) => c.start >= consumed);
      const start = comments[0]?.start ?? node.start;
      const lead = code.slice(start, node.start);
      const trailing = (node.trailingComments ?? []).filter((c) => c.loc.start.line === node.loc.end.line);
      const end = trailing.at(-1)?.end ?? node.end;
      consumed = end;
      const keep = (inner, isDefault) => module.body.push({ text: lead + code.slice(inner.start, inner.end) + code.slice(node.end, end), names: declaredNames(inner), isDefault });
      if (node.type === "ImportDeclaration") {
        const src = toTarget(file, node.source.value);
        if (!node.specifiers.length) module.bare.push(src);
        if (!module.order.includes(src)) module.order.push(src);
        for (const s of node.specifiers)
          module.imports.set(s.local.name, { src, imported: s.type === "ImportDefaultSpecifier" ? "default" : s.type === "ImportNamespaceSpecifier" ? "*" : nameOf(s.imported) });
      } else if (node.type === "ExportNamedDeclaration" && node.source) {
        const src = toTarget(file, node.source.value);
        if (!module.order.includes(src)) module.order.push(src);
        for (const s of node.specifiers) module.exports.set(nameOf(s.exported), { src, imported: s.type === "ExportNamespaceSpecifier" ? "*" : nameOf(s.local) });
      } else if (node.type === "ExportNamedDeclaration" && node.declaration) {
        keep(node.declaration);
        for (const name of declaredNames(node.declaration)) module.exports.set(name, { local: name });
      } else if (node.type === "ExportNamedDeclaration") {
        for (const s of node.specifiers) module.exports.set(nameOf(s.exported), { local: s.local.name });
      } else if (node.type === "ExportAllDeclaration") module.stars.push(toTarget(file, node.source.value));
      else if (node.type === "ExportDefaultDeclaration") {
        if (/Identifier/.test(node.declaration.type)) module.exports.set("default", { local: node.declaration.name });
        else keep(node, true);
      } else if (node.type !== "EmptyStatement") keep(node);
    }
    // `import { a } from x; export { a }` is a re-export.
    for (const [name, e] of module.exports) if (e.local && module.imports.has(e.local)) module.exports.set(name, { ...module.imports.get(e.local), viaImport: e.local });
    return module;
  }

  // Free names used by a piece of code.
  const used = (text) => {
    const names = new Set();
    traverse(parseModule(text), {
      Program(p) { for (const name of Object.keys(p.scope.globals)) names.add(name); },
      // Names declared here are not free; assignments to outer names are globals too.
    });
    return names;
  };
  const usedIn = (module, skip) => {
    const names = new Set();
    for (const statement of module.body) if (!skip?.has(statement)) for (const name of (statement.used ??= used(statement.text))) names.add(name);
    return names;
  };
  const touch = (file) => { changed.add(file); return read(file); };
  const addImport = (file, local, entry) => {
    const module = touch(file);
    const present_ = module.imports.get(local);
    if (present_) {
      if (present_.src === entry.src && present_.imported === entry.imported) return;
      throw Error(`${file}: "${local}" is already imported from ${present_.src} (wanted ${entry.src})`);
    }
    if (entry.src === "@/" + file && entry.imported === local) return;
    if (module.body.some((s) => s.names.includes(local))) throw Error(`${file}: "${local}" is already declared`);
    module.imports.set(local, { src: entry.src, imported: entry.imported });
    if (!module.order.includes(entry.src)) module.order.push(entry.src);
  };

  // Files read through a namespace or a dynamic import keep their full list of exports.
  let opaque;
  const findOpaque = () => {
    if (opaque) return opaque;
    opaque = new Set();
    for (const file of list) {
      const code = fs.readFileSync(path.join(root, file), "utf8");
      if (!/import\(|\* as|export \*/.test(code)) continue;
      for (const m of code.matchAll(/import\(\s*(?:\/\*[\s\S]*?\*\/\s*)?["'`]([^"'`]+)["'`]/g)) opaque.add(toTarget(file, m[1]));
      for (const m of code.matchAll(/\* (?:as [\w$]+ )?from "([^"]+)"/g)) opaque.add(toTarget(file, m[1]));
    }
    return opaque;
  };

  const redirect = (from, map) => {
    // map: exported name -> { src, imported }
    const source = "@/" + from;
    for (const file of [...present]) {
      if (removed.has(file)) continue;
      const module = read(file);
      const hit = [...module.imports.values(), ...module.exports.values()].some((e) => e.src === source && map.has(e.imported));
      if (!hit) continue;
      touch(file);
      for (const table of [module.imports, module.exports])
        for (const [name, e] of table)
          if (e.src === source && map.has(e.imported)) {
            const next = map.get(e.imported);
            if (next.src === "@/" + file) {
              // The importer is the new home: use the declaration itself.
              if (table === module.imports) { if (name !== next.imported) throw Error(`${file}: alias ${name} for its own ${next.imported}`); table.delete(name); }
              else table.set(name, { local: next.imported });
              continue;
            }
            table.set(name, { ...e, ...next });
            const at = module.order.indexOf(source);
            if (!module.order.includes(next.src)) module.order.splice(at < 0 ? module.order.length : at, 0, next.src);
          }
    }
  };

  const api = {
    root, read, present,
    // Free names a statement of a module uses.
    uses(statement) { return (statement.used ??= used(statement.text)); },
    move(from, names, to) {
      const source = touch(from), target = touch(to);
      const wanted = new Set(names);
      const statements = source.body.filter((s) => s.names.some((n) => wanted.has(n)));
      const all = new Set(statements.flatMap((s) => s.names));
      for (const name of wanted) if (!all.has(name)) throw Error(`${from}: no declaration of ${name}`);
      for (const s of statements) for (const n of s.names) wanted.add(n);
      const moving = new Set(statements);
      source.body = source.body.filter((s) => !moving.has(s));
      const needed = new Set(statements.flatMap((s) => [...(s.used ??= used(s.text))]));
      for (const name of wanted) {
        if (target.body.some((s) => s.names.includes(name))) throw Error(`${to}: ${name} exists already`);
        const existing = target.imports.get(name);
        if (existing) { if (existing.src === "@/" + from) target.imports.delete(name); else throw Error(`${to}: ${name} is imported from ${existing.src}`); }
      }
      target.body.push(...statements);
      for (const name of needed) {
        if (wanted.has(name)) continue;
        if (source.imports.has(name)) {
          const entry = source.imports.get(name);
          if (entry.src === "@/" + to) { if (entry.imported !== name) throw Error(`${to}: alias ${name}`); }
          else addImport(to, name, entry);
        } else if (source.body.some((s) => s.names.includes(name))) {
          const exported = [...source.exports].find(([, e]) => e.local === name)?.[0] ?? (source.exports.set(name, { local: name }), name);
          addImport(to, name, { src: "@/" + from, imported: exported });
        }
      }
      const redirected = new Map();
      for (const [exported, e] of [...source.exports])
        if (e.local && wanted.has(e.local)) {
          target.exports.set(exported, { local: e.local });
          redirected.set(exported, { src: "@/" + to, imported: exported });
          if (findOpaque().has("@/" + from)) source.exports.set(exported, { src: "@/" + to, imported: exported });
          else source.exports.delete(exported);
        }
      const still = usedIn(source);
      for (const name of wanted)
        if (still.has(name)) {
          if (![...target.exports.values()].some((e) => e.local === name)) target.exports.set(name, { local: name });
          const exported = [...target.exports].find(([, e]) => e.local === name)[0];
          addImport(from, name, { src: "@/" + to, imported: exported });
        }
      redirect(from, redirected);
      return api;
    },
    merge(to, files) {
      for (const from of files) {
        if (!present.has(from)) throw Error("missing " + from);
        const source = read(from);
        if (source.stars.length) throw Error(from + ": export *");
        for (const statement of source.body.filter((s) => !s.names.length)) { source.body = source.body.filter((s) => s !== statement); touch(to).body.push(statement); for (const n of used(statement.text)) if (source.imports.has(n)) addImport(to, n, source.imports.get(n)); }
        const names = source.body.flatMap((s) => s.names);
        if (names.length) api.move(from, names, to);
        const through = new Map();
        for (const [name, e] of source.exports) if (e.src && e.src !== "@/" + to) { through.set(name, { src: e.src, imported: e.imported }); }
        if (through.size) redirect(from, through);
        if (findOpaque().has("@/" + from)) throw Error(from + " is loaded dynamically or as a namespace");
        removed.add(from); present.delete(from); changed.delete(from); cache.delete(from);
        for (const file of [...present]) {
          const module = read(file);
          if (module.bare.includes("@/" + from)) { touch(file); module.bare = module.bare.filter((s) => s !== "@/" + from); }
          if (module.order.includes("@/" + from)) module.order = module.order.filter((s) => s !== "@/" + from);
        }
      }
      return api;
    },
    // Deletes a module once nothing but the listed leftovers remains in it and nobody imports from it.
    remove(file, leftovers = []) {
      const extra = read(file).body.flatMap((s) => s.names).filter((n) => !leftovers.includes(n));
      if (extra.length) throw Error(`${file} still holds ${extra}`);
      for (const other of [...present]) {
        const module = read(other);
        for (const e of [...module.imports.values(), ...module.exports.values()]) if (e.src === "@/" + file) throw Error(`${other} still imports ${e.imported} from ${file}`);
        for (const key of ["bare", "order"]) if (module[key].includes("@/" + file)) { module[key] = module[key].filter((s) => s !== "@/" + file); changed.add(other); }
      }
      removed.add(file); present.delete(file); changed.delete(file); cache.delete(file);
      return api;
    },
    // Moves a file that may be loaded dynamically; the paths in import() calls follow.
    relocate(from, to) {
      const module = read(from);
      if (present.has(to)) throw Error("exists: " + to);
      present.add(to); cache.set(to, module); changed.add(to);
      present.delete(from); removed.add(from); changed.delete(from); cache.delete(from);
      const swap = (src) => (src === "@/" + from ? "@/" + to : src);
      const text = (statement, home, base) => {
        if (!/import\(/.test(statement.text)) return;
        const next = statement.text.replace(/(import\(\s*(?:\/\*[\s\S]*?\*\/\s*)?["'`])(\.[^"'`]+)(["'`])/g, (_, a, spec, z) => {
          const target = swap(toTargetWith(base, spec));
          return a + toSpec(home, target) + z;
        });
        if (next !== statement.text) { statement.text = next; changed.add(home); }
      };
      const toTargetWith = (base, spec) => {
        const target = path.normalize(path.join(path.dirname(base), spec));
        const found = candidates(target).find((f) => present.has(f) || f === from);
        return "@/" + (found ?? target);
      };
      for (const file of [...present]) {
        const other = read(file);
        let hit = false;
        for (const table of [other.imports, other.exports]) for (const e of table.values()) if (e.src === "@/" + from) { e.src = "@/" + to; hit = true; }
        for (const key of ["bare", "order", "stars"]) if (other[key].includes("@/" + from)) { other[key] = other[key].map(swap); hit = true; }
        if (hit) changed.add(file);
        for (const statement of other.body) text(statement, file, file === to ? from : file);
      }
      if (opaque?.delete("@/" + from)) opaque.add("@/" + to);
      return api;
    },
    // import { useStreaming as useStreaming2 }: back to the real name wherever that name is free
    clearAliases() {
      let cleared = 0;
      for (const file of [...present]) {
        const module = read(file);
        for (const [local, e] of [...module.imports]) {
          const next = e.imported;
          if (local === next || next === "default" || next === "*" || !/^[\w$]{3,}$/.test(next)) continue;
          if (module.imports.has(next) || module.body.some((s) => s.names.includes(next) || (s.used ??= used(s.text)).has(next) || bindsInside(s.text, next))) continue;
          touch(file); cleared++;
          module.imports.delete(local); module.imports.set(next, e);
          for (const s of module.body) if ((s.used ??= used(s.text)).has(local)) renameIn(s, local, next);
          for (const e2 of module.exports.values()) { if (e2.viaImport === local) e2.viaImport = next; if (e2.local === local) e2.local = next; }
        }
      }
      return cleared;
    },
    rename(file, table) {
      const module = touch(file);
      for (const [old, next] of Object.entries(table)) {
        if (module.imports.has(next) || module.body.some((s) => s.names.includes(next))) throw Error(`${file}: ${next} is taken`);
        const statement = module.body.find((s) => s.names.includes(old));
        if (!statement) throw Error(`${file}: no ${old}`);
        if (module.body.some((s) => (s.used ??= used(s.text)).has(old) && bindsInside(s.text, next))) throw Error(`${file}: ${next} is used inside`);
        for (const s of module.body) if (s === statement || (s.used ??= used(s.text)).has(old)) renameIn(s, old, next);
        for (const [name, e] of [...module.exports]) if (e.local === old) { module.exports.delete(name); module.exports.set(name === old ? next : name, { local: next }); }
        const source = "@/" + file;
        for (const other of [...present]) {
          const importer = read(other);
          for (const [local, e] of [...importer.imports])
            if (e.src === source && e.imported === old) {
              touch(other);
              e.imported = next;
              if (local === old && !importer.imports.has(next) && !importer.body.some((s) => s.names.includes(next) || bindsInside(s.text, next))) {
                importer.imports.delete(local); importer.imports.set(next, e);
                for (const s of importer.body) if ((s.used ??= used(s.text)).has(old)) renameIn(s, old, next);
                for (const e2 of importer.exports.values()) if (e2.viaImport === old) e2.viaImport = next;
              }
            }
          for (const [name, e] of [...importer.exports])
            if (e.src === source && e.imported === old) {
              touch(other); e.imported = next;
              if (name === old) { importer.exports.delete(name); importer.exports.set(next, e); redirect(other, new Map([[old, { src: "@/" + other, imported: next }]])); }
            }
        }
      }
      return api;
    },
    // `external` also sends importers of re-exported package names straight to the package.
    bypass(hub, only, external = false) {
      const module = touch(hub);
      const map = new Map();
      for (const [name, e] of module.exports) {
        const from = e.src ? e : external && !module.body.some((s) => s.names.includes(e.local)) ? module.imports.get(e.local) : null;
        if (from?.src && (external || from.src.startsWith("@/")) && from.imported !== "*" && (!only || only(name, e))) map.set(name, { src: from.src, imported: from.imported });
      }
      redirect(hub, map);
      if (!findOpaque().has("@/" + hub)) for (const name of map.keys()) module.exports.delete(name);
      return [...map.keys()];
    },
    // Replaces `export * from "./x"` with the names x exports, so importers can be sent to the real owner.
    flatten(file) {
      const module = touch(file);
      for (const star of module.stars.filter((src) => src.startsWith("@/"))) {
        for (const name of read(star.slice(2)).exports.keys()) if (name !== "default" && !module.exports.has(name)) module.exports.set(name, { src: star, imported: name });
        module.stars = module.stars.filter((src) => src !== star);
      }
      return api;
    },
    // Sends every importer of a re-exported name to the module that declares it.
    bypassAll(skip = () => false) {
      let count = 0;
      for (let round = 0; round < 6; round++) {
        let now = 0;
        for (const file of [...present]) {
          if (skip(file) || removed.has(file)) continue;
          const module = read(file);
          const names = [...module.exports].filter(([, e]) => e.src?.startsWith("@/") && e.imported !== "*").map(([name]) => name);
          if (!names.length || (findOpaque().has("@/" + file) && round)) continue;
          now += api.bypass(file).length;
        }
        count += now;
        if (!now) break;
      }
      return count;
    },
    // Several declarations of the same thing become one: `copies` are [file, name] pairs, `text` declares `name` in `to`.
    unify(copies, to, name, text, imports = []) {
      const target = "@/" + to;
      if (!read(to).body.some((s) => s.names.includes(name))) {
        touch(to).body.push({ text, names: [name] });
        read(to).exports.set(name, { local: name });
        for (const [local, entry] of imports) addImport(to, local, entry);
      }
      const joinIn = (file, local) => {
        // Uses `name` itself wherever nothing else in the file has that name.
        const module = read(file);
        const other = module.imports.get(name);
        const free = !module.body.some((s) => s.names.includes(name) || ownBinding(s.text, name)) && (!other || (other.src === target && other.imported === name));
        if (!free || local === name) return;
        for (const s of module.body) if ((s.used ??= used(s.text)).has(local)) renameIn(s, local, name, true);
        module.imports.delete(local);
        module.imports.set(name, { src: target, imported: name });
      };
      for (const [file, copy] of copies) {
        const module = touch(file);
        const statement = module.body.find((s) => s.names.includes(copy));
        if (!statement || statement.names.length !== 1) throw Error(`${file}: ${copy} is not a declaration of its own`);
        module.body = module.body.filter((s) => s !== statement);
        const gone = new Map();
        for (const [exported, e] of [...module.exports]) if (e.local === copy) { gone.set(exported, { src: target, imported: name }); module.exports.delete(exported); if (findOpaque().has("@/" + file)) module.exports.set(exported, { src: target, imported: name }); }
        if (usedIn(module).has(copy)) addImport(file, copy, { src: target, imported: name });
        redirect(file, gone);
      }
      for (const file of [...present]) for (const [local, e] of [...read(file).imports]) if (e.src === target && e.imported === name && local !== name) joinIn(file, local);
      return api;
    },
    dropStatements(file, test) {
      const module = touch(file);
      const before = module.body.length;
      module.body = module.body.filter((s) => s.names.length || !test(s.text));
      return before - module.body.length;
    },
    async save() {
      for (const file of removed) fs.rmSync(path.join(root, file), { force: true });
      for (const file of changed) {
        const text = await prettier.format(print(file), { parser: "babel" });
        const full = path.join(root, file);
        fs.mkdirSync(path.dirname(full), { recursive: true });
        fs.writeFileSync(full, text);
      }
      for (const file of removed) for (let dir = path.dirname(path.join(root, file)); fs.existsSync(dir) && !fs.readdirSync(dir).length; dir = path.dirname(dir)) fs.rmdirSync(dir);
      return { changed: changed.size, removed: removed.size };
    },
  };

  const bindsInside = (text, name) => {
    let found = false;
    if (!new RegExp(`(?<![\\w$])${name.replace(/\$/g, "\\$")}(?![\\w$])`).test(text)) return false;
    traverse(parseModule(text), { Scope() {}, Scopable(p) { if (p.scope.hasOwnBinding(name) || p.scope.hasGlobal(name)) found = true; } });
    return found;
  };
  const ownBinding = (text, name) => {
    let found = false;
    if (!text.includes(name)) return false;
    traverse(parseModule(text), { Scopable(p) { if (p.scope.path.type !== "Program" && p.scope.hasOwnBinding(name)) found = true; } });
    return found;
  };
  const renameIn = (statement, old, next, same) => {
    if (!same && bindsInside(statement.text, next)) throw Error(`${next} is used inside a statement that needs it as a new name for ${old}`);
    const edits = [];
    traverse(parseModule(statement.text), {
      Identifier(p) {
        if (p.node.name !== old) return;
        const { parent, key } = p;
        if ((parent.type === "MemberExpression" || parent.type === "OptionalMemberExpression") && key === "property" && !parent.computed) return;
        if (/^(Object|Class)(Property|Method)$/.test(parent.type) && key === "key" && !parent.computed) { if (!parent.shorthand) return; if (p.scope.getBinding(old) && p.scope.getBinding(old).scope.path.type !== "Program") return; edits.push([p.node.start, p.node.end, `${old}: ${next}`]); return; }
        if (parent.shorthand && key === "value") return;
        const binding = p.scope.getBinding(old);
        if (binding && binding.scope.path.type !== "Program") return;
        edits.push([p.node.start, p.node.end, next]);
      },
      JSXIdentifier(p) {
        if (p.node.name !== old || p.parent.type === "JSXAttribute" || (p.parent.type === "JSXMemberExpression" && p.key === "property")) return;
        const binding = p.scope.getBinding(old);
        if (binding && binding.scope.path.type !== "Program") return;
        edits.push([p.node.start, p.node.end, next]);
      },
    });
    for (const [a, b, text] of edits.sort((x, y) => y[0] - x[0])) statement.text = statement.text.slice(0, a) + text + statement.text.slice(b);
    statement.names = statement.names.map((n) => (n === old ? next : n));
    delete statement.used;
  };

  function print(file) {
    const module = read(file);
    const needed = usedIn(module);
    const out = [];
    if (module.directives) out.push(module.directives);
    const lists = new Map(module.order.map((src) => [src, []]));
    for (const [local, e] of module.imports) {
      const exportedHere = [...module.exports.values()].some((x) => x.viaImport === local);
      if (!needed.has(local) && !exportedHere) continue;
      if (!lists.has(e.src)) lists.set(e.src, []);
      lists.get(e.src).push([local, e.imported]);
    }
    for (const [src, items] of lists) {
      const from = JSON.stringify(toSpec(file, src));
      if (!items.length) { if (module.bare.includes(src)) out.push(`import ${from};`); continue; }
      const space = items.filter(([, i]) => i === "*"), base = items.filter(([, i]) => i === "default"), named = items.filter(([, i]) => i !== "*" && i !== "default");
      for (const [local] of space) out.push(`import * as ${local} from ${from};`);
      if (base.length || named.length) {
        const parts = [];
        if (base.length) parts.push(base[0][0]);
        const rest = [...base.slice(1), ...named];
        if (rest.length) parts.push(`{ ${rest.map(([l, i]) => (l === i ? l : `${i} as ${l}`)).join(", ")} }`);
        out.push(`import ${parts.join(", ")} from ${from};`);
      }
    }
    out.push("");
    const inline = new Set();
    for (const statement of module.body) {
      const names = statement.names;
      const all = names.length && names.every((n) => module.exports.get(n)?.local === n);
      if (all && !statement.isDefault) {
        names.forEach((n) => inline.add(n));
        out.push(statement.text.replace(/^((?:\s*\/\*[\s\S]*?\*\/|\s*\/\/[^\n]*\n)*\s*)/, "$1export "));
      } else out.push(statement.text);
      if (/^(async )?function|^class/.test(statement.text) || statement.text.includes("\n")) out.push("");
    }
    const local = [], through = new Map();
    for (const [name, e] of module.exports) {
      if (name === "default" && e.local) out.push(`export default ${e.local};`);
      else if (e.local) { if (!inline.has(name)) local.push(e.local === name ? name : `${e.local} as ${name}`); }
      else if (e.viaImport) local.push(e.viaImport === name ? name : `${e.viaImport} as ${name}`);
      else through.set(e.src, [...(through.get(e.src) ?? []), e.imported === "*" ? "* as " + name : e.imported === name ? name : `${e.imported} as ${name}`]);
    }
    for (const src of module.stars) out.push(`export * from ${JSON.stringify(toSpec(file, src))};`);
    if (local.length) out.push(`export { ${local.join(", ")} };`);
    for (const [src, names] of through) {
      const stars = names.filter((n) => n.startsWith("*")), plain = names.filter((n) => !n.startsWith("*"));
      for (const star of stars) out.push(`export ${star} from ${JSON.stringify(toSpec(file, src))};`);
      if (plain.length) out.push(`export { ${plain.join(", ")} } from ${JSON.stringify(toSpec(file, src))};`);
    }
    return out.join("\n");
  }
  return api;
}

// Moves whole files. Only import paths change; the code and the order of imports stay as they are.
export async function moveFiles(sourceDir, table) {
  const root = path.resolve(sourceDir);
  const files = fs.readdirSync(root, { recursive: true }).filter((f) => /\.(jsx?|json|css)$/.test(f) && !/^(out|\.next|node_modules|public)\//.test(f));
  const present = new Set(files);
  const after = (file) => table.get(file) ?? file;
  const targets = new Set();
  for (const file of files) {
    if (targets.has(after(file).toLowerCase())) throw Error("two files would become " + after(file));
    targets.add(after(file).toLowerCase());
  }
  for (const file of table.keys()) if (!present.has(file)) throw Error("no such file: " + file);
  const output = new Map();
  let paths = 0;
  for (const file of files.filter((f) => /\.jsx?$/.test(f))) {
    const code = fs.readFileSync(path.join(root, file), "utf8");
    const edits = [];
    const point = (literal) => {
      if (literal?.type !== "StringLiteral" || !literal.value.startsWith(".")) return;
      const base = path.normalize(path.join(path.dirname(file), literal.value));
      const target = [base, ...[".jsx", ".js", "/index.jsx", "/index.js"].map((end) => base + end)].find((f) => present.has(f));
      if (!target) return console.warn(`${file}: ${literal.value} not found`);
      const relative = path.relative(path.dirname(after(file)), after(target));
      const next = relative.startsWith(".") ? relative : "./" + relative;
      if (next !== literal.value) edits.push([literal.start, literal.end, JSON.stringify(next)]);
    };
    traverse(parseModule(code), {
      "ImportDeclaration|ExportNamedDeclaration|ExportAllDeclaration"(p) { point(p.node.source); },
      CallExpression(p) { if (p.node.callee.type === "Import") point(p.node.arguments[0]); },
      ImportExpression(p) { point(p.node.source); },
      NewExpression(p) { if (p.node.callee.name === "URL" && p.node.arguments[1]?.type === "MemberExpression") point(p.node.arguments[0]); },
    });
    if (!edits.length) continue;
    paths += edits.length;
    let text = code;
    for (const [start, end, value] of edits.sort((a, b) => b[0] - a[0])) text = text.slice(0, start) + value + text.slice(end);
    output.set(file, await prettier.format(text, { parser: "babel" }));
  }
  for (const [file, text] of output) fs.writeFileSync(path.join(root, file), text);
  for (const [from, to] of table) {
    if (from === to) continue;
    fs.mkdirSync(path.dirname(path.join(root, to)), { recursive: true });
    fs.renameSync(path.join(root, from), path.join(root, to));
  }
  for (const from of table.keys()) for (let dir = path.dirname(path.join(root, from)); fs.existsSync(dir) && !fs.readdirSync(dir).length; dir = path.dirname(dir)) fs.rmdirSync(dir);
  return { moved: table.size, paths };
}
