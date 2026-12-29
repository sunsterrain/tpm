import assert from "node:assert/strict";
import { test } from "node:test";
import { loadSource } from "./support/load-source.mjs";

const plainReact =
  "export const useMemo = (make) => make(); export const useCallback = (callback) => callback;";
const selection = await loadSource("features/models/modelSelection.ts");
const { useModelSelection } = await loadSource("features/models/useModelSelection.ts", {
  react: plainReact,
});
const { useModelPresetList } = await loadSource("features/models/picker/useModelPresetList.ts", {
  "modelPreferences.ts": "export const useModelPresets = () => globalThis.presetState;",
  "@lingui/core": "export const i18n = { _: (id, values) => `Preset ${values.nextPresetNumber}` };",
  react: plainReact,
});

const models = {
  alpha: { id: "alpha", installed: true, providerTools: ["search", "code"] },
  beta: { id: "beta", installed: true, providerTools: ["code"] },
  gamma: { id: "gamma", new: true },
};

/** A chat with its own state, as the composer holds it. */
function openChat({ selected = [], installed = ["alpha"], needsDefaultModel = false } = {}) {
  const chat = { selected, installed, primary: null, defaultModel: undefined, focused: 0 };
  chat.hook = () =>
    useModelSelection({
      selectedModelIDs: chat.selected,
      getModelInfo: (id) => models[id],
      needsDefaultModel,
      selectModel: (id) => (chat.primary = id),
      setSelectedModelIDs: (ids) => (chat.selected = ids),
      setUserInstalledModelIDs: (update) => (chat.installed = update(chat.installed)),
      setDefaultModel: (value) => (chat.defaultModel = value),
      focusTextInput: () => chat.focused++,
    });
  return chat;
}

function openPresets(initial, selected) {
  const store = { presets: initial };
  const read = () => {
    globalThis.presetState = [store.presets, (update) => (store.presets = update(store.presets))];
    return useModelPresetList(store.selected);
  };
  store.selected = selected;
  return { store, read };
}

test("choosing one model selects it, makes it primary and focuses the text box", (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const chat = openChat();
  chat.hook().handleModelsSelected(["alpha"]);
  assert.deepEqual([chat.selected, chat.primary], [["alpha"], "alpha"]);
  t.mock.timers.tick(399);
  assert.equal(chat.focused, 0);
  t.mock.timers.tick(1);
  assert.equal(chat.focused, 1);
});

test("choosing several models keeps their order and the first is primary", () => {
  const chat = openChat();
  chat.hook().handleModelsSelected(["beta", "alpha"]);
  assert.deepEqual([chat.selected, chat.primary], [["beta", "alpha"], "beta"]);
});

test("unknown models are dropped", () => {
  const chat = openChat();
  chat.hook().handleModelsSelected(["gone", "beta"]);
  assert.deepEqual([chat.selected, chat.primary], [["beta"], "beta"]);
});

test("an empty, unknown or missing list changes nothing", () => {
  for (const request of [[], ["gone"], undefined]) {
    const chat = openChat({ selected: ["alpha"] });
    chat.hook().handleModelsSelected(request);
    assert.deepEqual([chat.selected, chat.installed, chat.primary], [["alpha"], ["alpha"], null]);
  }
});

test("a model that is not installed gets installed once, in front", () => {
  const chat = openChat({ installed: ["alpha", "beta"] });
  chat.hook().handleModelsSelected(["gamma", "alpha"]);
  assert.deepEqual(chat.installed, ["gamma", "alpha", "beta"]);
  chat.hook().handleModelsSelected(["gamma"]);
  assert.deepEqual(chat.installed, ["gamma", "alpha", "beta"]);
});

test("an unchanged installed list keeps its identity, a missing one becomes a list", () => {
  const installed = ["alpha"];
  assert.equal(selection.installModelIDs(installed, ["alpha"]), installed);
  assert.deepEqual(selection.installModelIDs(null, []), []);
});

test("the default model is saved only when there is none, as an ID or a list", () => {
  const first = openChat({ needsDefaultModel: true });
  first.hook().handleModelsSelected(["alpha"]);
  assert.equal(first.defaultModel, "alpha");
  first.hook().handleModelsSelected(["alpha", "beta"]);
  assert.deepEqual(first.defaultModel, ["alpha", "beta"]);
  const other = openChat();
  other.hook().handleModelsSelected(["alpha"]);
  assert.equal(other.defaultModel, undefined);
});

test("chats do not share a selection", () => {
  const [first, second] = [openChat({ selected: ["alpha"] }), openChat({ selected: ["alpha"] })];
  first.hook().handleModelsSelected(["beta"]);
  assert.deepEqual([first.selected, second.selected], [["beta"], ["alpha"]]);
});

test("only the provider tools every selected model has are offered", () => {
  assert.deepEqual(openChat({ selected: ["alpha", "beta"] }).hook().availableProviderToolIDs, [
    "code",
  ]);
  assert.deepEqual(openChat({ selected: ["alpha", "gamma"] }).hook().availableProviderToolIDs, []);
  assert.deepEqual(openChat().hook().availableProviderToolIDs, []);
});

test("new models disappear once dismissed or installed", () => {
  const list = Object.values(models);
  assert.deepEqual(
    selection.getNewModels(list, []).map((model) => model.id),
    ["gamma"],
  );
  assert.deepEqual(selection.getNewModels(list, selection.dismissModelID(null, "gamma")), []);
  assert.deepEqual(selection.dismissModelID(["gamma"], "gamma"), ["gamma"]);
});

test("a preset is saved, recognised in any order, renamed and deleted", () => {
  const { store, read } = openPresets(undefined, ["alpha", "beta", "alpha"]);
  read().saveSelectionAsPreset();
  assert.equal(store.presets.length, 1);
  assert.deepEqual(
    [store.presets[0].name, store.presets[0].modelIDs],
    ["Preset 1", ["alpha", "beta"]],
  );
  store.presets = JSON.parse(JSON.stringify(store.presets));
  store.selected = ["beta", "alpha"];
  assert.equal(read().activePreset.name, "Preset 1");
  read().renameActivePreset("  Fast pair ");
  read().renameActivePreset("   ");
  assert.equal(store.presets[0].name, "Fast pair");
  read().deletePreset(store.presets[0].id);
  assert.deepEqual(store.presets, []);
});

test("one model alone is never a preset", () => {
  const { store, read } = openPresets([], ["alpha"]);
  read().saveSelectionAsPreset();
  assert.deepEqual(store.presets, []);
  assert.equal(read().activePreset, null);
});
