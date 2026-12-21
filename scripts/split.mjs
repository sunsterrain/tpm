// Split large modules by ownership: move self-contained top-level declarations into their own files.
//
// A declaration moves only when moving it cannot change behaviour:
//   - it is a function declaration, or a `const`/`let`/`var` holding a function, a literal, or a literal
//     array/object/JSX tree (nothing runs when it is created),
//   - it is never reassigned and is not exported, and it contains no direct `eval`,
//   - everything it names at module level is an import or another declaration that moves too.
// Declarations that depend on each other move together as one cluster. Each cluster becomes one file in
// `<File>Parts/`, named after the cluster's main declaration. The original file imports back what it still
// uses. Imports it no longer needs lose their names but keep the bare `import "x"`, so module evaluation
// order is unchanged.
//   node scripts/split.mjs <modules dir> [min lines=900]
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import generate from "@babel/generator";
import * as t from "@babel/types";

const traverse = traverseModule.default || traverseModule;
const gen = generate.default || generate;
const OPTIONS = { sourceType: "module", plugins: ["jsx"] };

const CALL_WRAPPERS = new Set(["memo", "forwardRef"]);
const wrapperName = (c) =>
  t.isIdentifier(c.callee) ? c.callee.name : t.isMemberExpression(c.callee) && t.isIdentifier(c.callee.property) && t.isIdentifier(c.callee.object, { name: "React" }) ? c.callee.property.name : null;

// Creating the value runs no code of the module's own.
const inert = (n) => {
  if (!n) return true;
  if (t.isFunction(n) || t.isStringLiteral(n) || t.isNumericLiteral(n) || t.isBooleanLiteral(n) || t.isNullLiteral(n) || t.isBigIntLiteral(n)) return true;
  if (t.isRegExpLiteral(n)) return true;
  if (t.isTemplateLiteral(n)) return n.expressions.length === 0;
  if (t.isUnaryExpression(n)) return n.operator !== "delete" && inert(n.argument);
  if (t.isArrayExpression(n)) return n.elements.every((e) => e && !t.isSpreadElement(e) && inert(e));
  if (t.isObjectExpression(n)) return n.properties.every((p) => (t.isObjectProperty(p) && !p.computed && inert(p.value)) || (t.isObjectMethod(p) && !p.computed));
  if (t.isJSXElement(n)) return true;
  if (t.isCallExpression(n)) return CALL_WRAPPERS.has(wrapperName(n)) && n.arguments.length === 1 && t.isFunction(n.arguments[0]);
  return false;
};

const stmtName = (s0) => {
  const s = s0.isExportNamedDeclaration() && s0.node.declaration ? s0.get("declaration") : s0;
  return stmtName0(s);
};
const stmtName0 = (s) =>
  s.isFunctionDeclaration() && s.node.id ? s.node.id.name : s.isVariableDeclaration() && s.node.declarations.length === 1 && t.isIdentifier(s.node.declarations[0].id) ? s.node.declarations[0].id.name : null;

function hasEval(path_) {
  let found = false;
  path_.traverse({ CallExpression(p) { if (t.isIdentifier(p.node.callee, { name: "eval" })) { found = true; p.stop(); } } });
  return found;
}

// The folder a moved declaration goes in, from what it is.
function categoryOf(decl) {
  const node = decl.node;
  const name = t.isFunctionDeclaration(node) ? node.id.name : node.declarations[0].id.name;
  const init = t.isVariableDeclaration(node) ? node.declarations[0].init : null;
  if (/^use[A-Z0-9]/.test(name)) return "hooks";
  const fn = t.isFunctionDeclaration(node) ? node : init && t.isCallExpression(init) ? init.arguments[0] : init;
  const isFn = fn && t.isFunction(fn);
  if (!isFn) return init && (t.isArrayExpression(init) || t.isObjectExpression(init) || t.isLiteral(init)) ? "data" : "helpers";
  let svg = false;
  decl.traverse({ JSXOpeningElement(p) { if (t.isJSXIdentifier(p.node.name, { name: "svg" })) { svg = true; p.stop(); } } });
  if (svg && /^[A-Z]/.test(name)) return "icons";
  return /^[A-Z]/.test(name) ? "views" : "helpers";
}

const fileBase = (name) => name.replace(/[^A-Za-z0-9_]/g, "");
const looksLikeComponent = (name) => /^[A-Z]/.test(name);

export function splitSource(code, rel, taken = new Set(), safe = () => false) {
  const ast = parse(code, OPTIONS);
  const body = ast.program.body;
  const info = new Map(); // name -> {path, lines, movable, deps:Set}
  const importOf = new Map(); // local name -> {decl, spec}
  const exported = new Set(); // names that cannot move (default exports, `export *`, unsafe)
  const exportedAs = new Map(); // local name -> exported names
  const addExport = (local, as) => exportedAs.set(local, [...(exportedAs.get(local) || []), as]);
  let cut = null;
  traverse(ast, {
    Program(p) {
      for (const s of p.get("body")) {
        if (s.isImportDeclaration()) for (const sp of s.node.specifiers) importOf.set(sp.local.name, { decl: s.node, spec: sp });
        if (s.isExportNamedDeclaration()) {
          const d = s.node.declaration;
          if (d) for (const id of Object.keys(t.getBindingIdentifiers(d))) addExport(id, id);
          if (!s.node.source) for (const sp of s.node.specifiers) if (sp.local) addExport(sp.local.name, t.isIdentifier(sp.exported) ? sp.exported.name : sp.exported.value);
        }
        if (s.isExportDefaultDeclaration()) {
          const d = s.node.declaration;
          if (t.isIdentifier(d)) exported.add(d.name);
          else for (const id of Object.keys(t.getBindingIdentifiers(d))) exported.add(id);
        }
      }
      for (const s0 of p.get("body")) {
        const s = s0.isExportNamedDeclaration() && s0.node.declaration ? s0.get("declaration") : s0;
        const name = stmtName(s);
        if (!name) continue;
        const init = s.isVariableDeclaration() ? s.node.declarations[0].init : null;
        let movable = inert(init) && !exported.has(name) && (exportedAs.get(name) || []).every((e) => safe(e));
        const b = p.scope.getBinding(name);
        if (!b || b.constantViolations.length) movable = false;
        if (movable && s.node.leadingComments?.some((c) => /@preserve|eslint|istanbul/.test(c.value))) movable = false;
        if (movable && hasEval(s)) movable = false;
        info.set(name, { path: s, stmt: s0, lines: s.node.loc.end.line - s.node.loc.start.line + 1, movable, deps: new Set(), refs: new Set() });
      }
      // module-level names each declaration refers to
      for (const [name, d] of info) {
        const own = d.path.scope;
        d.path.traverse({
          Identifier(q) {
            if (!q.isReferencedIdentifier()) return;
            const id = q.node.name;
            if (id === name) return;
            const bind = q.scope.getBinding(id);
            if (!bind || bind.scope !== p.scope) return;
            if (info.has(id)) d.deps.add(id);
            else if (!importOf.has(id)) d.movable = false; // class, destructuring, multi-declaration...
            else d.imports = [...(d.imports || []), id];
          },
          JSXIdentifier(q) {
            if (!q.isReferencedIdentifier()) return;
            const id = q.node.name;
            if (!/^[A-Z]/.test(id)) return;
            const bind = q.scope.getBinding(id);
            if (!bind || bind.scope !== p.scope) return;
            if (info.has(id)) d.deps.add(id);
            else if (!importOf.has(id)) d.movable = false;
            else d.imports = [...(d.imports || []), id];
          },
        });
        void own;
      }
      cut = p;
    },
  });
  const movable = new Set([...info].filter(([, d]) => d.movable).map(([n]) => n));
  for (let again = true; again; ) {
    again = false;
    for (const n of [...movable]) for (const dep of info.get(n).deps) if (!movable.has(dep)) { movable.delete(n); again = true; break; }
  }
  if (!movable.size) return { code, files: [], stats: { moved: 0, files: 0, lines: 0 } };

  // clusters: declarations that depend on each other travel together
  const parent = new Map([...movable].map((n) => [n, n]));
  const find = (n) => { while (parent.get(n) !== n) { parent.set(n, parent.get(parent.get(n))); n = parent.get(n); } return n; };
  for (const n of movable) for (const dep of info.get(n).deps) parent.set(find(n), find(dep));
  const clusters = new Map();
  for (const n of movable) clusters.set(find(n), [...(clusters.get(find(n)) || []), n]);
  // a file whose one big declaration is most of it stays as it is: moving it would only rename the file
  const totalLines = code.split("\n").length;
  for (const [root, members] of [...clusters]) {
    const lines = members.reduce((n, m) => n + info.get(m).lines, 0);
    if (lines * 2 >= totalLines) { clusters.delete(root); for (const m of members) movable.delete(m); }
  }
  if (!movable.size) return { code, files: [], stats: { moved: 0, files: 0, lines: 0 } };
  // declarations the rest of the file keeps using: referenced by something that does not move
  const usedByRest = new Set();
  const order = new Map(body.map((s, i) => [s, i]));
  cut.traverse({
    Identifier(q) {
      if (!q.isReferencedIdentifier() || q.parentPath.isExportSpecifier() || !movable.has(q.node.name)) return;
      const top = q.findParent((x) => x.parentPath?.isProgram());
      const owner = top && stmtName(top);
      if (!owner || !movable.has(owner)) usedByRest.add(q.node.name);
    },
    JSXIdentifier(q) {
      if (!q.isReferencedIdentifier() || q.parentPath.isExportSpecifier() || !movable.has(q.node.name)) return;
      const top = q.findParent((x) => x.parentPath?.isProgram());
      const owner = top && stmtName(top);
      if (!owner || !movable.has(owner)) usedByRest.add(q.node.name);
    },
  });

  const dir = path.posix.dirname(rel);
  const ext = path.posix.extname(rel);
  const stem = path.posix.basename(rel, ext);
  const partsDir = `${stem}Parts`;
  const files = [];
  const fileOf = new Map(); // name -> {file, ...}
  for (const members of [...clusters.values()].sort((a, b) => order.get(info.get(a[0]).stmt.node) - order.get(info.get(b[0]).stmt.node))) {
    members.sort((a, b) => order.get(info.get(a).stmt.node) - order.get(info.get(b).stmt.node));
    // main declaration: not used by the others, biggest first
    const inCluster = new Set(members);
    const used = new Set();
    for (const m of members) for (const d of info.get(m).deps) if (inCluster.has(d)) used.add(d);
    const roots = members.filter((m) => !used.has(m)).sort((a, b) => info.get(b).lines - info.get(a).lines);
    const main = (roots[0] || members[0]);
    let base = fileBase(main) || "part";
    let name = base, i = 2;
    const cat = categoryOf(info.get(main).path);
    while (taken.has(path.posix.join(dir, partsDir, cat, `${name}${ext}`).toLowerCase())) name = base + i++;
    taken.add(path.posix.join(dir, partsDir, cat, `${name}${ext}`).toLowerCase());
    const target = `${partsDir}/${categoryOf(info.get(main).path)}/${name}${ext}`;
    const f = { target, rel: path.posix.join(dir, target), members, main, ids: [] };
    files.push(f);
    for (const m of members) fileOf.set(m, f);
  }
  // exports: declarations used by the original file or by another new file
  for (const f of files)
    for (const m of f.members) {
      f.ids.push(m);
      for (const d of info.get(m).deps) if (fileOf.get(d) !== f) fileOf.get(d).ids.push(d);
    }
  for (const n of usedByRest) fileOf.get(n).ids.push(n);
  for (const f of files) f.ids = [...new Set(f.ids)];
  const needed = new Set(usedByRest);
  for (const n of movable) if (exportedAs.has(n)) needed.add(n);
  for (const n of movable) for (const d of info.get(n).deps) if (fileOf.get(d) !== fileOf.get(n)) needed.add(d);
  const exportsOf = (f) => new Set(f.members.filter((m) => needed.has(m)));

  const spec = (fromRel, toRel) => {
    let r = path.posix.relative(path.posix.dirname(fromRel), toRel);
    return r.startsWith(".") ? r : "./" + r;
  };
  const retarget = (source, fromDir, toDir) => {
    if (!source.startsWith(".")) return source;
    let r = path.posix.relative(toDir, path.posix.join(fromDir, source));
    return r.startsWith(".") ? r : "./" + r;
  };

  const out = [];
  for (const f of files) {
    const wanted = exportsOf(f);
    // imports used by the members, grouped by source
    const bySource = new Map();
    const crossFile = new Map();
    for (const m of f.members) {
      for (const id of new Set(info.get(m).imports || [])) {
        const { decl, spec: sp } = importOf.get(id);
        const source = retarget(decl.source.value, dir, path.posix.dirname(f.rel));
        const key = source;
        const list = bySource.get(key) || new Map();
        list.set(id, sp);
        bySource.set(key, list);
      }
      for (const d of info.get(m).deps) if (fileOf.get(d) !== f) crossFile.set(d, fileOf.get(d));
    }
    const lines = [];
    for (const [source, list] of bySource) {
      const defaults = [...list.values()].filter((s) => t.isImportDefaultSpecifier(s));
      const ns = [...list.values()].filter((s) => t.isImportNamespaceSpecifier(s));
      const named = [...list.values()].filter((s) => t.isImportSpecifier(s));
      const mk = (specs) => t.importDeclaration(specs.map((s) => t.cloneNode(s)), t.stringLiteral(source));
      if (defaults.length || named.length) lines.push(mk([...defaults, ...named]));
      for (const n of ns) lines.push(mk([n]));
    }
    const sibling = new Map();
    for (const [name, file] of crossFile) sibling.set(file, [...(sibling.get(file) || []), name]);
    for (const [file, names] of sibling)
      lines.push(t.importDeclaration(names.sort().map((n) => t.importSpecifier(t.identifier(n), t.identifier(n))), t.stringLiteral(spec(f.rel, file.rel))));
    const moved = f.members.map((m) => {
      const node = t.cloneNode(info.get(m).path.node, true, false);
      const lead = info.get(m).stmt.node.leadingComments;
      if (lead && !node.leadingComments) node.leadingComments = lead;
      return wanted.has(m) ? t.exportNamedDeclaration(node, []) : node;
    });
    // keep leading comments with the declaration
    const text = gen(t.file(t.program([...lines, ...moved], [], "module")), { jsescOption: { minimal: true } }).code + "\n";
    out.push({ rel: f.rel, code: text });
  }

  // the original: drop the moved declarations, import back what is still used
  const movedPaths = new Set();
  for (const f of files) for (const m of f.members) movedPaths.add(info.get(m).stmt.node);
  ast.program.body = body.filter((s) => !movedPaths.has(s));
  for (const st of ast.program.body)
    if (t.isExportNamedDeclaration(st) && !st.source && !st.declaration)
      st.specifiers = st.specifiers.filter((sp) => !(sp.local && movable.has(sp.local.name)));
  ast.program.body = ast.program.body.filter((st) => !(t.isExportNamedDeclaration(st) && !st.source && !st.declaration && !st.specifiers.length));
  const reexports = new Map();
  for (const n of movable)
    for (const as of exportedAs.get(n) || [])
      reexports.set(fileOf.get(n), [...(reexports.get(fileOf.get(n)) || []), [n, as]]);
  const reDecls = [...reexports].map(([f, pairs]) =>
    t.exportNamedDeclaration(null, pairs.map(([n, as]) => t.exportSpecifier(t.identifier(n), t.identifier(as))), t.stringLiteral(spec(rel, f.rel))));
  const back = new Map();
  for (const n of usedByRest) back.set(fileOf.get(n), [...(back.get(fileOf.get(n)) || []), n]);
  const backDecls = [...back].map(([f, names]) => t.importDeclaration(names.sort().map((n) => t.importSpecifier(t.identifier(n), t.identifier(n))), t.stringLiteral(spec(rel, f.rel))));
  // imports that no longer have a user keep only their side effect
  const still = new Set();
  traverse(ast, {
    Program(p) {
      p.scope.crawl();
      for (const s of p.get("body")) {
        if (!s.isImportDeclaration() || !s.node.specifiers.length) continue;
        s.node.specifiers = s.node.specifiers.filter((sp) => {
          const b = p.scope.getBinding(sp.local.name);
          return b && (b.referenced || b.referencePaths.length);
        });
      }
    },
  });
  void still;
  let at = 0;
  ast.program.body.forEach((n, i) => { if (t.isImportDeclaration(n)) at = i + 1; });
  ast.program.body.splice(at, 0, ...backDecls, ...reDecls);
  const moveCode = gen(ast, { jsescOption: { minimal: true } }).code + "\n";
  parse(moveCode, OPTIONS);
  for (const o of out) parse(o.code, OPTIONS);
  const lineCount = [...movedPaths].reduce((n, s) => n + (s.loc.end.line - s.loc.start.line + 1), 0);
  return { code: moveCode, files: out, stats: { moved: movedPaths.size, files: out.length, lines: lineCount } };
}

// Which exported names of each module are used while another module in the same import cycle is still
// being evaluated? Those must stay where they are: a function declaration is ready before its module runs,
// an imported binding is not. Everything else may move.
export function analyseUses(dir, files) {
  const edges = new Map(files.map((f) => [f, new Set()]));
  const uses = new Map(files.map((f) => [f, []])); // target -> [{from, name, early}]
  const resolve = (from, source) => {
    if (!source.startsWith(".")) return null;
    const r = path.posix.normalize(path.posix.join(path.posix.dirname(from), source));
    return uses.has(r) ? r : null;
  };
  for (const from of files) {
    const code = fs.readFileSync(path.join(dir, from), "utf8");
    const ast = parse(code, OPTIONS);
    traverse(ast, {
      Program(p) {
        for (const s of p.get("body")) {
          if ((s.isExportNamedDeclaration() || s.isExportAllDeclaration()) && s.node.source) {
            const to = resolve(from, s.node.source.value);
            if (!to) continue;
            edges.get(from).add(to);
            if (s.isExportAllDeclaration()) uses.get(to).push({ from, name: "*", early: true });
            else for (const sp of s.node.specifiers) uses.get(to).push({ from, name: sp.local.name, early: true });
          }
          if (!s.isImportDeclaration()) continue;
          const to = resolve(from, s.node.source.value);
          if (!to) continue;
          edges.get(from).add(to);
          for (const sp of s.node.specifiers) {
            const b = p.scope.getBinding(sp.local.name);
            const name = t.isImportSpecifier(sp) ? (t.isIdentifier(sp.imported) ? sp.imported.name : sp.imported.value) : t.isImportDefaultSpecifier(sp) ? "default" : "*";
            for (const r of b.referencePaths) {
              let early = isEarly(r);
              if (r.parentPath.isExportSpecifier()) early = true;
              let n = name;
              if (name === "*") n = r.parentPath.isMemberExpression({ object: r.node }) && !r.parentPath.node.computed && t.isIdentifier(r.parentPath.node.property) ? r.parentPath.node.property.name : "*";
              uses.get(to).push({ from, name: n, early });
            }
            if (!b.referencePaths.length) uses.get(to).push({ from, name, early: false });
          }
        }
      },
    });
  }
  // strongly connected components (Tarjan, iterative)
  const index = new Map(), low = new Map(), onStack = new Set(), stack = [], comp = new Map();
  let counter = 0, cid = 0;
  for (const root of files) {
    if (index.has(root)) continue;
    const work = [[root, [...edges.get(root)]]];
    index.set(root, counter); low.set(root, counter++); stack.push(root); onStack.add(root);
    while (work.length) {
      const [v, rest] = work[work.length - 1];
      if (rest.length) {
        const w = rest.pop();
        if (!index.has(w)) { index.set(w, counter); low.set(w, counter++); stack.push(w); onStack.add(w); work.push([w, [...edges.get(w)]]); }
        else if (onStack.has(w)) low.set(v, Math.min(low.get(v), index.get(w)));
      } else {
        work.pop();
        if (work.length) { const u = work[work.length - 1][0]; low.set(u, Math.min(low.get(u), low.get(v))); }
        if (low.get(v) === index.get(v)) { let w; do { w = stack.pop(); onStack.delete(w); comp.set(w, cid); } while (w !== v); cid++; }
      }
    }
  }
  return (file) => {
    const risky = uses.get(file).filter((u) => u.early && comp.get(u.from) === comp.get(file));
    return (name) => !risky.some((u) => u.name === name || u.name === "*");
  };
}

// A reference is "early" unless it sits inside a function that only runs later: a function declaration, or a
// function written directly as a top-level variable's value (also inside memo/forwardRef).
function isEarly(ref) {
  let outer = null;
  for (let p = ref; p; p = p.parentPath) if (p.isFunction() || p.isClassMethod() || p.isObjectMethod()) outer = p;
  if (!outer) return true;
  if (outer.isFunctionDeclaration()) return !outer.parentPath.isProgram() && !outer.parentPath.isExportNamedDeclaration() && !outer.parentPath.isExportDefaultDeclaration();
  let up = outer.parentPath;
  while (up && up.isCallExpression() && CALL_WRAPPERS.has(wrapperName(up.node))) up = up.parentPath;
  if (up?.isVariableDeclarator()) {
    const decl = up.parentPath;
    return !(decl.parentPath.isProgram() || decl.parentPath.isExportNamedDeclaration());
  }
  if (up?.isExportDefaultDeclaration()) return false;
  return true;
}

export function splitDir(dir, minLines = 900) {
  const total = { files: 0, moved: 0, created: 0, lines: 0, big: [] };
  const all = fs.readdirSync(dir, { recursive: true }).map((x) => x.split(path.sep).join("/"));
  const taken = new Set(all.map((x) => x.toLowerCase()));
  const jsx = all.filter((x) => x.endsWith(".jsx"));
  const big = jsx.filter((x) => fs.readFileSync(path.join(dir, x), "utf8").split("\n").length >= minLines);
  const safeFor = analyseUses(dir, jsx);
  for (const rel of big) {
    const before = fs.readFileSync(path.join(dir, rel), "utf8");
    const { code, files, stats } = splitSource(before, rel, taken, safeFor(rel));
    if (!files.length) continue;
    for (const f of files) {
      fs.mkdirSync(path.dirname(path.join(dir, f.rel)), { recursive: true });
      fs.writeFileSync(path.join(dir, f.rel), f.code);
    }
    fs.writeFileSync(path.join(dir, rel), code);
    total.files++;
    total.moved += stats.moved;
    total.created += stats.files;
    total.lines += stats.lines;
    total.big.push(`${rel}: moved ${stats.moved} declarations (${stats.lines} lines) into ${stats.files} files`);
  }
  return total;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const r = splitDir(process.argv[2], Number(process.argv[3]) || 900);
  console.log("split:", JSON.stringify({ ...r, big: undefined }));
  for (const l of r.big) console.log("  " + l);
}
