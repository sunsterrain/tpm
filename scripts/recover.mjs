import './stage-only.mjs';
import { canvasImports, canvasSource } from "./canvas.mjs";
import { parse as parseCanvas } from "@babel/parser";
import fs from "node:fs";
import { byId } from "./map.mjs";
import { vendor } from "./vendors.mjs";
import { analyze } from "./analyze.mjs";
import * as t from "@babel/types";
import gen from "@babel/generator";
import trav from "@babel/traverse";
import { parseExpression as expr } from "@babel/parser";
const names = {
  915319: "Canvas",
  66916: "ChatStorage",
  838210: "Theme",
  442424: "Dialog",
  114801: "UnderlinePlugin",
  219190: "MermaidView",
  325273: "MathRenderer",
  383910: "DocumentPreview",
  246206: "ToolboxPayloads",
  110477: "ChatPage",
  262727: "AppProviders",
  307455: "Agents",
  217972: "Models",
  526181: "Plugins",
  39792: "Files",
  224744: "Memories",
  557627: "Teams",
  723725: "TestPanel",
  742344: "SettingsPanel",
  196587: "Settings",
  478787: "ModelResponse",
  580495: "Storage",
  984158: "Localization",
  430947: "LocaleCookie",
  471789: "ProviderCatalog",
  357287: "ChatUtilities",
  14864: "Account",
  747799: "MessageRendering",
  349441: "MessageContent",
  101275: "LocalState",
  328646: "Recording",
  654495: "ProviderSettings",
  668370: "English",
  622323: "Toolbox",
  83630: "Session",
  238376: "StorageDebug",
  88494: "NotificationSound",
};
const output = "source/modules/",
  queue = new Set([110477, 262727]),
  report = { modules: {}, packages: {}, unresolved: [] };
const file = (g) => names[g.id] || "module" + g.id;
function target(id) {
  let g = byId.get(id);
  let n = g?.src.match(/^function\(\w\)\{\w\.n\(\w\.i\((\d+)\)/);
  return n ? +n[1] : id;
}
const make = t.identifier;
function convert(g) {
  if (g.id === 722904) g.src='e=>{"use strict";'+g.src.split('],722904);')[1];
  if (g.id === 110477)
    g.src = g.src
      .replace("var a,n,i,r,l,o,d,c,u,m,h=e.i", "var h=e.i")
      .replace(
        /function b\(e,t,s,a,n,i,r\)[\s\S]*?var A=e.i\(273046\)/,
        "const M=e.i(9000004).initializePaddle;var A=e.i(273046)",
      );
  if (g.id === 622323)
    g.src = g.src.slice(0, g.src.indexOf("],511723);") + 10) + "}";
  if (g.id === 114801)
    g.src = 'e=>{"use strict";' + g.src.split("],480064),")[1];
  if (g.id === 262727)
    g.src = g.src.replace(
      /class a\{[\s\S]*?;var L=e.i/,
      "const R=e.i(9000001).default;var L=e.i",
    );
  if (g.id === 307455)
    g.src = g.src.replace(
      /,m=e.i\(776522\)[\s\S]*?;var eA=e.i/,
      ",h=e.i(975705),p=e.i(811368),{Listbox:eI,ListboxButton:eS,ListboxOptions:eE,ListboxOption:eT,ListboxLabel:eC}=e.i(9000002);var eA=e.i",
    );
  if (g.id === 915319) g.src = canvasSource(g.src);
  const { ast, refs } = analyze(g);
  const imports = new Map(),
    exports = new Map(),
    body = ast.program.body[0].expression.body;
  function dep(id, lazy = false) {
    id = target(id);
    let other = byId.get(id),
      spec = vendor[id];
    if (
      lazy &&
      other &&
      [383910, 246206].includes(g.id) &&
      other.src.length > 5000
    ) {
      const payload =
        analyze(other).ast.program.body[0].expression.body.body.at(
          -1,
        ).expression;
      const data =
        payload.right ??
        payload.arguments[0].elements?.[2] ??
        payload.arguments[0];
      const val = t.isStringLiteral(data)
        ? data.value
        : data.arguments?.[0]?.value;
      if (val !== undefined) {
        fs.mkdirSync("source/public/payloads", { recursive: true });
        fs.writeFileSync(
          "source/public/payloads/" + id + ".json",
          t.isStringLiteral(data) ? JSON.stringify(val) : val,
        );
        return `fetch('/payloads/${id}.json').then(r=>r.json()).then(value=>({default:value}))`;
      }
    }
    if (
      !spec &&
      (!other ||
        (other.src.length > 400000 &&
          !other.src.includes("messages:JSON.parse") &&
          !other.src.includes("exports=JSON.parse")) ||
        (other.src.includes("generatedBy") && other.src.length > 100000))
    ) {
      report.unresolved.push([g.id, id]);
      return lazy
        ? `Promise.reject(new Error('Unresolved feature ${id}'))`
        : "{}";
    }
    if (!spec && other === g) return "exports" + id;
    if (!spec) queue.add(other.id);
    else report.packages[id] = spec;
    let [path, ...pairs] = spec?.split(" ") || ["./" + file(other) + ".jsx"];
    let key = "dep" + id,
      ref = spec ? "pkg" + id : "group" + id;
    if (lazy)
      return spec
        ? `import('${path}')`
        : `import('${path}').then(m=>m.exports${id})`;
    if (!imports.has(id))
      imports.set(
        id,
        spec
          ? `import * as ${ref} from '${path}';\nconst ${key}=${
              pairs.length
                ? "{" +
                  pairs
                    .map((v) => {
                      let [a, b] = v.split(":");
                      return `${a}:${ref}[${JSON.stringify(b)}]`;
                    })
                    .join(",") +
                  "}"
                : ref
            };`
          : `import {exports${id} as ${key}} from '${path}';`,
      );
    return key;
  }
  for (const p of [...refs].reverse()) {
    let member = p.parentPath,
      call = member.parentPath,
      k = member.node.property?.name,
      args = call.node.arguments || [],
      id = args[0]?.value;
    if (k === "s") {
      const elements = args[0].elements,
        out = args[1]?.value ?? g.id;
      const props = [];
      for (let i = 0; i < elements.length; ) {
        let name = elements[i++].value,
          v = elements[i++];
        if (v.value === 0) {
          v = elements[i++];
          props.push(t.objectProperty(t.stringLiteral(name), v));
          continue;
        } else if (t.isArrowFunctionExpression(v)) v = v.body;
        else v = t.callExpression(v, []);
        props.push(
          t.objectMethod(
            "get",
            t.stringLiteral(name),
            [],
            t.blockStatement([t.returnStatement(v)]),
          ),
        );
      }
      exports.set(out, props);
      call.replaceWith(
        t.assignmentExpression(
          "=",
          make("exports" + out),
          t.objectExpression(props),
        ),
      );
    } else if (k === "i" || k === "r") {
      const key = dep(id);
      call.replaceWith(expr(k === "r" ? `(${key}.default??${key})` : key));
    } else if (k === "A") {
      let text = byId.get(id)?.src || "",
        n = text.match(/=>\w+\((\d+)\)\)\)\}/)?.[1];
      call.replaceWith(expr(dep(+(n || id), true)));
    } else if (k === "g") member.replaceWith(make("globalThis"));
    else if (k === "f")
      member.replaceWith(
        expr("(entries=>({import:key=>entries[key].module()}))"),
      );
    else if (k === "e") member.replaceWith(t.objectExpression([]));
    else
      throw Error(
        `${g.id} ${k} ${g.src.slice(p.node.start - 20, p.node.start + 45)}`,
      );
  }
  const params = ast.program.body[0].expression.params;
  if (params.length > 1) {
    body.body.unshift(
      ...expr(
        `()=>{const ${params[1].name}={exports:{}},${params[2]?.name || "originalExports"}=${params[1].name}.exports}`,
      ).body.body,
    );
    body.body.push(
      ...expr(
        `()=>{const exports${g.id}={...${params[1].name}.exports,default:${params[1].name}.exports}}`,
      ).body.body,
    );
    exports.set(g.id, null);
  }
  for (const [id, props] of exports) {
    if (props)
      body.body.unshift(
        t.variableDeclaration("let", [
          t.variableDeclarator(make("exports" + id)),
        ]),
      );
  }
  const tree = t.file(t.program(body.body));
  trav.default(tree, {
    CallExpression: {
      exit(p) {
        const n = p.node,
          c = t.isSequenceExpression(n.callee)
            ? n.callee.expressions.at(-1)
            : n.callee;
        if (
          !t.isMemberExpression(c) ||
          !["jsx", "jsxs"].includes(c.property.name)
        )
          return;
        let [tag, props, key] = n.arguments;
        if (
          !t.isObjectExpression(props) ||
          props.properties.some(
            (a) =>
              !t.isSpreadElement(a) &&
              (!t.isObjectProperty(a) ||
                a.computed ||
                !/^[\w-]+$/.test(a.key.name ?? a.key.value)),
          )
        )
          return;
        let name;
        if (t.isStringLiteral(tag) && /^[a-z][\w-]*$/.test(tag.value))
          name = t.jsxIdentifier(tag.value);
        else if (t.isIdentifier(tag)) {
          if (/^[a-z]/.test(tag.name)) {
            const binding = p.scope.getBinding(tag.name);
            if (!binding) return;
            binding.scope.rename(
              tag.name,
              binding.scope.generateUidIdentifier("View" + tag.name).name,
            );
          }
          name = t.jsxIdentifier(n.arguments[0].name);
        } else if (
          t.isMemberExpression(tag) &&
          t.isIdentifier(tag.object) &&
          t.isIdentifier(tag.property) &&
          !tag.computed
        )
          name = t.jsxMemberExpression(
            t.jsxIdentifier(tag.object.name),
            t.jsxIdentifier(tag.property.name),
          );
        else return;
        const attrs = [],
          children = [];
        for (const a of props.properties) {
          if (t.isSpreadElement(a)) {
            attrs.push(t.jsxSpreadAttribute(a.argument));
            continue;
          }
          const k = a.key.name ?? a.key.value;
          if (k === "children" && a === props.properties.at(-1)) {
            children.push(t.jsxExpressionContainer(a.value));
            continue;
          }
          attrs.push(
            t.jsxAttribute(
              t.jsxIdentifier(k),
              t.jsxExpressionContainer(a.value),
            ),
          );
        }
        if (key)
          attrs.push(
            t.jsxAttribute(
              t.jsxIdentifier("key"),
              t.jsxExpressionContainer(key),
            ),
          );
        p.replaceWith(
          t.jsxElement(
            t.jsxOpeningElement(name, attrs, !children.length),
            children.length ? t.jsxClosingElement(name) : null,
            children,
            !children.length,
          ),
        );
      },
    },
  });
  if (g.id === 110477) {
    trav.default(tree, {
      Program(p) {
        for (const [old, name] of Object.entries({
          _Viewda: "ChatComposer",
          _ViewpZ: "ChatWorkspace",
          _Viewp: "PublicChatGate",
          _ViewpQ: "SuspendedOrganization",
          _ViewxD: "LandingPage",
          _Viewh2: "ModelComparisonDemo",
          M: "initializePaddle",
          E: "React",
          g: "Translation",
          f: "Locale",
          V: "LocalState",
        }))
          if (p.scope.hasOwnBinding(old)) p.scope.rename(old, name);
        p.stop();
      },
    });
  }
  if (g.id === 915319) {
    const imports = parseCanvas(canvasImports, { sourceType: "module" }).program
      .body;
    tree.program.body.unshift(...imports);
    trav.default(tree, {
      Program(p) {
        p.scope.crawl();
        for (const [name, binding] of Object.entries(p.scope.bindings)) {
          if (binding.kind === "module" && binding.path.node.imported) {
            const original = binding.path.node.imported.name;
            p.scope.rename(name, original);
          } else if (["us", "u1", "uq", "uy", "ud", "uY"].includes(name))
            p.scope.rename(
              name,
              {
                us: "CodeHighlightPlugin",
                u1: "MarkdownEditor",
                uq: "EditorToolbar",
                uy: "DraftSync",
                ud: "ImageNode",
                uY: "CustomBlockNode",
              }[name],
            );
        }
        p.stop();
      },
    });
  }
  let code = gen.default(tree, {
    comments: false,
    jsescOption: { minimal: true },
  }).code;
  if (g.id === 101275)
    code = code.replace(
      ": window.localStorage ?",
      ': typeof window !== "undefined" && window.localStorage ?',
    );
  code = code.replace(/__TURBOPACK__imported__module__(\d+)__/g, "module$1");
  if (g.id === 110477 || g.id === 262727) {
    const name = g.id === 110477 ? "HomePage" : "AppProviders";
    code = code.replace(
      '"default": function (',
      '"default": function ' + name + " (",
    );
    code += "\nexport default exports" + g.id + ".default;";
  }
  const ids = [...exports.keys()];
  if (!ids.length) throw Error("No exports " + g.id);
  const source = `// Application module ${g.id} from ${g.file}\n${[...imports.values()].reverse().join("\n")}\n${code}\nexport {${ids.map((id) => "exports" + id)}};\n`;
  fs.writeFileSync(output + file(g) + ".jsx", source);
  report.modules[g.id] = { name: file(g), ids, imports: [...imports.keys()] };
}
for (const id of queue) {
  try {
    convert(byId.get(id));
  } catch (e) {
    console.error("Failed", id, e.message, e.stack?.split("\n")[1]);
    report.unresolved.push(["conversion", id]);
  }
}
if (report.unresolved.length) {
  console.error(report.unresolved);
  process.exit(1);
}
fs.writeFileSync("source/recovery.json", JSON.stringify(report, null, 2));
console.log(queue.size, report.unresolved.slice(0, 55));
