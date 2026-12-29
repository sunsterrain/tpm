import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { parse } from "@babel/parser";
import traverseModule from "@babel/traverse";
import { canContinueResponse } from "../source/features/chat/composer/canContinueResponse.ts";
import { findNextPlaceholder } from "../source/features/chat/composer/nextPlaceholder.ts";
import {
  chooseSideChatModel,
  chooseTitleModel,
} from "../source/features/chat/composer/hooks/modelChoice.ts";

const traverse = traverseModule.default ?? traverseModule;
const source = fileURLToPath(new URL("../source/", import.meta.url));
const contextFolder = path.join(source, "features/chat/composer/context");
const parseFile = (file) =>
  parse(fs.readFileSync(file, "utf8"), { sourceType: "module", plugins: file.endsWith("x") ? ["jsx", "typescript"] : ["typescript"] });

test("a cut-off reply can be continued only while the model has room", () => {
  const cutOff = { role: "assistant", content: "a", finish: "length", usage: { total_tokens: 50 } };
  const check = (changes, message = {}) =>
    canContinueResponse({
      lastMessage: { ...cutOff, ...message },
      contextLength: 100,
      isBusy: false,
      ...changes,
    });
  assert.equal(check({}), true);
  assert.equal(check({ isBusy: true }), false);
  assert.equal(check({ contextLength: 50 }), false);
  assert.equal(check({ contextLength: undefined }), false);
  assert.equal(check({}, { finish: "stop" }), false);
  assert.equal(check({}, { role: "user" }), false);
  assert.equal(check({}, { usage: undefined }), false);
  assert.equal(check({ lastMessage: undefined }), false);
});

test("the next placeholder must lie inside the searched range", () => {
  const text = "Hi {{name}}, meet {{friend}}";
  assert.deepEqual(findNextPlaceholder(text, 0, text.length), { start: 3, end: 11 });
  assert.deepEqual(findNextPlaceholder(text, 4, text.length), { start: 18, end: 28 });
  assert.equal(findNextPlaceholder(text, 4, 20), null);
  assert.equal(findNextPlaceholder("no {{end", 0, 8), null);
  assert.equal(findNextPlaceholder("", 1, 0), null);
});

test("title and side chat models fall back when the preferred one is unavailable", () => {
  const [current, preferred, cheap] = ["current", "preferred", "cheap"].map((id) => ({ id }));
  const availability = { installedModels: [current, cheap] };
  const title = (changes) =>
    chooseTitleModel({
      currentModel: current,
      preferredModel: preferred,
      cheapFallback: cheap,
      usesManagedKeysOnly: false,
      availability,
      ...changes,
    });
  assert.equal(title({}), preferred);
  assert.equal(title({ usesManagedKeysOnly: true }), cheap);
  assert.equal(title({ preferredModel: undefined }), cheap);
  assert.equal(title({ preferredModel: undefined, cheapFallback: undefined }), current);
  const side = (changes) =>
    chooseSideChatModel({
      currentModel: current,
      preferredModel: preferred,
      canChooseModel: true,
      usesManagedKeysOnly: false,
      availability,
      ...changes,
    });
  assert.equal(side({}), preferred);
  assert.equal(side({ canChooseModel: false }), current);
  assert.equal(side({ usesManagedKeysOnly: true }), current);
});

test("every value read from a composer context is provided by it", () => {
  const provided = new Map();
  traverse(parseFile(path.join(contextFolder, "composerValues.ts")), {
    ReturnStatement({ node, parentPath }) {
      const name = parentPath.parent.id?.name;
      if (!name?.startsWith("get") || node.argument?.type !== "ObjectExpression") return;
      const properties = node.argument.properties;
      // A spread hides its names, so such a context cannot be checked here.
      if (properties.some((property) => property.type === "SpreadElement")) return;
      provided.set(name.replace(/^get/, "use"), new Set(properties.map(({ key }) => key.name)));
    },
  });
  assert.ok(provided.size >= 5, `only ${provided.size} contexts can be checked`);
  let readCount = 0;
  const missing = [];
  const files = fs
    .readdirSync(path.join(source, "features"), { recursive: true })
    .filter((file) => /\.(jsx?|tsx?)$/.test(file));
  for (const file of files) {
    const fullPath = path.join(source, "features", file);
    if (!fs.readFileSync(fullPath, "utf8").includes("composerContexts.ts")) continue;
    traverse(parseFile(fullPath), {
      VariableDeclarator({ node }) {
        const names = provided.get(node.init?.callee?.name);
        if (!names || node.id.type !== "ObjectPattern") return;
        for (const property of node.id.properties) {
          if (property.type !== "ObjectProperty") continue;
          readCount += 1;
          if (!names.has(property.key.name)) missing.push(`${file}: ${property.key.name}`);
        }
      },
    });
  }
  assert.ok(readCount > 100, `only ${readCount} reads found`);
  assert.deepEqual(missing, []);
});
