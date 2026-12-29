import { useMemo } from "react";
import { i18n } from "@lingui/core";
import { useModelPresets } from "../modelPreferences.ts";
import {
  addPreset,
  findPresetForSelection,
  removePreset,
  renamePreset,
  toPresetList,
} from "./modelPresets.ts";

/** The saved presets, the one matching the current selection, and its actions. */
export function useModelPresetList(selectedModelIDs: string[]) {
  const [savedPresets, setSavedPresets] = useModelPresets([]);
  const presets = useMemo(() => toPresetList(savedPresets), [savedPresets]);
  const activePreset = useMemo(
    () => findPresetForSelection(presets, selectedModelIDs),
    [presets, selectedModelIDs],
  );

  const saveSelectionAsPreset = () => {
    const modelIDs = Array.from(new Set(selectedModelIDs));
    if (modelIDs.length <= 1) return;
    setSavedPresets((previousPresets: any[]) => {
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

  const renameActivePreset = (name: string) => {
    const trimmedName = name.trim();
    if (!activePreset || !trimmedName) return;
    setSavedPresets((previousPresets: any[]) =>
      renamePreset(previousPresets, activePreset.id, trimmedName),
    );
  };

  const deletePreset = (presetID: string) => {
    setSavedPresets((previousPresets: any[]) => removePreset(previousPresets, presetID));
  };

  return {
    presets,
    activePreset,
    saveSelectionAsPreset,
    renameActivePreset,
    deletePreset,
  };
}
