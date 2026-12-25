import { useMemo } from "react";
import { i18n } from "@lingui/core";
import { useModelPresets } from "../modelPreferences.js";
import {
  addPreset,
  findPresetForSelection,
  removePreset,
  renamePreset,
  toPresetList,
} from "./modelPresets.js";

/** The saved presets, the one matching the current selection, and its actions. */
export function useModelPresetList(selectedModelIDs) {
  const [savedPresets, setSavedPresets] = useModelPresets([]);
  const presets = useMemo(() => toPresetList(savedPresets), [savedPresets]);
  const activePreset = useMemo(
    () => findPresetForSelection(presets, selectedModelIDs),
    [presets, selectedModelIDs],
  );

  const saveSelectionAsPreset = () => {
    const modelIDs = Array.from(new Set(selectedModelIDs));
    if (modelIDs.length <= 1) return;
    setSavedPresets((previousPresets) => {
      const nextPresetNumber = toPresetList(previousPresets).length + 1;
      return addPreset(previousPresets, {
        id: `preset_${Date.now()}`,
        name: i18n._({
          id: "eew1Oi" /* Preset {nextPresetNumber} */,
          values: {
            nextPresetNumber,
          },
        }),
        modelIDs,
      });
    });
  };

  const renameActivePreset = (name) => {
    const trimmedName = name.trim();
    if (!activePreset || !trimmedName) return;
    setSavedPresets((previousPresets) =>
      renamePreset(previousPresets, activePreset.id, trimmedName),
    );
  };

  const deletePreset = (presetID) => {
    setSavedPresets((previousPresets) =>
      removePreset(previousPresets, presetID),
    );
  };

  return {
    presets,
    activePreset,
    saveSelectionAsPreset,
    renameActivePreset,
    deletePreset,
  };
}
