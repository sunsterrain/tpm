import test from "node:test";
import assert from "node:assert/strict";
import { renameLocals, handLocals } from "../scripts/hand-locals.mjs";

const one = (code, table) => renameLocals(new Map([["A.jsx", code]]), { "A.jsx": table }).files.get("A.jsx");

test("a variable is picked by its place, and keys and other variables of that name stay", () => {
  assert.equal(
    one("const value = 1; f({ value }, x.value); { const value = 2; g(value); }", { value: "total", "value#2": "rest" }),
    "const total = 1; f({ value: total }, x.value); { const rest = 2; g(rest); }",
  );
});

test("a state setter follows its state, and a state follows a setter with a real name", () => {
  assert.equal(one("const [flag2, setFlag2] = useState(1); setFlag2(!flag2);", { flag2: "isOpen" }), "const [isOpen, setIsOpen] = useState(1); setIsOpen(!isOpen);");
  assert.equal(one("const [state3, setFileID] = useState(1); f(state3);", {}), "const [fileID, setFileID] = useState(1); f(fileID);");
});

test("one name in two places that cannot see each other is fine, anywhere else it stops the run", () => {
  assert.equal(one("a((value) => f(value)); b((value) => f(value));", { value: "item", "value#2": "item" }), "a((item) => f(item)); b((item) => f(item));");
  assert.throws(() => one("const value = 1; b((value2) => f(value, value2));", { value: "item", value2: "item" }), /item is taken/);
  assert.throws(() => one("const value = 1; f(value, item);", { value: "item" }), /item is taken/);
  assert.throws(() => one("const value = 1;", { value3: "item" }), /no such variable/);
  assert.throws(() => one("export const value = 1;", { value: "item" }), /it is exported/);
});

test("a key renamed in a group takes its variables along and closes up", () => {
  const files = new Map([
    ["P/Box.jsx", "const { value26, value3 = 1 } = useBox(); g(value26, value3);"],
    ["P/BoxHooks/useBox.jsx", "export const useBox = () => { const value26 = read(); return { value26, value3: 2 }; };"],
  ]);
  const { files: out } = handLocals(files, { keys: { "P/Box": { value26: "limit", value3: "step" } } });
  assert.equal(out.get("P/Box.jsx"), "const { limit, step = 1 } = useBox(); g(limit, step);");
  assert.equal(out.get("P/BoxHooks/useBox.jsx"), "export const useBox = () => { const limit = read(); return { limit, step: 2 }; };");
});

test("a made-up variable takes the one telling name it is read from or handed on under", () => {
  assert.equal(one("const { blobPath: value3 } = props; f(value3);", {}), "const { blobPath } = props; f(blobPath);");
  assert.equal(one("const value3 = read(); f(<Card blobPath={value3} />);", {}), "const blobPath = read(); f(<Card blobPath={blobPath} />);");
  for (const code of ["const value3 = read(); f(<Card blobPath={value3} otherPath={value3} />);", "const value3 = read(); f(<Card title={value3} />);", "const value3 = read(); f(<div tabIndex={value3} />);", "const value3 = read(); f(blobPath, <Card blobPath={value3} />);"]) assert.equal(one(code, {}), code);
});

test("a leftover result is named after the call, following a renamed function", () => {
  assert.equal(one("const isMissingResult = getActiveUser(); f(isMissingResult);", {}), "const activeUser = getActiveUser(); f(activeUser);");
  assert.equal(one("const callback = () => 1; const callbackResult = callback(); f(callbackResult);", { callback: "getVisibleChats" }), "const getVisibleChats = () => 1; const visibleChats = getVisibleChats(); f(visibleChats);");
});

test("an entry is named after the list it is picked from", () => {
  assert.equal(one("const value = read(); const valueEntry = value[id]; f(valueEntry);", { value: "updatesByID" }), "const updatesByID = read(); const update = updatesByID[id]; f(update);");
  assert.equal(one("const value4Entry = parentPath[index] || {}; f(value4Entry);", {}), "const parentPathEntry = parentPath[index] || {}; f(parentPathEntry);");
  assert.equal(one("const options3Entry = FEED_LOCALE_ALIASES[id]; f(options3Entry);", {}), "const feedLocaleAlias = FEED_LOCALE_ALIASES[id]; f(feedLocaleAlias);");
  for (const code of ["const valueEntry = items[id]; f(valueEntry);", "const valueEntry = updates[id]; f(valueEntry, update);", "const lastEntry = updates[id]; f(lastEntry);"]) assert.equal(one(code, {}), code);
});

test("a neighbour set apart keeps its own names when a group key is renamed", () => {
  const files = new Map([
    ["P/Box.jsx", "const { value26 } = useBox(); g(value26);"],
    ["P/BoxHooks/useBox.jsx", "export const useBox = () => { const value26 = read(); return { value26 }; };"],
    ["P/Other.jsx", 'import { Box } from "./Box.jsx"; export const Other = ({ value26 }) => f(value26, <Box />);'],
  ]);
  const { files: out } = handLocals(files, { keys: { "P/Box": { value26: "limit" } }, apart: ["P/Other.jsx"] });
  assert.equal(out.get("P/Box.jsx"), "const { limit } = useBox(); g(limit);");
  assert.equal(out.get("P/Other.jsx"), files.get("P/Other.jsx"));
  assert.throws(() => handLocals(files, { keys: { "P/Box": { value26: "limit" } } }), /uses the key value26/);
});

test("data named after its storage key loses the hook name, a real hook keeps it", () => {
  assert.equal(one('const useUserPrompts = (await read("TM_useUserPrompts")) || []; f(useUserPrompts);', {}), 'const storedUserPrompts = (await read("TM_useUserPrompts")) || []; f(storedUserPrompts);');
  assert.equal(one("f((useUserPrompt) => useUserPrompt.id);", {}), "f((userPrompt) => userPrompt.id);");
  for (const code of ["const useUserPrompts = () => 1; f(useUserPrompts);", "function useUserPrompts() {} f(useUserPrompts);", "const useUserPrompts = makeHook(); f(useUserPrompts);"]) assert.equal(one(code, {}), code);
});

test("a made-up setter follows a state that already has a real name", () => {
  assert.equal(one("const [usePaddle, setFlag2] = useState(true); setFlag2(false);", {}), "const [usePaddle, setUsePaddle] = useState(true); setUsePaddle(false);");
});

test("the second table counts its places in what the first one leaves", () => {
  const files = new Map([["A.jsx", "a((value) => f(value)); b((value) => g(value)); const [flag, setFlag] = useState(1); setFlag(flag);"]]);
  const { files: out, stats } = handLocals(files, { locals: { "A.jsx": { value: "chat" } }, more: { "A.jsx": { value: "folder", flag: "isOpen" } } });
  assert.equal(out.get("A.jsx"), "a((chat) => f(chat)); b((folder) => g(folder)); const [isOpen, setIsOpen] = useState(1); setIsOpen(isOpen);");
  assert.deepEqual([stats.chosen, stats.followed], [3, 1]);
  assert.throws(() => handLocals(files, { locals: { "A.jsx": { value: "chat" } }, more: { "A.jsx": { "value#2": "folder" } } }), /no such variable/);
});
