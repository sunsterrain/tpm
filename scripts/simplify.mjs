import fs from "node:fs";
import path from "node:path";
import { parse } from "@babel/parser";
import * as t from "@babel/types";
import gen from "@babel/generator";
import walk from "@babel/traverse";
const root = process.argv[2] || "source/modules",
  read = (file) => fs.readFileSync(root + "/" + file, "utf8"),
  files = fs
    .readdirSync(root, { recursive: true })
    .filter((f) => f.endsWith(".jsx")),
  opts = { sourceType: "module", plugins: ["jsx"] };
const single = new Map();
for (const f of files) {
  const base = path.basename(f, ".jsx");
  if (!/^(icons|ui)\//.test(f)) continue;
  let ast = parse(read(f), opts);
  walk.default(ast, {
    AssignmentExpression(p) {
      const { left, right } = p.node;
      if (
        left.name === base + "Api" &&
        right.properties?.length === 1 &&
        right.properties[0].key.name === "f" &&
        t.isObjectProperty(right.properties[0])
      )
        single.set(left.name, { base, f });
    },
  });
}
let count = 0;
for (const file of files) {
  let src = read(file);
  if (!src.includes("Api") && !src.includes("ChatWorkspace(")) continue;
  let ast = parse(src, opts);
  let additions = new Map();
  const lookup = (p, jsx) => {
    let { object, property } = p.node;
    if (!single.has(object.name) || property.name !== "f") return;
    const { base, f } = single.get(object.name);
    if (f === file || p.scope.hasBinding(base) || p.node.computed) return;
    let dep = path.relative(path.dirname(file), f);
    additions.set(base, dep.startsWith(".") ? dep : "./" + dep);
    p.replaceWith(jsx ? t.jsxIdentifier(base) : t.identifier(base));
    count++;
  };
  walk.default(ast, {
    JSXMemberExpression: (p) => lookup(p, true),
    MemberExpression: (p) => lookup(p, false),
    FunctionDeclaration(p) {
      if (p.node.id?.name === "ChatWorkspace") {
        for (const [id, name] of Object.entries({
          t: "serverHostConfig",
          s: "initialChatIdRef",
          a: "chatStoreRef",
          n: "chatControllersRef",
          i: "getChatController",
          r: "requiresManagedProvider",
        })) {
          if (p.scope.hasOwnBinding(id) && !p.scope.hasBinding(name))
            p.scope.rename(id, name);
        }
      }
    },
    UnaryExpression(p) {
      if (
        p.node.operator === "!" &&
        t.isNumericLiteral(p.node.argument) &&
        [0, 1].includes(p.node.argument.value)
      )
        p.replaceWith(t.booleanLiteral(!p.node.argument.value));
    },
  });
  for (const [base, src] of additions)
    ast.program.body.unshift(
      t.importDeclaration(
        [t.importSpecifier(t.identifier(base), t.identifier(base))],
        t.stringLiteral(src),
      ),
    );
  let code = gen.default(ast, {
    comments: false,
    jsescOption: { minimal: true },
  }).code;
  let api = path.basename(file, ".jsx") + "Api";
  if (single.get(api)?.f === file)
    code += `\nexport const ${single.get(api).base} = ${api}.f;`;
  fs.writeFileSync(root + "/" + file, code + "\n");
}
console.log("Replaced UI aliases", count);
