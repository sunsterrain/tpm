import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import generate from "@babel/generator";
import * as t from "@babel/types";
import { BLOCKS, BLOCK_DIR, FROM, blockSource, blocksFile } from "../scripts/blocks.mjs";

const traverse = traverseModule.default || traverseModule;
const gen = generate.default || generate;
const read = (code) => parse(code, { sourceType: "module", plugins: ["jsx"] });
const print = (ast) => gen(ast, { compact: true, comments: false, jsescOption: { minimal: true } }).code;

// Imports for every known name a piece of JSX uses, seen from a file in a folder one level down.
const importsFor = (jsx) => {
  const names = Object.keys(FROM).filter((n) => new RegExp(`(<|[^\\w.$-])${n}\\b`).test(jsx));
  return names.map((n) => {
    const from = [].concat(FROM[n])[0];
    const src = /\.jsx?$/.test(from) ? path.posix.relative("a", from) : from;
    return `import { ${n} } from "${src[0] === "." || !/\.jsx?$/.test(from) ? src : `./${src}`}";\n`;
  });
};
// A template with its holes filled: each prop gets its own value.
const filled = (name) => {
  const ast = read(`x(${BLOCKS[name].jsx});`);
  traverse(ast, {
    Identifier(p) {
      if (p.node.name[0] === "$") p.replaceWith(t.stringLiteral(`v-${p.node.name.slice(1)}`));
    },
  });
  return gen(ast.program.body[0].expression.arguments[0], { jsescOption: { minimal: true } }).code;
};
const page = (jsx, extra = "") => `${importsFor(jsx).join("")}${extra}export const A = () => ${jsx};\n`;
const bodyOf = (code) => {
  let found;
  traverse(read(code), { VariableDeclarator: (p) => void (p.node.id.name === "A" && (found = p.node.init.body)) });
  return found;
};

// Puts a block's own markup back where it is used, with its props filled in.
const expand = (use, name) => {
  const props = Object.fromEntries(
    use.openingElement.attributes.map((a) => [a.name.name, t.isJSXExpressionContainer(a.value) ? a.value.expression : a.value]),
  );
  let body;
  const ast = read(blockSource(name));
  traverse(ast, {
    FunctionDeclaration(p) {
      const local = {};
      for (const x of p.node.params[0].properties) local[x.value.name] = props[x.key.name ?? x.key.value];
      const [child] = use.children;
      if ("children" in local) local.children = t.isJSXExpressionContainer(child) ? child.expression : child;
      p.get("body").traverse({
        Identifier(q) {
          if (Object.hasOwn(local, q.node.name) && local[q.node.name]) {
            q.replaceWith(t.cloneNode(local[q.node.name]));
            q.skip();
          }
        },
      });
      body = p.node.body.body[0].argument;
      p.stop();
    },
  });
  return body;
};
const flat = (node) =>
  print(node)
    .replace(/\{"([^"{}]*)"\}/g, "$1")
    .replace(/="([^"]*)"/g, "=$1")
    .replace(/[\s();]+/g, "");

test("blocks: every template is recognised, and its component holds the same markup", () => {
  for (const name of Object.keys(BLOCKS)) {
    const old = filled(name);
    const { code, stats } = blocksFile(page(old), "a/A.jsx");
    assert.equal(stats[name], 1, name);
    assert.match(code, new RegExp(`import \\{ ${name} \\} from "\\.\\./${BLOCK_DIR}/${name}\\.jsx"`));
    const use = bodyOf(code);
    assert.equal(use.openingElement.name.name, name);
    assert.equal(flat(expand(use, name)), flat(bodyOf(page(old))), name);
  }
});

test("blocks: anything that differs from the template is left alone", () => {
  const good = filled("CheckedItem");
  const [first] = good.match(/^<\w+/);
  const lead = page(good);
  for (const src of [
    lead.replace(first, `${first} id="q"`), // an extra attribute
    lead.replace(first, `${first} {...p}`), // a spread
    lead.replace(/components\/ui\/Row\.jsx/, "other/Row.jsx"), // another Row
    `${lead}const CheckedItem = 1;\nexport { CheckedItem };\n`, // the name is taken
    page(`<Menu as={X}>${good}</Menu>`), // the parent clones its child
  ]) {
    const { code, used } = blocksFile(src, "a/A.jsx");
    assert.equal(used.size, 0, src);
    assert.equal(code, src);
  }
});

test("blocks: conditional arms that shared an element type keep sharing one", () => {
  const good = filled("CheckedItem");
  const mixed = page(`(x ? ${good} : <Row id="q">b</Row>)`);
  const out = blocksFile(mixed, "a/A.jsx");
  assert.equal(out.code, mixed);
  assert.equal(out.stats.keptTogether, 1);
  assert.equal(blocksFile(page(`(x ? ${good} : ${good})`), "a/A.jsx").stats.CheckedItem, 2);
});

test("blocks: a key stays on the element and imports still in use stay", () => {
  const src = page(filled("CheckedItem").replace(/^<Row/, '<Row key="k"')).replace(/;\n$/, ";\nexport const B = () => <Row />;\n");
  const { code } = blocksFile(src, "a/A.jsx");
  assert.match(code, /<CheckedItem key="k">/);
  assert.match(code, /import \{ Row \}/);
});
