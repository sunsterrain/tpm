// Take imports out of "environment bags".
//
// The recovery extracts big JSX trees into view functions that receive everything they use
// as one destructured object:
//     return renderTimestampButton({ ChatUtilitiesApi, LinguiReact, message, ... });
//     export function renderTimestampButton({ ChatUtilitiesApi, LinguiReact, message }) { ... }
// Names that are module imports (or package shims) in the caller are not data, they are
// dependencies, so the view imports them itself. A name moves only when every call site
// passes the same import, nothing else touches the function, and the view has no clash.
//   node scripts/unbag.mjs <modules dir>
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import generate from "@babel/generator";
import * as t from "@babel/types";
import { classify, shimDeclarations } from "./native-imports.mjs";

const traverse = traverseModule.default || traverseModule;
const gen = generate.default || generate;
const posix = path.posix;

export function unbagDir(dir) {
  const rels = fs.readdirSync(dir, { recursive: true }).filter((x) => x.endsWith(".jsx")).map((x) => x.split(path.sep).join("/"));
  const stats = { views: 0, names: 0, rounds: 0 };
  for (let round = 0; round < 6; round++) {
    const n = pass(dir, rels);
    if (!n.names) break;
    stats.views += n.views;
    stats.names += n.names;
    stats.rounds++;
  }
  return stats;
}

function pass(dir, rels) {
  const files = new Map();
  for (const rel of rels) {
    const code = fs.readFileSync(posix.join(dir.split(path.sep).join("/"), rel), "utf8");
    const ast = parse(code, { sourceType: "module", plugins: ["jsx"] });
    let program;
    traverse(ast, {
      Program(p) {
        program = p;
        p.stop();
      },
    });
    files.set(rel, { ast, program, kinds: classify(program.node.body), dirty: false });
  }
  const resolve = (from, spec) => {
    const r = posix.normalize(posix.join(posix.dirname(from), spec));
    return files.has(r) ? r : null;
  };
  const candidates = new Map(); // `${file}\0${name}` -> {file, name, fn, calls: [], ok}
  for (const [rel, f] of files)
    for (const n of f.program.node.body) {
      const d = t.isExportNamedDeclaration(n) && !n.source ? n.declaration : null;
      if (!d || !t.isFunctionDeclaration(d) || d.params.length !== 1 || !t.isObjectPattern(d.params[0])) continue;
      if (d.params[0].properties.some((q) => !t.isObjectProperty(q) || q.computed)) continue;
      candidates.set(rel + "\0" + d.id.name, { file: rel, name: d.id.name, fn: d, calls: [], ok: !f.program.scope.getBinding(d.id.name)?.referencePaths.some((r) => !t.isExportNamedDeclaration(r.node) && !t.isExportSpecifier(r.parent)) });
    }
  // Find every use of those functions.
  for (const [rel, f] of files)
    for (const n of f.program.node.body) {
      if (!(t.isImportDeclaration(n) || t.isExportNamedDeclaration(n) || t.isExportAllDeclaration(n)) || !n.source || !n.source.value.startsWith(".")) continue;
      const target = resolve(rel, n.source.value);
      if (!target) continue;
      if (!t.isImportDeclaration(n) || n.specifiers.some((sp) => !t.isImportSpecifier(sp))) {
        for (const c of candidates.values()) if (c.file === target) c.ok = false; // re-exported / namespace: leave alone
        continue;
      }
      for (const sp of n.specifiers) {
        const c = candidates.get(target + "\0" + (t.isIdentifier(sp.imported) ? sp.imported.name : sp.imported.value));
        if (!c) continue;
        const b = f.program.scope.getBinding(sp.local.name);
        for (const r of b.referencePaths) {
          const call = r.parentPath;
          const arg = call.node.arguments?.[0];
          if (
            !call.isCallExpression() ||
            call.node.callee !== r.node ||
            call.node.arguments.length !== 1 ||
            !t.isObjectExpression(arg) ||
            arg.properties.some((q) => !t.isObjectProperty(q) || q.computed || !t.isIdentifier(q.key))
          )
            c.ok = false;
          else c.calls.push({ file: rel, call });
        }
        if (b.constantViolations.length) c.ok = false;
      }
    }
  for (const [rel, f] of files) {
    const code = fs.readFileSync(posix.join(dir.split(path.sep).join("/"), rel), "utf8");
    for (const m of code.matchAll(/import\(\s*["'](\.[^"']+)["']\s*\)/g)) {
      const target = resolve(rel, m[1]);
      for (const c of candidates.values()) if (c.file === target) c.ok = false;
    }
  }

  // Where does a caller-side name really come from?
  const origin = (file, name, at) => {
    const f = files.get(file);
    const b = at.scope.getBinding(name);
    if (!b || b.scope !== f.program.scope || b.constantViolations.length) return null;
    const k = f.kinds.kind.get(name);
    if (k && !k.source.startsWith(".")) {
      return k.props
        ? { key: `shim:${k.source}:${JSON.stringify([...k.props])}`, type: "shim", source: k.source, props: k.props }
        : { key: `ns:${k.source}`, type: "ns", source: k.source };
    }
    let cur = b;
    for (let i = 0; i < 6 && cur; i++) {
      const node = cur.path.node;
      if (t.isImportSpecifier(node) || t.isImportDefaultSpecifier(node) || t.isImportNamespaceSpecifier(node)) {
        const decl = cur.path.parent;
        const spec = decl.source.value;
        const imported = t.isImportSpecifier(node) ? (t.isIdentifier(node.imported) ? node.imported.name : node.imported.value) : t.isImportDefaultSpecifier(node) ? "default" : "*";
        const absolute = spec.startsWith(".") ? resolve(file, spec) : spec;
        if (!absolute) return null;
        return { key: `import:${absolute}:${imported}`, type: "import", absolute, relative: spec.startsWith("."), imported };
      }
      if (t.isVariableDeclarator(node) && t.isIdentifier(node.init) && cur.scope === f.program.scope && !cur.constantViolations.length) {
        cur = f.program.scope.getBinding(node.init.name);
        continue;
      }
      return null;
    }
    return null;
  };

  const out = { views: 0, names: 0 };
  for (const c of candidates.values()) {
    if (!c.ok || !c.calls.length) continue;
    const callee = files.get(c.file);
    const pattern = c.fn.params[0];
    const moves = []; // {name, origin}
    for (const prop of pattern.properties) {
      if (!t.isIdentifier(prop.key) || !t.isIdentifier(prop.value) || prop.key.name !== prop.value.name) continue; // defaults, renames: leave
      const name = prop.key.name;
      if (callee.program.scope.hasBinding(name) || callee.program.scope.hasGlobal(name)) continue;
      let org = null;
      let agree = true;
      for (const { file, call } of c.calls) {
        const q = call.node.arguments[0].properties.find((x) => x.key.name === name);
        if (!q || !t.isIdentifier(q.value)) {
          agree = false;
          break;
        }
        const o = origin(file, q.value.name, call);
        if (!o || (org && org.key !== o.key)) {
          agree = false;
          break;
        }
        org = o;
      }
      if (agree && org) moves.push({ name, org });
    }
    if (!moves.length) continue;
    const names = new Set(moves.map((m) => m.name));
    pattern.properties = pattern.properties.filter((q) => !names.has(q.key.name));
    for (const { call, file } of c.calls) {
      const obj = call.node.arguments[0];
      obj.properties = obj.properties.filter((q) => !names.has(q.key.name));
      files.get(file).dirty = true;
    }
    // Add the imports after the last import of the view.
    const body = callee.program.node.body;
    let at = body.reduce((last, n, i) => (t.isImportDeclaration(n) ? i : last), -1) + 1;
    const used = new Set();
    traverse(callee.ast, {
      Identifier(p) {
        used.add(p.node.name);
      },
    });
    const add = [];
    for (const { name, org } of moves) {
      if (org.type === "ns") add.push(t.importDeclaration([t.importNamespaceSpecifier(t.identifier(name))], t.stringLiteral(org.source)));
      else if (org.type === "shim") {
        let ns = name + "Package";
        for (let i = 2; used.has(ns); i++) ns = name + "Package" + i;
        used.add(ns);
        add.push(...shimDeclarations(name, org, ns));
      } else {
        const spec = org.relative ? posix.relative(posix.dirname(c.file), org.absolute) : org.absolute;
        const source = org.relative ? (spec.startsWith(".") ? spec : "./" + spec) : spec;
        const local = t.identifier(name);
        const specifier =
          org.imported === "default" ? t.importDefaultSpecifier(local) : org.imported === "*" ? t.importNamespaceSpecifier(local) : t.importSpecifier(local, t.isValidIdentifier(org.imported, false) ? t.identifier(org.imported) : t.stringLiteral(org.imported));
        add.push(t.importDeclaration([specifier], t.stringLiteral(source)));
      }
    }
    // shim consts must follow their namespace imports; imports first, consts after the import block
    const imports = add.filter((x) => t.isImportDeclaration(x));
    const rest = add.filter((x) => !t.isImportDeclaration(x));
    body.splice(at, 0, ...imports);
    body.splice(at + imports.length, 0, ...rest);
    callee.dirty = true;
    out.views++;
    out.names += moves.length;
  }
  for (const [rel, f] of files)
    if (f.dirty) fs.writeFileSync(posix.join(dir.split(path.sep).join("/"), rel), gen(f.ast, { jsescOption: { minimal: true } }).code + "\n");
  return out;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) console.log("unbag:", JSON.stringify(unbagDir(process.argv[2])));
