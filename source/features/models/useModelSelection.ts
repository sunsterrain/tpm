import { useCallback, useMemo } from "react";
import {
  getSelectedModels,
  getSharedProviderTools,
  installModelIDs,
  keepKnownModelIDs,
  toDefaultModel,
} from "./modelSelection.ts";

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
}: {
  selectedModelIDs: string[];
  getModelInfo: (...args: any[]) => any;
  needsDefaultModel: any;
  selectModel: any;
  setSelectedModelIDs: (value: any) => void;
  setUserInstalledModelIDs: (value: any) => void;
  setDefaultModel: (value: any) => void;
  focusTextInput: (...args: any[]) => any;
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
    (requestedModelIDs: any) => {
      const modelIDs = keepKnownModelIDs(requestedModelIDs, getModelInfo);
      if (!modelIDs.length) return;
      setUserInstalledModelIDs((installedModelIDs: any) =>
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
