/**
 * Replaces npm packages that were compiled into the app's own modules with the
 * published package.
 *
 * The export keeps a few libraries as plain source inside app chunks, so they
 * came back as project files with invented names. Each entry below was matched
 * to a release by reading the two side by side; tests/bundled-packages.test.mjs
 * runs the recovered code and the package against the same inputs.
 *
 *   import { uuidv4 } from "../state/UuidUtilities.jsx"
 *   -> import { v4 as uuidv4 } from "uuid"
 *
 * The recovered copy is deleted. Bare imports of it are dropped because none of
 * these libraries does anything on load.
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import generateModule from "@babel/generator";
import * as t from "@babel/types";

const traverse = traverseModule.default ?? traverseModule;
const generate = generateModule.default ?? generateModule;

/** module -> package, and for each export: [name in the package, local name to use]. */
export const PACKAGES = {
  "state/UuidUtilities.jsx": { from: "uuid", exports: { uuidv4: ["v4", "uuidv4"] } },
  "account/WebCryptoUtilities.jsx": { from: "jose", exports: { WebCryptoUtilities: ["decodeJwt", "decodeJwt"] } },
  "attachments/FileAcceptMatcher.jsx": { from: "attr-accept", exports: {} },
  "state/EventEmitterAdapter.jsx": { from: "eventemitter3", exports: { EventEmitter: ["default", "EventEmitter"] } },
  "state/AsyncPriorityQueue.jsx": { from: "p-queue", exports: { AsyncPriorityQueue: ["default", "PQueue"] } },
  "ui/IntersectionObserverUtilities.jsx": {
    from: "react-intersection-observer",
    exports: { InView: ["InView", "InView"], useInView: ["useInView", "useInView"] },
  },
  "ChatPageParts/ChatWorkspaceHandlers/chatWorkspaceHandler.jsx": {
    from: "use-exit-intent",
    exports: { chatWorkspaceHandler: ["useExitIntent", "useExitIntent"] },
    // The library was scattered through the chat page, with its own js-cookie and esbuild's object helpers.
    parts: [
      "ChatPageParts/data/exitIntentSettings.jsx",
      "ChatPageParts/helpers/addActivityListeners.jsx",
      "ChatPageParts/helpers/callback12.jsx",
      "ChatPageParts/helpers/callback9.jsx",
      "ChatPageParts/helpers/createDebouncedTrigger.jsx",
      "ChatPageParts/helpers/runContextualHandler.jsx",
      "ChatPageParts/helpers/spreadValues.jsx",
    ],
    bindings: {
      "ChatPage.jsx": [
        "jsCookie",
        "defineProperty",
        "defineProperties",
        "getOwnPropertyDescriptors",
        "getOwnPropertySymbols",
        "hasOwnProperty",
        "propertyIsEnumerable",
      ],
    },
  },
};

const parseModule = (code) => parse(code, { sourceType: "module", plugins: ["jsx"] });

/**
 * Takes the rest of a library out of a module that also holds app code: the
 * listed bindings and everything passed to or from the library's own files.
 */
export function retireBindings(code, rel, parts, names = []) {
  const isPart = (source) => source?.startsWith(".") && parts.includes(path.posix.join(path.posix.dirname(rel), source));
  if (!names.length && !parts.some((part) => code.includes(path.posix.basename(part)))) return { code, count: 0 };
  const ast = parseModule(code);
  const body = ast.program.body;
  const gone = new Set(names);
  let count = 0;
  for (const item of body)
    if (t.isImportDeclaration(item) && isPart(item.source.value)) for (const spec of item.specifiers) gone.add(spec.local.name);
  ast.program.body = body.filter((item) => {
    if (item.source && isPart(item.source.value)) return count++, false;
    if (t.isExportNamedDeclaration(item) && !item.declaration && !item.source) {
      const kept = item.specifiers.filter((spec) => !gone.has(spec.local.name));
      count += item.specifiers.length - kept.length;
      if (item.specifiers.length && !kept.length) return false;
      item.specifiers = kept;
    }
    if (t.isVariableDeclaration(item) && item.declarations.length === 1 && gone.has(item.declarations[0].id.name)) return count++, false;
    return true;
  });
  if (!count) return { code, count };
  traverse(ast, {
    Program(program) {
      for (const name of gone)
        if (program.scope.hasGlobal(name) || program.scope.hasOwnBinding(name)) throw Error(`${rel}: ${name} is still in use`);
      program.stop();
    },
  });
  return { code: generate(ast, { jsescOption: { minimal: true } }).code + "\n", count };
}

/** Rewrites one file. `packages` is keyed by path relative to the module root. */
export function replaceBundled(code, rel, packages = PACKAGES) {
  if (!Object.keys(packages).some((key) => code.includes(path.posix.basename(key)))) return { code, count: 0 };
  const ast = parseModule(code);
  const target = (source) => {
    if (!source?.startsWith(".")) return null;
    const file = path.posix.join(path.posix.dirname(rel), source);
    return packages[file] ? { file, ...packages[file] } : null;
  };
  let count = 0;
  traverse(ast, {
    Program(program) {
      for (const item of program.get("body")) {
        if (item.isExportAllDeclaration() || item.isExportNamedDeclaration()) {
          if (target(item.node.source?.value)) throw Error(`${rel}: re-exports ${item.node.source.value}`);
          continue;
        }
        if (!item.isImportDeclaration()) continue;
        const hit = target(item.node.source.value);
        if (!hit) continue;
        count++;
        if (!item.node.specifiers.length) {
          item.remove();
          continue;
        }
        item.node.specifiers = item.node.specifiers.map((spec) => {
          const name = t.isImportSpecifier(spec) ? (spec.imported.name ?? spec.imported.value) : null;
          const known = name && hit.exports[name];
          if (!known) throw Error(`${rel}: no package export known for ${name ?? spec.type} of ${hit.file}`);
          const [imported, wanted] = known;
          let local = spec.local.name;
          if (local === name && local !== wanted) {
            const free = !program.scope.hasGlobal(wanted) && !program.scope.hasReference(wanted);
            if (free) {
              program.scope.rename(local, wanted);
              local = wanted;
            }
          }
          return imported === "default"
            ? t.importDefaultSpecifier(t.identifier(local))
            : t.importSpecifier(t.identifier(local), t.identifier(imported));
        });
        item.node.source = t.stringLiteral(hit.from);
      }
      program.stop();
    },
  });
  // The same package may already be imported here (uuid's v5 beside v4).
  const first = new Map();
  ast.program.body = ast.program.body.filter((item) => {
    if (!t.isImportDeclaration(item) || !item.specifiers.length) return true;
    if (item.specifiers.some((spec) => t.isImportNamespaceSpecifier(spec))) return true;
    const seen = first.get(item.source.value);
    if (!seen) {
      first.set(item.source.value, item);
      return true;
    }
    const clash = [seen, item].every((node) => node.specifiers.some((spec) => t.isImportDefaultSpecifier(spec)));
    if (clash || !Object.values(packages).some((pack) => pack.from === item.source.value)) return true;
    seen.specifiers.push(...item.specifiers);
    seen.specifiers.sort((a, b) => t.isImportDefaultSpecifier(b) - t.isImportDefaultSpecifier(a));
    return false;
  });
  if (!count) return { code, count };
  return { code: generate(ast, { jsescOption: { minimal: true } }).code + "\n", count };
}

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1)).flatMap((item) => {
    const full = path.join(dir, item.name);
    return item.isDirectory() ? walk(full) : /\.jsx?$/.test(item.name) ? [full] : [];
  });

export function run(dir, packages = PACKAGES) {
  const list = Object.values(packages);
  const parts = list.flatMap((pack) => pack.parts ?? []);
  const retired = [...Object.keys(packages), ...parts];
  for (const key of retired) if (!fs.existsSync(path.join(dir, key))) throw Error(`bundled-packages: ${key} is missing`);
  let files = 0;
  let imports = 0;
  for (const file of walk(dir)) {
    const rel = path.relative(dir, file).split(path.sep).join("/");
    if (retired.includes(rel)) continue;
    const code = fs.readFileSync(file, "utf8");
    const rest = retireBindings(code, rel, parts, list.flatMap((pack) => pack.bindings?.[rel] ?? []));
    const out = replaceBundled(rest.code, rel, packages);
    if (!out.count && !rest.count) continue;
    files++;
    imports += out.count;
    fs.writeFileSync(file, out.code);
  }
  for (const key of retired) fs.rmSync(path.join(dir, key));
  return { bundledPackages: { removed: retired.length, files, imports } };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  console.log(JSON.stringify(run(path.resolve(process.argv[2] ?? "source/modules"))));
