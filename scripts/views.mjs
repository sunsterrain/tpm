// Move pure rendering expressions without adding a React component boundary.
import fs from "node:fs";
import path from "node:path";
import { parse } from "@babel/parser";
import traverse from "@babel/traverse";
import * as t from "@babel/types";
import gen from "@babel/generator";
const root = process.argv[2] || "source/modules",
  files = fs
    .readdirSync(root, { recursive: true })
    .filter((f) => f.endsWith(".jsx"));
const names = {
  "first-message-continue-setup-button": "WorkspaceLayout",
  "chat-input-agents-button": "ComposerActions",
  "stop-button": "SendControls",
  "chat-open-sidebar-button": "ChatHeader",
  "chat-space-middle-part": "ConversationBody",
  "inline-character-label": "ComposerTextArea",
  "chat-input-textbox-container": "ComposerInput",
  "chat-input-actions": "ComposerActions",
  "chat-space-background": "ChatLayout",
  "chat-space-end-part": "ComposerFooter",
  "ai-agent-editor-header": "AgentHeader",
  "ai-characters-title": "AgentIdentity",
  "agents-editor-memory-checkbox": "AgentMemory",
  "custom-model-api-type-select": "ModelApiOptions",
  "custom-model-header-item": "ModelHeaders",
};
const slug = (str) =>
  str
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean)
    .map((s) => s[0].toUpperCase() + s.slice(1))
    .join("");
const render = (ast) =>
  gen.default(ast, { jsescOption: { minimal: true } }).code;
const options = { sourceType: "module", plugins: ["jsx"] };
let extracted = 0;
for (let file of files) {
  let src = fs.readFileSync(root + "/" + file, "utf8");
  if (src.length < 19000) continue;
  const ast = parse(src, options),
    imports = [],
    used = new Set();
  const subdir = path.join(
    path.dirname(file),
    path.basename(file, ".jsx") + "Views",
  );
  traverse.default(ast, {
    JSXElement(p) {
      let node = p.node,
        bytes = node.end - node.start;
      if (bytes < 5800 || bytes > 19500) return;
      const raw = src.slice(node.start, node.end);
      let tag = raw.match(/data-element-id=\{"([\w-]+)"/i)?.[1];
      if (!tag && raw.startsWith("<Navigation ")) tag = "workspace-navigation";
      if (!tag || !p.getFunctionParent()) return;
      let unsafe = false,
        bindings = new Map();
      p.traverse({
        ReferencedIdentifier(q) {
          const k = q.node.name,
            b = q.scope.getBinding(k);
          if (!b) {
            if (k === "arguments") unsafe = true;
            return;
          }
          if (b.path === p || b.path.findParent((r) => r === p)) return;
          bindings.set(k, b);
        },
        ThisExpression() {
          unsafe = true;
        },
        Super() {
          unsafe = true;
        },
        AwaitExpression(q) {
          if (q.getFunctionParent() === p.getFunctionParent()) unsafe = true;
        },
        AssignmentExpression(q) {
          for (let k of Object.keys(t.getBindingIdentifiers(q.node.left))) {
            let b = q.scope.getBinding(k);
            if (b && !b.path.findParent((r) => r === p)) unsafe = true;
          }
        },
        UpdateExpression(q) {
          let b = q.scope.getBinding(q.node.argument.name);
          if (b && !b.path.findParent((r) => r === p)) unsafe = true;
        },
        CallExpression(q) {
          if (/^use[A-Z]/.test(q.node.callee.name || "")) unsafe = true;
        },
      });
      if (unsafe) return;
      const suffix = names[tag] || slug(tag),
        fn = "render" + suffix;
      if (used.has(fn) || p.scope.hasBinding(fn)) return;
      used.add(fn);
      const input = [],
        needs = new Map();
      for (let [k, b] of bindings) {
        if (b.path.parentPath.isImportDeclaration()) {
          let spec = b.path.parentPath.node.source.value;
          if (spec.startsWith(".")) spec = path.join("..", spec);
          let arr = needs.get(spec) || [];
          arr.push(t.cloneNode(b.path.node));
          needs.set(spec, arr);
        } else
          input.push(
            t.objectProperty(t.identifier(k), t.identifier(k), false, true),
          );
      }
      const header = [...needs].map(([spec, keys]) =>
        t.importDeclaration(keys, t.stringLiteral(spec)),
      );
      let body = t.functionDeclaration(
        t.identifier(fn),
        [t.objectPattern(input)],
        t.blockStatement([t.returnStatement(node)]),
      );
      let tree = t.file(t.program([...header, t.exportNamedDeclaration(body)]));
      traverse.default(tree, {
        StringLiteral(q) {
          if (t.isImport(q.parent.callee) && q.node.value.startsWith("."))
            q.node.value = "../" + q.node.value;
        },
      });
      fs.mkdirSync(root + "/" + subdir, { recursive: true });
      fs.writeFileSync(`${root}/${subdir}/${suffix}.jsx`, render(tree) + "\n");
      imports.push(
        t.importDeclaration(
          [t.importSpecifier(t.identifier(fn), t.identifier(fn))],
          t.stringLiteral(`./${path.basename(subdir)}/${suffix}.jsx`),
        ),
      );
      const call = t.callExpression(t.identifier(fn), [
        t.objectExpression(input.map((x) => t.cloneNode(x))),
      ]);
      p.replaceWith(
        p.parentPath.isJSXElement() || p.parentPath.isJSXFragment()
          ? t.jsxExpressionContainer(call)
          : call,
      );
      p.skip();
      extracted++;
    },
  });
  if (imports.length) {
    ast.program.body.unshift(...imports);
    fs.writeFileSync(root + "/" + file, render(ast) + "\n");
  }
}
console.log("Extracted render sections", extracted);
