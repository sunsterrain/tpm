import { createPersistedState } from "../../services/storage/persistedState.js";

export const useModelToAutoFillCharacter = createPersistedState(
  "useModelToAutoFillCharacter",
);

export const useCustomModels = createPersistedState("useCustomModels");
export const useModelsSettings = createPersistedState("useModelsSettings");
export const useDismissedNewModelIDs = createPersistedState(
  "useDismissedNewModelIDs",
);

export const useModelPresets = createPersistedState("useModelPresets");
export const useDefaultModel = createPersistedState("useDefaultModel");
export const useUserInstalledModelIDs = createPersistedState(
  "useUserInstalledModelIDs",
);

export const useDefaultModelParameters = createPersistedState(
  "useDefaultModelParameters",
);

export const useStreaming = createPersistedState("useStreaming");
export const useThinkingOptions = createPersistedState("useThinkingOptions");
export const useEnableBackgroundMode = createPersistedState(
  "useEnableBackgroundMode",
);
