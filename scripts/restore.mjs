import fs from "node:fs";
import path from "node:path";
import { parse } from "@babel/parser";
import traverse from "@babel/traverse";
import generator from "@babel/generator";
import * as t from "@babel/types";
import { vendor } from "./vendors.mjs";
import { renameUtilityMembers, aliasedModule, pascal } from "./utility-aliases.mjs";
const read = (f) => JSON.parse(fs.readFileSync(f)),
  names = read("scripts/names.json"),
  folders = read("scripts/folders.json"),
  roles = read("scripts/roles.json");
const utilityNames = read("scripts/utility-names.json");
Object.assign(roles.ChatPage, {
  lO: "MessageHistory",
  hG: "ChatController",
  rF: "useDropzone",
});
Object.assign(roles.ChatUtilities, {
  eU: "publicKeyBytes",
  rB: "characterAvatarPaths",
  tM: "defaultChatFeatures",
  tO: "providerToolDefinitions",
  e8: "getModelPrice",
  eX: "sha256Hex",
});
const dir = process.argv[2] || "source/modules",
  out = process.argv[3] || "source/refined";
const report = read(process.argv[4] || "source/recovery.json");
const walk = traverse.default,
  print = (n) =>
    generator.default(n, { jsescOption: { minimal: true }, comments: false })
      .code;
const lower = (s) => s[0].toLowerCase() + s.slice(1);
const rel = (from, to) => {
  let p = path.relative(path.dirname(from), to);
  return p.startsWith(".") ? p : "./" + p;
};
const files = {},
  publicNames = {},
  origin = {},
  stats = { renamed: 0, parts: 0, catalogs: 0 };
const save = (p, s) => {
  fs.mkdirSync(path.dirname(out + "/" + p), { recursive: true });
  fs.writeFileSync(out + "/" + p, s + "\n");
};
Object.assign(roles.ChatUtilities, {
  eq: "textEncoder",
  eN: "jsonByteLength",
  eW: "exceedsStorageAllowance",
  eH: "defaultSystemPrompt",
  ez: "defaultModelId",
  eK: "suggestedModelIds",
  eQ: "verifyLicenseToken",
  eV: "examplesFolderId",
});
roles.AccountSecuritySection = { M: "AccountSecurity" };
roles.ApiErrorTranslations = { t: "errorMessages" };
for (let [id, meta] of Object.entries(report.modules)) {
  let name = names[id] || meta.name,
    folder = folders[name] || "";
  const file = path.join(folder, name + ".jsx");
  files[meta.name + ".jsx"] = file;
  origin[file] = meta.name;
  meta.path = "modules/" + file;
  meta.name = name;
  let idx = 0;
  for (let key of meta.ids) {
    publicNames[key] = key == id ? name + "Api" : name + "Section" + ++idx;
  }
}
const alias = (id) =>
  publicNames[id] ||
  pascal(
    (vendor[id] || "")
      .split(" ")[0]
      .replace(/^@/, "")
      .replace(/\.jsx?$/, ""),
  ) ||
  "Dependency";
const fnOrNode = (node) => node.init || node;
const safe = (n) =>
  n &&
  !["arguments", "eval", "undefined", "NaN", "Infinity"].includes(n) &&
  /^[A-Za-z_$][\w$]*$/.test(n) &&
  t.isValidIdentifier(n);
const lineCount = (n) => (n.loc ? n.loc.end.line - n.loc.start.line : 0);
function semantic(ast, base, source) {
  let changed = new Map(),
    used = new Set(),
    scoped = new Map(),
    program;
  walk(ast, {
    Program(p) {
      program = p;
      for (let k of Object.keys(p.scope.globals)) used.add(k);
    },
    Identifier(p) {
      if (p.isBindingIdentifier() || p.isReferencedIdentifier())
        used.add(p.node.name);
    },
    JSXIdentifier(p) {
      if (!p.parentPath.isJSXAttribute()) used.add(p.node.name);
    },
  });
  function rename(b, name) {
    if (!b || !safe(name) || changed.has(b) || name === b.identifier.name)
      return;
    const group = b.scope;
    let seen = scoped.get(group);
    if (!seen) scoped.set(group, (seen = new Set()));
    let desired = name,
      i = 2;
    while (
      used.has(name) ||
      seen.has(name) ||
      (!group.path.isProgram() && scoped.get(program.scope)?.has(name))
    )
      name = desired + i++;
    seen.add(name);
    changed.set(b, name);
    if (group === program.scope) {
      report.bindings ??= {};
      (report.bindings[base] ??= {})[b.identifier.name] = name;
    }
    stats.renamed++;
  }
  const main = program.scope;
  if (base === "ChatUtilities") {
    for (const m of source.matchAll(
      /get ([\w$]+)\(\)\s*\{\s*return ([\w$]+);/g,
    ))
      if (utilityNames[m[1]]) rename(main.bindings[m[2]], utilityNames[m[1]]);
  }
  for (let [id, name] of Object.entries(roles[base] || {}))
    rename(main.bindings[id], name);
  for (let [key, b] of Object.entries(main.bindings)) {
    let m = key.match(/^(exports|pkg|dep|module)(\d+)$/);
    if (m) {
      let [, kind, id] = m;
      // Turbopack's duplicate aliases (`__imported__module__357287__2`) flatten
      // to `module3572872 = module357287`: the digits are not a module id, so
      // follow the constant alias chain to the module it really names.
      if (kind === "module") id = aliasedModule(main, b) ?? id;
      const name = alias(id);
      rename(
        b,
        kind === "exports"
          ? publicNames[id]
          : kind === "pkg"
            ? name + "Package"
            : kind === "module"
              ? name + "Binding"
              : name + "Import",
      );
      continue;
    }
    if (key.length > 3 && !key.startsWith("_View")) continue;
    let node = b.path.node,
      v = node.init,
      fragment = source.slice(node.start, node.end);
    if (t.isIdentifier(v) && /^dep\d+$/.test(v.name)) {
      const id = v.name.substring(3);
      rename(b, alias(id));
      continue;
    }
    const lazy = fragment.match(/import\(".*?\/([A-Za-z0-9]+)\.jsx"\)/);
    if (lazy && fragment.includes(".default)(")) {
      const route = lazy[1].replace(
        /^module(\d+)$/,
        (_, id) => names[id] || lazy[1],
      );
      rename(b, "Lazy" + route);
      continue;
    }
    if (
      base === "SpeechPlayer" &&
      fragment.includes("onCancelled") &&
      t.isFunction(fnOrNode(node))
    ) {
      rename(
        b,
        fragment.includes("elevenVoice")
          ? "ElevenLabsSpeechPlayer"
          : "OpenAISpeechPlayer",
      );
      continue;
    }
    const hook = fragment.match(
      /^\w+\s*=\s*[^\n]{0,45}\(\s*"(use[A-Z]\w+)"\s*\)/,
    );
    if (hook) {
      rename(b, hook[1]);
      continue;
    }
    let fn = t.isFunction(node) ? node : v;
    let tag = fragment.match(/data-element-id=\{"([a-zA-Z0-9-]{4,65})"/);
    let props =
      fn?.params?.[0]?.properties
        ?.map((x) => x.key?.name)
        .filter(
          (x) =>
            x &&
            ![
              "className",
              "children",
              "style",
              "value",
              "onChange",
              "onClose",
              "onClick",
              "open",
              "setOpen",
              "disabled",
              "id",
              "title",
              "size",
            ].includes(x),
        ) || [];
    let label = tag
      ? pascal(tag[1])
      : props.length
        ? pascal(props.slice(0, 2).join(" "))
        : null;
    if (
      key.startsWith("_View") ||
      (t.isFunction(fn) && fragment.includes("</"))
    ) {
      rename(b, label ? label + "View" : base + "View");
      continue;
    }
    if (t.isFunction(fn) && lineCount(node) > 8) {
      const fields = [
        ...fragment.matchAll(/\.(getItem|setItem)\(\s*["'](?:TM_)?(\w+)/g),
      ];
      let stem = fields.length
        ? (fields[0][1] === "getItem" ? "read" : "store") + pascal(fields[0][2])
        : label
          ? "handle" + label
          : undefined;
      if (stem) rename(b, stem);
    }
  }
  walk(ast, {
    ObjectProperty(p) {
      if (!p.parentPath.isObjectPattern() || p.node.computed) return;
      let k = p.node.key.name ?? p.node.key.value;
      const v = p.node.value,
        local = t.isAssignmentPattern(v) ? v.left : v;
      if (
        t.isIdentifier(local) &&
        local.name.length < 4 &&
        safe(k) &&
        k.length > 2
      )
        rename(p.scope.getBinding(local.name), k === "_" ? "translate" : k);
    },
    VariableDeclarator(p) {
      let { id, init } = p.node;
      if (!init) return;
      let callee = init.callee;
      if (t.isSequenceExpression(callee)) callee = callee.expressions.at(-1);
      const hook = callee?.name || callee?.property?.name;
      const result = hook
        ? changed.get(p.scope.getBinding(hook)) || hook
        : null;
      if (t.isArrayPattern(id)) {
        let [value, setter] = id.elements;
        if (!t.isIdentifier(value)) return;
        let binding = p.scope.getBinding(value.name);
        if (!binding || value.name.length > 3) return;
        let prop = binding.referencePaths
          .map((q) => q.parentPath.parentPath)
          .find(
            (q) =>
              q.isJSXAttribute() &&
              /^[a-z]\w{3,}$/.test(q.node.name.name) &&
              ![
                "value",
                "className",
                "children",
                "style",
                "open",
                "disabled",
                "title",
                "checked",
                "key",
                "ref",
              ].includes(q.node.name.name),
          )?.node.name.name;
        let name =
          result &&
          /^use[A-Z]/.test(result) &&
          !["useState", "useReducer", "useMemo", "useRef"].includes(result)
            ? lower(result.slice(3))
            : prop;
        if (
          !name &&
          t.isBooleanLiteral(init.arguments?.[0]) &&
          binding.referencePaths.some(
            (q) =>
              q.parentPath.parentPath.isJSXAttribute({}) &&
              q.parentPath.parentPath.node.name.name === "open",
          )
        )
          name = "isOpen";
        if (name) {
          rename(binding, name);
          if (t.isIdentifier(setter))
            rename(
              p.scope.getBinding(setter.name),
              "set" + pascal(changed.get(binding) || name),
            );
        }
      }
      if (!t.isIdentifier(id) || id.name.length > 3) return;
      const b = p.scope.getBinding(id.name);
      if (
        t.isMemberExpression(init) &&
        !init.computed &&
        init.property.name.length > 3 &&
        !["current", "default", "length", "prototype", "constructor"].includes(
          init.property.name,
        )
      )
        rename(b, init.property.name);
      if (result === "useRef" && b) {
        let ref = b.referencePaths.find(
          (r) =>
            r.parentPath.parentPath.isJSXAttribute() &&
            r.parentPath.parentPath.node.name.name === "ref",
        );
        let element = ref?.parentPath.parentPath.parentPath.node.name?.name;
        if (element) rename(b, lower(element) + "Ref");
      }
      if (
        t.isNewExpression(init) &&
        init.callee.name &&
        [
          "TextEncoder",
          "TextDecoder",
          "AbortController",
          "URLSearchParams",
          "FileReader",
          "FormData",
          "URL",
          "Date",
        ].includes(init.callee.name)
      )
        rename(b, lower(init.callee.name));
    },
    CatchClause(p) {
      if (t.isIdentifier(p.node.param) && p.node.param.name.length < 3)
        rename(p.scope.getBinding(p.node.param.name), "error");
    },
  });
  // Reserve unique names in nested scopes where a rename could capture an outer binding.
  for (const [b, name] of changed) {
    if (b.scope === main) continue;
    let scope = b.scope.parent;
    while (scope) {
      if (scoped.get(scope)?.has(name)) {
        changed.delete(b);
        break;
      }
      scope = scope.parent;
    }
  }
  for (const [b, name] of changed)
    if (
      /^[a-z]/.test(name) &&
      b.referencePaths.some(
        (p) => p.isJSXIdentifier() && !p.parentPath.isJSXMemberExpression(),
      )
    )
      changed.set(b, pascal(name));
  const nodes = new Map();
  walk(ast, {
    Identifier(p) {
      if (!p.isReferencedIdentifier() && !p.isBindingIdentifier()) return;
      if (
        (p.parentPath.isImportSpecifier() && p.key === "imported") ||
        (p.parentPath.isExportSpecifier() && p.key === "exported")
      )
        return;
      let b = p.scope.getBinding(p.node.name);
      if (changed.has(b)) {
        nodes.set(p.node, changed.get(b));
        if (p.parentPath.isObjectProperty() && p.key === "value")
          p.parent.shorthand = false;
      }
    },
    JSXIdentifier(p) {
      if (!p.parentPath.isJSXMemberExpression() && /^[a-z]/.test(p.node.name))
        return;
      if (
        p.parentPath.isJSXAttribute() ||
        (p.parentPath.isJSXMemberExpression() && p.key === "property")
      )
        return;
      let b = p.scope.getBinding(p.node.name);
      if (changed.has(b)) nodes.set(p.node, changed.get(b));
    },
  });
  for (const [b, n] of changed) nodes.set(b.identifier, n);
  for (let [n, name] of nodes) n.name = name;
}
function reroute(ast, file) {
  walk(ast, {
    StringLiteral(p) {
      if (
        !(
          p.parentPath.isImportDeclaration() ||
          p.parentPath.isExportNamedDeclaration() ||
          t.isImport(p.parent.callee)
        )
      )
        return;
      const src = p.node.value;
      if (!src.startsWith("./")) return;
      let dest = src.slice(2);
      p.node.value = rel(file, files[dest] || dest);
    },
    MemberExpression(p) {
      let key = p.node.property;
      if (!p.node.computed && /^exports\d+$/.test(key.name))
        key.name = publicNames[key.name.slice(7)] || key.name;
    },
    ImportSpecifier(p) {
      let n = p.node.imported.name;
      if (/^exports\d+$/.test(n))
        p.node.imported.name = publicNames[n.slice(7)] || n;
    },
    ExportSpecifier(p) {
      let n = p.node.exported.name;
      if (/^exports\d+$/.test(n))
        p.node.exported.name = publicNames[n.slice(7)] || n;
    },
  });
}
function split(ast, file, base) {
  let mod;
  walk(ast, {
    Program(p) {
      mod = p;
      p.stop();
    },
  });
  const scope = mod.scope,
    parts = [],
    declarations = new Map(),
    external = new Set();
  let body = [];
  // Keep initializers and side effects at their original statement positions.
  for (let stmt of ast.program.body) {
    if (t.isVariableDeclaration(stmt) && stmt.declarations.length > 1)
      body.push(
        ...stmt.declarations.map((d) => t.variableDeclaration(stmt.kind, [d])),
      );
    else body.push(stmt);
  }
  for (let node of body) {
    const dec = node.declarations?.[0],
      v = dec?.init ?? node;
    let n = (dec ?? node).id?.name;
    if (
      !n ||
      !scope.bindings[n] ||
      n.length < 4 ||
      (lineCount(v) < 20 &&
        v.end - v.start < 1800 &&
        !(
          base === "ChatUtilities" &&
          /^(migrate|restoreBuiltIn|removeUnusedOpenRouter|normalizeUserProfiles)/.test(
            n,
          )
        ))
    )
      continue;
    const isFn = t.isFunction(v);
    const data =
      t.isObjectExpression(v) ||
      t.isArrayExpression(v) ||
      (t.isCallExpression(v) &&
        ["memo", "forwardRef"].includes(
          (v.callee.expressions?.at(-1) || v.callee).property?.name,
        ));
    const cls = t.isClassDeclaration(v);
    if (!(isFn || data || cls)) continue;
    if (!scope.bindings[n].constant) continue;
    let refs = new Set(),
      unsafe = false;
    let bp = scope.bindings[n].path;
    bp.traverse({
      ReferencedIdentifier(p) {
        let k = p.node.name,
          b = p.scope.getBinding(k);
        if (b && b.scope === scope && k !== n) refs.add(k);
      },
      AssignmentExpression(p) {
        for (let k of Object.keys(t.getBindingIdentifiers(p.node.left)))
          if (p.scope.getBinding(k)?.scope === scope) unsafe = true;
      },
      UpdateExpression(p) {
        if (p.scope.getBinding(p.node.argument.name)?.scope === scope)
          unsafe = true;
      },
    });
    if (unsafe) continue;
    if (!/^[a-zA-Z]/.test(n)) continue;
    const migration =
      base === "ChatUtilities" &&
      /^(migrate|restoreBuiltIn|removeUnusedOpenRouter|normalizeUserProfiles)/.test(
        n,
      );
    const full = path.join(
      path.dirname(file),
      migration ? "migrations" : base + "Parts",
      n + ".jsx",
    );
    if (parts.some((p) => p.full.toLowerCase() === full.toLowerCase()))
      continue;
    const item = { n, node, v, full, refs, data, cls };
    parts.push(item);
    declarations.set(n, item);
  }
  const wired = new Map();
  function importedBinding(key, visited = new Set()) {
    if (visited.has(key)) return;
    visited.add(key);
    let b = scope.bindings[key];
    if (!b?.constant) return;
    let parent = b.path.parentPath;
    if (parent.isImportDeclaration())
      return {
        source: parent.node.source.value,
        spec: t.cloneNode(b.path.node),
      };
    if (b.path.isVariableDeclarator() && t.isIdentifier(b.path.node.init))
      return importedBinding(b.path.node.init.name, visited);
  }
  for (let part of parts) {
    let { node, n, full, refs, data, cls, v } = part;
    const imports = new Map();
    for (let k of refs) {
      let binding = scope.bindings[k],
        p = binding.path;
      let specifier, source;
      let direct = importedBinding(k);
      if (direct) {
        source = direct.source;
        if (source.startsWith("."))
          source = rel(full, path.join(path.dirname(file), source));
        specifier = direct.spec;
        specifier.local = t.identifier(k);
      } else if (
        declarations.has(k) &&
        !declarations.get(k).data &&
        !declarations.get(k).cls
      ) {
        source = rel(full, declarations.get(k).full);
        specifier = t.importSpecifier(t.identifier(k), t.identifier(k));
      } else {
        source = rel(full, file);
        external.add(k);
        specifier = t.importSpecifier(t.identifier(k), t.identifier(k));
      }
      let specs = imports.get(source) || [];
      if (
        specs.length &&
        (t.isImportNamespaceSpecifier(specifier) ||
          specs.some((s) => t.isImportNamespaceSpecifier(s)))
      ) {
        imports.set(source + " ", [specifier]);
        continue;
      }
      specs.push(specifier);
      imports.set(source, specs);
    }
    let pre = [...imports].map(([name, specs]) =>
      t.importDeclaration(specs, t.stringLiteral(name.trim())),
    );
    let content = node;
    let replace = [];
    let importedName = n;
    if (data || cls) {
      importedName = "create" + pascal(n);
      content = t.functionDeclaration(
        t.identifier(importedName),
        [],
        t.blockStatement([
          t.returnStatement(cls ? t.toExpression(t.cloneNode(v)) : v),
        ]),
      );
      replace = [
        t.variableDeclaration(cls ? "const" : node.kind, [
          t.variableDeclarator(
            t.identifier(n),
            t.callExpression(t.identifier(importedName), []),
          ),
        ]),
      ];
    } else if (t.isVariableDeclaration(node)) {
      content = t.variableDeclaration("const", node.declarations);
    }
    let tree = t.file(t.program([...pre, t.exportNamedDeclaration(content)]));
    walk(tree, {
      StringLiteral(p) {
        if (t.isImport(p.parent.callee) && p.node.value.startsWith("."))
          p.node.value = rel(full, path.join(path.dirname(file), p.node.value));
      },
    });
    save(full, print(tree));
    stats.parts++;
    wired.set(node, [
      t.importDeclaration(
        [
          t.importSpecifier(
            t.identifier(importedName),
            t.identifier(importedName),
          ),
        ],
        t.stringLiteral(rel(file, full)),
      ),
      ...replace,
    ]);
  }
  const already = new Set(
    body
      .filter(t.isExportNamedDeclaration)
      .flatMap((x) => x.specifiers.map((s) => s.exported.name)),
  );
  const extra = [...external].filter((k) => !already.has(k));
  ast.program.body = body.flatMap((n) => wired.get(n) || [n]);
  if (extra.length)
    ast.program.body.push(
      t.exportNamedDeclaration(
        null,
        extra.map((n) => t.exportSpecifier(t.identifier(n), t.identifier(n))),
      ),
    );
  return parts.map((x) => x.full);
}
if (fs.existsSync(out)) throw Error(`Output must be a new directory: ${out}`);
for (let old of fs.readdirSync(dir)) {
  const file = files[old] || old,
    src = fs.readFileSync(dir + "/" + old, "utf8"),
    base = path.parse(file).name;
  let code = src;
  if (base === "ChatPage") {
    code = code.replace(
      /function i1\(e, t, s, a\) \{[\s\S]*?function rq\(\) \{\}/,
      'import { useDropzone as rF } from "react-dropzone";',
    );
  }
  if (base === "ChatPage")
    code = code
      .replace(
        /lM = dep811368,\s*lI = function[\s\S]*?lH = dep221602;/,
        'lH = dep221602;\nimport ConfettiExplosion from "react-confetti-explosion";',
      )
      .replace(/\b_ViewlW\b/g, "ConfettiExplosion");
  const ast = parse(code, { sourceType: "module", plugins: ["jsx"] });
  const id = src.match(/^\/\/ Application module (\d+)/)?.[1];
  if (id) semantic(ast, base, code);
  reroute(ast, file);
  if (id)
    walk(ast, {
      CallExpression(p) {
        let n = p.node;
        if (
          t.isMemberExpression(n.callee) &&
          n.callee.object.name === "JSON" &&
          n.callee.property.name === "parse" &&
          t.isStringLiteral(n.arguments[0]) &&
          n.arguments[0].value.length > 1000
        ) {
          let json;
          try {
            json = JSON.parse(n.arguments[0].value);
          } catch {
            return;
          }
          const datafile = path.join("catalogs", base + ".json");
          if (fs.existsSync(out + "/" + datafile)) return;
          save(datafile, JSON.stringify(json, null, 2));
          stats.catalogs++;
          p.replaceWith(t.identifier("catalogData"));
          ast.program.body.unshift(
            t.importDeclaration(
              [t.importDefaultSpecifier(t.identifier("catalogData"))],
              t.stringLiteral(rel(file, datafile)),
            ),
          );
        }
      },
    });
  walk(ast, {
    ObjectMethod(p) {
      if (
        base === "ChatUtilities" &&
        p.node.kind === "get" &&
        p.parentPath.parent.left?.name === "ChatUtilitiesApi" &&
        Object.hasOwn(utilityNames, p.node.key.name)
      )
        p.node.key.name = utilityNames[p.node.key.name];
    },
    ObjectProperty(p) {
      if (
        !p.node.computed &&
        p.node.key.name &&
        p.node.key.name === p.node.value.name
      )
        p.node.shorthand = true;
    },
  });
  const parsed = parse(print(ast), { sourceType: "module", plugins: ["jsx"] });
  // On the fresh parse (renames above edit nodes, not scopes) and before the
  // split, while every alias chain is still inside one file.
  const members = renameUtilityMembers(parsed, base, utilityNames);
  for (const [k, v] of Object.entries(members)) stats["utility_" + k] = (stats["utility_" + k] || 0) + v;
  if (id && src.length > 9000)
    report.modules[id].parts = split(parsed, file, base);
  save(file, print(parsed));
}
fs.writeFileSync(
  out + "/index.json",
  JSON.stringify({ ...report, stats }, null, 2),
);
console.log(stats);
