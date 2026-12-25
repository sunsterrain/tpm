// A preset is a named set of models that answer together: { id, name, modelIDs }.
// These functions never change the list they are given.
export const toPresetList = (presets) =>
  Array.isArray(presets) ? presets : [];

/** The saved preset holding exactly the selected models, in any order. */
export function findPresetForSelection(presets, selectedModelIDs) {
  const selectedIDs = new Set(selectedModelIDs);
  if (selectedIDs.size <= 1) return null;
  return toPresetList(presets).find((preset) => {
    const modelIDs = toPresetList(preset?.modelIDs);
    return (
      modelIDs.length === selectedIDs.size &&
      modelIDs.every((modelID) => selectedIDs.has(modelID))
    );
  });
}

export const addPreset = (presets, preset) => [
  ...toPresetList(presets),
  preset,
];

export const renamePreset = (presets, presetID, name) =>
  toPresetList(presets).map((preset) =>
    preset.id === presetID ? { ...preset, name } : preset,
  );

export const removePreset = (presets, presetID) =>
  toPresetList(presets).filter((preset) => preset.id !== presetID);

/** The preset's models that still exist, in the preset's order. */
export const getPresetModels = (preset, models) =>
  (preset.modelIDs || [])
    .map((modelID) => models.find((model) => model.id === modelID))
    .filter(Boolean);
