import { createPersistedState } from "../../services/storage/persistedState.ts";
import type { CustomModel, ModelParameters } from "../../shared/types";

export const useModelToAutoFillCharacter = createPersistedState<string>("useModelToAutoFillCharacter");

export const useCustomModels = createPersistedState<CustomModel[]>("useCustomModels");
export const useModelsSettings = createPersistedState<Record<string, any>>("useModelsSettings");
export const useDismissedNewModelIDs = createPersistedState<string[]>("useDismissedNewModelIDs");

export const useModelPresets = createPersistedState<Array<Record<string, any>>>("useModelPresets");
export const useDefaultModel = createPersistedState<any>("useDefaultModel");
export const useUserInstalledModelIDs = createPersistedState<string[]>("useUserInstalledModelIDs");

export const useDefaultModelParameters = createPersistedState<Partial<ModelParameters>>("useDefaultModelParameters");

export const useStreaming = createPersistedState<boolean>("useStreaming");
export const useThinkingOptions = createPersistedState<any>("useThinkingOptions");
export const useEnableBackgroundMode = createPersistedState<boolean>("useEnableBackgroundMode");
