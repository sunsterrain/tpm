// Leftovers of the bundle that are the same thing written many times, replaced by the one shared thing.
//
//   - every private copy of `(...args) => args.filter(Boolean).join(" ")` becomes `joinClassNames` from ui/joinClassNames.jsx,
//   - icon components written with `createElement("svg", ..)` become the `@heroicons/react` icon they were bundled from
//     (only when the installed icon draws the same path with the same attributes),
//   - `(0, useMountEffect)(..)` becomes `useMountEffect(..)`,
//   - `import "react"`, `import "react/jsx-runtime"` and `import "js-cookie"` go: loading those packages does nothing by itself,
//   - `import * as Process from "process"` with `Process.default.env.X` becomes plain `process.env.X`, which is what the
//     bundler turned into that import: the npm package of the same name never sees settings given to the running page,
//   - default imports get the name the package's own documentation uses (`Cookies`, `TextareaAutosize`, ..).
//   node scripts/shared-helpers.mjs <modules dir>
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { createRequire } from "node:module";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import generate from "@babel/generator";
import * as t from "@babel/types";

const traverse = traverseModule.default || traverseModule;
const gen = generate.default || generate;
const HELPER = "joinClassNames";
const HELPER_FILE = "ui/joinClassNames.jsx";
const HELPER_TEXT = '// Class names in one string, without the ones that are switched off\nexport function joinClassNames(...classNames) {\n  return classNames.filter(Boolean).join(" ");\n}\n';
const QUIET = new Set(["react", "react/jsx-runtime", "js-cookie", "process"]);
const DEFAULTS = { "js-cookie": "Cookies", "react-markdown": "ReactMarkdown", "react-textarea-autosize": "TextareaAutosize" };
const ICON_SETS = ["20/solid", "24/outline", "24/solid", "16/solid"];

const parseCode = (text) => parse(text, { sourceType: "module", plugins: ["jsx"] });
const print = (ast) => gen(ast, { jsescOption: { minimal: true } }).code + "\n";
const nameOf = (n) => n.name ?? n.value;

// function x(...args) { return args.filter(Boolean).join(" "); }
export function isJoiner(n) {
  if (!t.isFunctionDeclaration(n) || n.async || n.generator || n.params.length !== 1 || !t.isRestElement(n.params[0]) || n.body.body.length !== 1) return false;
  const back = n.body.body[0];
  return t.isReturnStatement(back) && back.argument && gen(back.argument).code === `${n.params[0].argument.name}.filter(Boolean).join(" ")`;
}

const pathOf = (from, source) => (source.startsWith(".") ? path.posix.normalize(path.posix.join(path.posix.dirname(from), source)) : null);
const linkTo = (from, file) => {
  const link = path.posix.relative(path.posix.dirname(from), file);
  return link.startsWith(".") ? link : `./${link}`;
};

// { path data -> { name, set, attributes } } of the installed icons
function installedIcons() {
  const icons = new Map();
  let root;
  try {
    root = path.dirname(createRequire(import.meta.url).resolve("@heroicons/react/package.json"));
  } catch {
    return icons;
  }
  for (const set of ICON_SETS)
    for (const f of fs.readdirSync(path.join(root, set)).filter((x) => /^\w+Icon\.js$/.test(x))) {
      const drawing = drawingOf(parse(fs.readFileSync(path.join(root, set, f), "utf8"), { sourceType: "script" }));
      if (drawing && !icons.has(drawing)) icons.set(drawing, { name: f.slice(0, -3), set });
    }
  return icons;
}

// The svg attributes and shapes of an icon component, as text
function drawingOf(ast) {
  const parts = [];
  let svg = false;
  traverse(ast, {
    CallExpression(p) {
      const { callee, arguments: args } = p.node;
      if (nameOf(t.isMemberExpression(callee) ? callee.property : callee) !== "createElement" || !t.isStringLiteral(args[0])) return;
      let given = args[1];
      if (args[0].value === "title") return;
      if (args[0].value === "svg") {
        svg = true;
        if (!t.isCallExpression(given) || !t.isObjectExpression(given.arguments[0])) return void parts.push("?");
        given = given.arguments[0];
      }
      if (!t.isObjectExpression(given)) return void parts.push("?");
      parts.push(args[0].value + JSON.stringify(given.properties.map((x) => [nameOf(x.key), t.isStringLiteral(x.value) || t.isNumericLiteral(x.value) ? x.value.value : "="])));
    },
  });
  return svg && !parts.includes("?") ? parts.join("\n") : null;
}

export function shareHelpers(files, icons = installedIcons()) {
  const stats = { process: 0, joiners: 0, icons: 0, calls: 0, imports: 0, defaults: 0 };
  const asts = new Map([...files].map(([rel, code]) => [rel, parseCode(code)]));
  const changed = new Set();
  const gone = new Set();

  // which files hand out a joiner, under which name
  const handed = new Map();
  const add = (rel, name) => {
    if (!handed.has(rel)) handed.set(rel, new Set());
    if (handed.get(rel).has(name)) return false;
    handed.get(rel).add(name);
    return true;
  };
  const isHanded = (rel, name) => rel && handed.get(rel)?.has(name);
  const locals = new Map([...asts.keys()].map((rel) => [rel, new Set()]));
  for (const [rel, ast] of asts)
    for (const s of ast.program.body) {
      const d = t.isExportNamedDeclaration(s) ? s.declaration : s;
      if (!isJoiner(d)) continue;
      locals.get(rel).add(d.id.name);
      if (d !== s) add(rel, d.id.name);
    }
  for (let more = true; more; ) {
    more = false;
    for (const [rel, ast] of asts)
      for (const s of ast.program.body) {
        const from = s.source && pathOf(rel, s.source.value);
        if (t.isExportAllDeclaration(s)) for (const name of handed.get(from) ?? []) more = add(rel, name) || more;
        if (t.isImportDeclaration(s)) for (const x of s.specifiers) if (t.isImportSpecifier(x) && isHanded(from, nameOf(x.imported)) && !locals.get(rel).has(x.local.name)) (locals.get(rel).add(x.local.name), (more = true));
        if (t.isExportNamedDeclaration(s)) for (const x of s.specifiers) if (s.source ? isHanded(from, nameOf(x.local)) : locals.get(rel).has(nameOf(x.local))) more = add(rel, nameOf(x.exported)) || more;
      }
  }

  for (const [rel, ast] of asts) {
    const mine = locals.get(rel);
    const body = ast.program.body;
    if (mine.size || handed.has(rel)) {
      let blocked = false;
      const uses = [];
      const bindings = new Set();
      traverse(ast, {
        Program(p) {
          for (const name of mine) bindings.add(p.scope.getBinding(name));
          p.stop();
        },
      });
      traverse(ast, {
        Identifier(p) {
          if (!mine.has(p.node.name) || !p.isReferencedIdentifier() || !bindings.has(p.scope.getBinding(p.node.name)) || p.parentPath.isExportSpecifier()) return;
          const other = p.scope.getBinding(HELPER);
          if (other && !bindings.has(other)) blocked = true;
          uses.push(p);
        },
      });
      if (blocked) throw new Error(`shared-helpers: ${rel} already uses the name ${HELPER} for something else`);
      for (const p of uses) {
        if (p.parentPath.isObjectProperty({ shorthand: true })) p.parent.shorthand = false;
        p.replaceWith(t.identifier(HELPER));
      }
      let before = -1;
      const keep = [];
      for (const s of body) {
        const d = t.isExportNamedDeclaration(s) ? s.declaration : s;
        if (isJoiner(d)) {
          stats.joiners++;
          continue;
        }
        const from = s.source && pathOf(rel, s.source.value);
        if (t.isImportDeclaration(s)) {
          const had = s.specifiers.length;
          s.specifiers = s.specifiers.filter((x) => !(t.isImportSpecifier(x) && isHanded(from, nameOf(x.imported))));
          if (had && !s.specifiers.length) {
            if (before < 0) before = keep.length;
            // the module still has to load where it did, unless all it had was the helper
            if (!onlyJoiners(asts.get(from))) keep.push(s);
            continue;
          }
        }
        if (t.isExportNamedDeclaration(s) && s.specifiers.length) {
          s.specifiers = s.specifiers.filter((x) => !(s.source ? isHanded(from, nameOf(x.local)) : mine.has(nameOf(x.local))));
          if (!s.specifiers.length) continue;
        }
        keep.push(s);
      }
      if (uses.length) {
        const at = before >= 0 ? before : keep.findLastIndex((s) => t.isImportDeclaration(s)) + 1;
        keep.splice(at, 0, t.importDeclaration([t.importSpecifier(t.identifier(HELPER), t.identifier(HELPER))], t.stringLiteral(linkTo(rel, HELPER_FILE))));
      }
      ast.program.body = keep;
      changed.add(rel);
      if (!keep.length) gone.add(rel);
    }
  }

  // `export function createXIcon() { return forwardRef(..createElement("svg"..)) }` and the one file that calls it
  for (const [rel, ast] of asts) {
    const [first, second] = ast.program.body;
    if (ast.program.body.length !== 2 || !t.isImportDeclaration(first) || first.source.value !== "react" || !t.isFunctionDeclaration(second.declaration)) continue;
    const icon = icons.get(drawingOf(ast));
    if (!icon) continue;
    const maker = second.declaration.id.name;
    const users = [...asts].filter(([user, a]) => a.program.body.some((s) => s.source && pathOf(user, s.source.value) === rel));
    if (users.length !== 1) continue;
    const [user, a] = users[0];
    const calls = a.program.body.filter((s) => t.isVariableDeclaration(s) && s.declarations.length === 1 && t.isCallExpression(s.declarations[0].init) && t.isIdentifier(s.declarations[0].init.callee, { name: maker }));
    if (calls.length !== 1) continue;
    const local = calls[0].declarations[0].id.name;
    a.program.body = a.program.body.filter((s) => s !== calls[0]);
    const importers = [...asts].flatMap(([file, b]) => b.program.body.filter((s) => t.isImportDeclaration(s) && pathOf(file, s.source.value) === user && s.specifiers.some((x) => t.isImportSpecifier(x) && nameOf(x.imported) === local)).map((s) => [file, b, s]));
    const passedOn = [...asts].some(([file, b]) => b.program.body.some((s) => t.isExportNamedDeclaration(s) && s.source && pathOf(file, s.source.value) === user && s.specifiers.some((x) => nameOf(x.local) === local)));
    a.program.body = a.program.body.filter((s) => !(s.source && pathOf(user, s.source.value) === rel));
    // every file that shows the icon imports it from the package itself
    if (!passedOn)
      for (const [file, b, s] of importers) {
        const mine = s.specifiers.find((x) => t.isImportSpecifier(x) && nameOf(x.imported) === local).local.name;
        s.specifiers = s.specifiers.filter((x) => !(t.isImportSpecifier(x) && nameOf(x.imported) === local));
        importIcon(b, mine, icon);
        changed.add(file);
      }
    if (!passedOn) for (const s of a.program.body) if (t.isExportNamedDeclaration(s) && !s.source) s.specifiers = s.specifiers.filter((x) => nameOf(x.local) !== local);
    a.program.body = a.program.body.filter((s) => !t.isExportNamedDeclaration(s) || s.declaration || s.specifiers.length);
    if (passedOn || usesName(a, local)) importIcon(a, local, icon);
    gone.add(rel);
    changed.add(user);
    stats.icons++;
  }

  for (const [rel, ast] of asts) {
    if (gone.has(rel)) continue;
    const left = ast.program.body.filter((s) => !(((t.isImportDeclaration(s) && !s.specifiers.length) || t.isExportAllDeclaration(s)) && gone.has(pathOf(rel, s.source.value))));
    if (left.length !== ast.program.body.length) {
      ast.program.body = left;
      changed.add(rel);
    }
    if (bareProcess(ast)) {
      stats.process++;
      changed.add(rel);
    }
    const quiet = ast.program.body.filter((s) => t.isImportDeclaration(s) && !s.specifiers.length && QUIET.has(s.source.value));
    if (quiet.length) {
      ast.program.body = ast.program.body.filter((s) => !quiet.includes(s));
      stats.imports += quiet.length;
      changed.add(rel);
    }
    traverse(ast, {
      ImportDefaultSpecifier(p) {
        const wanted = DEFAULTS[p.parent.source.value];
        if (!wanted || p.node.local.name === wanted) return;
        let free = true;
        p.scope.getProgramParent().path.traverse({
          Scope(inner) {
            if (inner.scope.hasOwnBinding(wanted)) free = false;
          },
        });
        if (!free || p.scope.hasBinding(wanted, true)) return;
        p.scope.rename(p.node.local.name, wanted);
        stats.defaults++;
        changed.add(rel);
      },
      CallExpression(p) {
        const c = p.node.callee;
        if (!t.isSequenceExpression(c) || c.expressions.length !== 2 || !t.isNumericLiteral(c.expressions[0], { value: 0 }) || !t.isIdentifier(c.expressions[1]) || c.expressions[1].name === "eval") return;
        p.node.callee = c.expressions[1];
        stats.calls++;
        changed.add(rel);
      },
    });
  }
  const out = new Map();
  for (const rel of changed) if (!gone.has(rel)) out.set(rel, print(asts.get(rel)));
  if (stats.joiners) out.set(HELPER_FILE, HELPER_TEXT);
  return { files: out, gone, stats };
}
// Only when every use of the import is `X.default.` something and nothing else in the file is called `process`.
export function bareProcess(ast) {
  const at = ast.program.body.findIndex((s) => t.isImportDeclaration(s) && s.source.value === "process");
  const names = at < 0 ? [] : ast.program.body[at].specifiers;
  if (names.length !== 1 || !t.isImportNamespaceSpecifier(names[0])) return false;
  let uses;
  let taken = false;
  traverse(ast, {
    Program(p) {
      p.scope.crawl();
      uses = p.scope.getBinding(names[0].local.name)?.referencePaths ?? [];
    },
    Scope: (p) => void (taken ||= p.scope.hasOwnBinding("process")),
  });
  const viaDefault = (r) => t.isMemberExpression(r.parent, { object: r.node, computed: false }) && r.parent.property.name === "default";
  if (taken || !uses.length || !uses.every(viaDefault)) return false;
  for (const r of uses) r.parentPath.replaceWith(t.identifier("process"));
  ast.program.body.splice(at, 1);
  return true;
}
function usesName(ast, name) {
  let used = false;
  traverse(ast, { ReferencedIdentifier: (p) => void (used ||= p.node.name === name) });
  return used;
}
function importIcon(ast, local, { name, set }) {
  const at = ast.program.body.findLastIndex((s) => t.isImportDeclaration(s)) + 1;
  const clash = local !== name && gen(ast).code.match(new RegExp(`\\b${name}\\b`));
  ast.program.body.splice(at, 0, t.importDeclaration([t.importSpecifier(t.identifier(local), t.identifier(name))], t.stringLiteral(`@heroicons/react/${set}`)));
  if (local === name || clash) return;
  traverse(ast, {
    Program(p) {
      p.scope.crawl();
      if (!ast.program.body.some((s) => t.isExportNamedDeclaration(s) && s.specifiers.some((x) => nameOf(x.local) === local))) p.scope.rename(local, name);
      p.stop();
    },
  });
}
const onlyJoiners = (ast) => Boolean(ast) && ast.program.body.every((s) => isJoiner(t.isExportNamedDeclaration(s) ? s.declaration : s));

export function run(dir) {
  const files = new Map();
  for (const rel of fs.readdirSync(dir, { recursive: true }).filter((x) => x.endsWith(".jsx")).sort()) files.set(rel.split(path.sep).join("/"), fs.readFileSync(path.join(dir, rel), "utf8"));
  const result = shareHelpers(files);
  // removals first: on a Mac `ui/JoinClassNames.jsx` and `ui/joinClassNames.jsx` are one file
  for (const rel of result.gone) fs.rmSync(path.join(dir, rel));
  for (const [rel, code] of result.files) fs.writeFileSync(path.join(dir, rel), code);
  // the recovery index lists the joiner by path
  const index = path.join(dir, "index.json");
  if (fs.existsSync(index)) fs.writeFileSync(index, fs.readFileSync(index, "utf8").replaceAll("modules/ui/JoinClassNames.jsx", "modules/ui/joinClassNames.jsx"));
  return { ...result.stats, removedFiles: result.gone.size };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) console.log("shared-helpers:", JSON.stringify(run(process.argv[2])));
