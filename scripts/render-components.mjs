// Turns `renderX({ ... })` helpers into real components: `<X ... />`.
//
//   node scripts/render-components.mjs <modules dir>
//
// The `views` pass moved big JSX expressions into functions named `renderSomething` that the
// parent calls inline: `{renderSomething({ a, b })}`. This pass makes them components, so the
// call site reads `<Something a={a} b={b} />`. A helper is converted only when all of this holds:
//   - it is `export function renderX(param)` with no param, an identifier or an object pattern,
//     and its body uses no hook, `this`, `arguments`, `await` or `yield`;
//   - the file is only imported by name (`import { renderX } from`), never through `export *`,
//     a namespace, a default import or a dynamic `import()`;
//   - every use is a direct call with one object literal argument (or none when the helper takes
//     none), either in JSX child position (`{renderX(...)}`) or returned from a sync function, also
//     through the branches of `? :`, `&&` and `||`. Keys must be plain names, not `key` and not
//     computed. `ref` is fine: React 19 passes it to a function component as an ordinary prop;
//   - the new name (`X`, or `XView` when `X` is taken) is free in the declaring file and at every call.
// Evaluation of the helper body moves from the caller's render into the new component's render.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import * as t from "@babel/types";
import { print, jsxFiles } from "./extract.mjs";

const traverse = traverseModule.default || traverseModule;
const OPTIONS = { sourceType: "module", plugins: ["jsx"] };
const NAME = /^render([A-Z]\w*)$/;
const HOOK = /^use[A-Z0-9]/;
const ATTRIBUTE = /^[A-Za-z_$][\w$-]*$/;
// Helpers that take positional values instead of one object. The names are chosen by hand from the
// helper body (the generator cannot infer them); the helper's parameters are renamed to them.
const POSITIONAL = { renderFeatureDescription: ["features", "i18n"] };

const resolve = (from, spec, files) => {
  if (!spec.startsWith(".")) return null;
  const base = path.posix.normalize(path.posix.join(path.posix.dirname(from), spec));
  return [base, base + ".jsx", base + "/index.jsx"].find((f) => files.has(f)) || null;
};

// Direct call in a JSX child slot or returned from a function, through conditional and logical
// branches only.
function childSlot(callPath) {
  let p = callPath;
  for (;;) {
    const up = p.parentPath;
    if (!up) return null;
    if (up.isConditionalExpression() && (up.node.consequent === p.node || up.node.alternate === p.node)) p = up;
    else if (up.isLogicalExpression() && up.node.right === p.node) p = up;
    else break;
  }
  const up = p.parentPath;
  if (up.isReturnStatement() || (up.isArrowFunctionExpression() && up.node.body === p.node)) return isSyncFunction(up.isReturnStatement() ? up.getFunctionParent() : up) ? up : null;
  if (!up.isJSXExpressionContainer()) return null;
  const owner = up.parentPath;
  return owner.isJSXElement() || owner.isJSXFragment() ? up : null;
}

// A returned call becomes a returned element: the same kind of value, built when React renders it.
// An async or generator function returns something else, so it is left alone.
function isSyncFunction(fn) {
  return !!fn && !fn.node.async && !fn.node.generator;
}

function attributeValue(value) {
  if (t.isStringLiteral(value) && !/["\\&<>{}\n\r]/.test(value.value)) return t.stringLiteral(value.value);
  if (t.isBooleanLiteral(value) && value.value) return null;
  return t.jsxExpressionContainer(value);
}

function propsOf(arg) {
  if (!arg) return [];
  const attrs = [];
  if (!t.isObjectExpression(arg)) return null;
  for (const prop of arg.properties) {
    if (t.isSpreadElement(prop)) {
      attrs.push(t.jsxSpreadAttribute(prop.argument));
      continue;
    }
    if (!t.isObjectProperty(prop) || prop.computed) return null;
    const key = t.isIdentifier(prop.key) ? prop.key.name : t.isStringLiteral(prop.key) ? prop.key.value : null;
    if (!key || !ATTRIBUTE.test(key) || key === "key") return null;
    if (!t.isExpression(prop.value)) return null;
    const value = attributeValue(prop.value);
    attrs.push(t.jsxAttribute(t.jsxIdentifier(key), value));
  }
  return attrs;
}

// `renderX(a, b)` with names `["p", "q"]` becomes the attributes `p={a} q={b}`.
function positionalProps(args, names) {
  if (args.length !== names.length || !args.every((a) => t.isExpression(a))) return null;
  return args.map((a, k) => t.jsxAttribute(t.jsxIdentifier(names[k]), attributeValue(a)));
}

function inspectHelper(path_, positional) {
  const fn = path_.node;
  let ok = !fn.async && !fn.generator;
  if (positional) {
    ok = ok && fn.params.length === positional.length && fn.params.every((q) => t.isIdentifier(q));
    // The new prop names must not collide with anything the body can see.
    // Reusing the parameter's own name at the same position is fine.
    if (ok && positional.some((n, k) => fn.params[k].name !== n && (path_.scope.hasBinding(n) || path_.scope.hasGlobal(n)))) ok = false;
  } else {
    ok = ok && fn.params.length <= 1;
    const param = fn.params[0];
    if (param && !t.isObjectPattern(param) && !t.isIdentifier(param)) ok = false;
  }
  if (!ok) return false;
  // `await` and `yield` belong to the nearest function; `this` and `arguments` to the nearest
  // non-arrow function. Only the ones that belong to the helper itself block the conversion.
  const own = (p, arrowsCount) => {
    let f = p.getFunctionParent();
    while (f && !arrowsCount && f.isArrowFunctionExpression()) f = f.getFunctionParent();
    return f && f.node === fn;
  };
  path_.traverse({
    ThisExpression(p) {
      if (own(p, false)) ok = false;
    },
    Identifier(id) {
      if (id.node.name === "arguments" && id.isReferencedIdentifier() && own(id, false)) ok = false;
    },
    CallExpression(call) {
      const c = call.node.callee;
      if ((t.isIdentifier(c) && HOOK.test(c.name)) || (t.isMemberExpression(c) && t.isIdentifier(c.property) && HOOK.test(c.property.name))) ok = false;
    },
    AwaitExpression(p) {
      if (own(p, true)) ok = false;
    },
    YieldExpression(p) {
      if (own(p, true)) ok = false;
    },
  });
  return ok;
}

export function convertRenderHelpers(sources, positionalNames = POSITIONAL) {
  const files = new Set(Object.keys(sources));
  const asts = new Map();
  const parsed = (file) => {
    if (!asts.has(file)) asts.set(file, parse(sources[file], OPTIONS));
    return asts.get(file);
  };
  const stats = { candidates: 0, converted: 0, sites: 0, skipped: {} };
  const skip = (why) => (stats.skipped[why] = (stats.skipped[why] || 0) + 1);

  // 1. Candidate declarations.
  const candidates = new Map(); // file -> { name, component }
  for (const file of files) {
    if (!sources[file].includes("export function render")) continue;
    const ast = parsed(file);
    for (const node of ast.program.body) {
      if (!t.isExportNamedDeclaration(node) || !t.isFunctionDeclaration(node.declaration) || !node.declaration.id) continue;
      const m = NAME.exec(node.declaration.id.name);
      if (!m) continue;
      stats.candidates++;
      if (candidates.has(file)) {
        skip("two helpers in one file");
        candidates.delete(file);
        continue;
      }
      candidates.set(file, { name: node.declaration.id.name, component: m[1], node, positional: positionalNames[node.declaration.id.name] || null });
    }
  }
  if (!candidates.size) return { changed: {}, stats };

  // 2. Files that re-export a candidate by the same name (`export { renderX } from`, or `export *`
  // of such a file) are hubs: an import through a hub is a use of the candidate. Any other kind of
  // re-export refuses the candidate.
  const aliasOf = new Map(); // hub file -> candidate file
  const hubOf = new Map(); // export specifier -> its file
  const hubSpecs = new Map(); // candidate file -> [export specifiers to rename]
  for (const file of candidates.keys()) {
    aliasOf.set(file, file);
    hubSpecs.set(file, []);
  }
  const refused = new Map();
  const refuse = (file, why) => {
    if (!refused.has(file)) refused.set(file, why);
  };
  for (let grew = true; grew; ) {
    grew = false;
    for (const file of files) {
      if (aliasOf.has(file) || !/\bexport\b/.test(sources[file])) continue;
      for (const node of parsed(file).program.body) {
        if (!node.source || !(t.isExportAllDeclaration(node) || t.isExportNamedDeclaration(node))) continue;
        const target = resolve(file, node.source.value, files);
        const cf = target && aliasOf.get(target);
        if (!cf) continue;
        const wanted = candidates.get(cf).name;
        if (t.isExportAllDeclaration(node)) {
          aliasOf.set(file, cf);
          grew = true;
          continue;
        }
        const own = node.specifiers.filter((q) => t.isExportSpecifier(q) && (t.isIdentifier(q.local) ? q.local.name : q.local.value) === wanted);
        for (const q of own) {
          const exported = t.isIdentifier(q.exported) ? q.exported.name : q.exported.value;
          if (exported !== wanted) refuse(cf, "re-exported under another name");
          else {
            hubSpecs.get(cf).push(q);
            hubOf.set(q, file);
            if (!aliasOf.has(file)) {
              aliasOf.set(file, cf);
              grew = true;
            }
          }
        }
      }
    }
  }

  // 3. Every file that mentions a candidate's module, or a hub of it.
  const uses = new Map([...candidates.keys()].map((f) => [f, []]));
  for (const file of files) {
    const text = sources[file];
    if (!/\bimport\b|\bexport\b/.test(text)) continue;
    const ast = parsed(file);
    for (const node of ast.program.body) {
      const spec = (t.isImportDeclaration(node) || t.isExportAllDeclaration(node) || (t.isExportNamedDeclaration(node) && node.source)) && node.source?.value;
      if (!spec) continue;
      const target = resolve(file, spec, files);
      const cf = target && aliasOf.get(target);
      if (!cf) continue;
      const direct = target === cf;
      if (t.isImportDeclaration(node)) {
        if (!node.specifiers.length) continue;
        const wanted = candidates.get(cf).name;
        for (const s of node.specifiers) {
          if (t.isImportNamespaceSpecifier(s)) refuse(cf, "namespace import");
          else if (t.isImportDefaultSpecifier(s)) {
            if (direct) refuse(cf, "default import");
          } else if ((t.isIdentifier(s.imported) ? s.imported.name : s.imported.value) === wanted) uses.get(cf).push({ file, node, spec: s });
        }
      } else if (t.isExportNamedDeclaration(node) && node.specifiers.some((q) => t.isExportNamespaceSpecifier(q))) refuse(cf, "namespace re-export");
    }
    if (text.includes("import(")) {
      traverse(ast, {
        Import(p) {
          const arg = p.parent.arguments?.[0];
          if (!t.isStringLiteral(arg)) return;
          const target = resolve(file, arg.value, files);
          if (target && aliasOf.has(target)) refuse(aliasOf.get(target), "dynamic import");
        },
      });
    }
  }
  traverse.cache.clear();

  // 4. Check each candidate and its uses.
  const plan = [];
  for (const [file, cand] of candidates) {
    if (refused.has(file)) {
      skip(refused.get(file));
      continue;
    }
    if (!uses.get(file).length) {
      skip("never imported");
      continue;
    }
    const declAst = parsed(file);
    let helperOk = false;
    traverse(declAst, {
      Program(p) {
        const fnPath = p.get("body").find((b) => b.isExportNamedDeclaration() && b.node.declaration === cand.node.declaration)?.get("declaration");
        if (!fnPath) return;
        helperOk = inspectHelper(fnPath, cand.positional);
        const binding = p.scope.getBinding(cand.name);
        if (binding && binding.referencePaths.some((r) => !r.isExportNamedDeclaration() && !r.parentPath?.isExportNamedDeclaration())) helperOk = false; // used inside its own file
        p.stop();
      },
    });
    traverse.cache.clear();
    if (!helperOk) {
      skip("helper body or use in own file");
      continue;
    }
    const takesParam = cand.node.declaration.params.length > 0;
    // `X` first; when that name is taken (often by the component that calls the helper), `XView`.
    let chosen = null;
    let why = "component name taken in declaring file";
    for (const name of [cand.component, cand.component + "View"]) {
      let declTaken = false;
      traverse(declAst, {
        Program(p) {
          declTaken = p.scope.hasBinding(name) || p.scope.hasGlobal(name);
          p.stop();
        },
      });
      traverse.cache.clear();
      if (declTaken) continue;
      // A hub (re-exporting file) that already mentions the name would clash on `export *`.
      if ([...aliasOf].some(([hub, cf]) => cf === file && hub !== file && new RegExp(`\\b${name}\\b`).test(sources[hub].replace(/"[^"]*"|'[^']*'/g, "")))) continue;
      const rewrites = [];
      let good = true;
      for (const use of uses.get(file)) {
        const ast = parsed(use.file);
        const local = use.spec.local.name;
        let taken = false;
        traverse(ast, {
          Program(p) {
            taken = p.scope.hasGlobal(name);
            const binding = p.scope.getBinding(local);
            if (!binding) {
              good = false;
              return;
            }
            for (const ref of binding.referencePaths) {
              const call = ref.parentPath;
              if (!call.isCallExpression() || call.node.callee !== ref.node) {
                good = false;
                return;
              }
              const slot = childSlot(call);
              const args = call.node.arguments;
              const attrs = !slot ? null : cand.positional ? positionalProps(args, cand.positional) : args.length <= 1 ? propsOf(args[0]) : null;
              if (!attrs || (!cand.positional && ((takesParam && !args.length) || (!takesParam && args.length)))) {
                good = false;
                return;
              }
              const clash = call.scope.getBinding(name);
              if (clash && clash !== binding) {
                good = false;
                return;
              }
              rewrites.push({ call, attrs });
            }
            p.stop();
          },
        });
        if (taken) good = false;
        if (!good) break;
      }
      traverse.cache.clear();
      if (good) {
        chosen = { name, rewrites };
        break;
      }
      why = "a use is not a plain JSX child call";
    }
    if (!chosen) {
      skip(why);
      continue;
    }
    cand.component = chosen.name;
    plan.push({ file, cand, uses: uses.get(file), rewrites: chosen.rewrites });
  }

  // 5. Apply. The ASTs are fresh traversals, so re-find the call nodes by identity.
  const changed = {};
  for (const item of plan) {
    const { file, cand } = item;
    // declaration
    cand.node.declaration.id.name = cand.component;
    changed[file] = true;
    if (cand.positional) {
      // Parameters become one destructured props object under the chosen names.
      traverse(parsed(file), {
        FunctionDeclaration(fp) {
          if (fp.node !== cand.node.declaration) return;
          fp.node.params.forEach((q, k) => fp.scope.rename(q.name, cand.positional[k]));
          fp.node.params = [t.objectPattern(cand.positional.map((n) => t.objectProperty(t.identifier(n), t.identifier(n), false, true)))];
          fp.stop();
        },
      });
      traverse.cache.clear();
    }
    for (const q of hubSpecs.get(file)) {
      q.local = t.identifier(cand.component);
      q.exported = t.identifier(cand.component);
      changed[hubOf.get(q)] = true;
    }
    for (const use of item.uses) {
      use.spec.imported = t.identifier(cand.component);
      use.spec.local = t.identifier(cand.component);
      changed[use.file] = true;
    }
    for (const { call, attrs } of item.rewrites) {
      const element = t.jsxElement(
        t.jsxOpeningElement(t.jsxIdentifier(cand.component), attrs, true),
        null,
        [],
        true,
      );
      // `{renderX(...)}` becomes plain `<X />`; braces stay when the call sits in `? :`, `&&` or `||`.
      const slot = call.parentPath;
      if (slot.isJSXExpressionContainer() && (slot.parentPath.isJSXElement() || slot.parentPath.isJSXFragment())) slot.replaceWith(element);
      else call.replaceWith(element);
      stats.sites++;
    }
    stats.converted++;
  }
  const out = {};
  for (const file of Object.keys(changed)) out[file] = print(parsed(file));
  return { changed: out, stats };
}

export function convertRenderDir(dir) {
  const sources = {};
  for (const f of jsxFiles(dir)) sources[f.split(path.sep).join("/")] = fs.readFileSync(path.join(dir, f), "utf8");
  const { changed, stats } = convertRenderHelpers(sources);
  for (const [f, code] of Object.entries(changed)) fs.writeFileSync(path.join(dir, f), code);
  return stats;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log("render-components:", JSON.stringify(convertRenderDir(process.argv[2])));
}
