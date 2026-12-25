import { useCallback, useMemo } from "react";
import {
  getSelectedModels,
  getSharedProviderTools,
  installModelIDs,
  keepKnownModelIDs,
  toDefaultModel,
} from "./modelSelection.js";

const FOCUS_DELAY_MS = 400;
/** What the current chat's model selection means, and how to change it. */
export function useModelSelection({
  selectedModelIDs,
  getModelInfo,
  needsDefaultModel,
  selectModel,
  setSelectedModelIDs,
  setUserInstalledModelIDs,
  setDefaultModel,
  focusTextInput,
}) {
  const responseModels = useMemo(
    () => getSelectedModels(selectedModelIDs, getModelInfo),
    [selectedModelIDs, getModelInfo],
  );
  const availableProviderToolIDs = useMemo(
    () => getSharedProviderTools(responseModels),
    [responseModels],
  );
  const handleModelsSelected = useCallback(
    (requestedModelIDs) => {
      const modelIDs = keepKnownModelIDs(requestedModelIDs, getModelInfo);
      if (!modelIDs.length) return;
      setUserInstalledModelIDs((installedModelIDs) =>
        installModelIDs(installedModelIDs, modelIDs),
      );
      setSelectedModelIDs(modelIDs);
      selectModel(modelIDs[0]);
      if (needsDefaultModel) {
        setDefaultModel(toDefaultModel(modelIDs));
      }
      setTimeout(() => {
        focusTextInput();
      }, FOCUS_DELAY_MS);
    },
    [
      focusTextInput,
      getModelInfo,
      setSelectedModelIDs,
      setDefaultModel,
      setUserInstalledModelIDs,
      needsDefaultModel,
      selectModel,
    ],
  );
  return { responseModels, availableProviderToolIDs, handleModelsSelected };
}
