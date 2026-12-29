import { createPersistedState } from "../../services/storage/persistedState.ts";

export const useFinalizeResponseSettings = createPersistedState<{ prompt: string }>("useFinalizeResponseSettings");

export const useShowEstimatedCost = createPersistedState<boolean>("useShowEstimatedCost");

export const useShowContextLengthIndicator = createPersistedState<boolean>("useShowContextLengthIndicator");

export const useCustomNumberMessagesToLoad = createPersistedState<any>("useCustomNumberMessagesToLoad");

export const useShowNextMessageContentTokens = createPersistedState<boolean>(
  "useShowNextMessageContentTokens",
);

export const useDefaultSystemMessage = createPersistedState<string>("useDefaultSystemMessage");

export const useEnterToSend = createPersistedState<boolean>("useEnterToSend");
export const useSoundMode = createPersistedState<boolean>("useSoundMode");
export const useVoiceAutoSend = createPersistedState<boolean>("useVoiceAutoSend");
export const useDraftContent = createPersistedState<Record<string, any>>("useDraftContent");
export const useAutomaticTitle = createPersistedState<boolean>("useAutomaticTitle");
export const useTitleGenerationSettings = createPersistedState<{ prompt: string; model: string }>("useTitleGenerationSettings");

export const useSideChatSettings = createPersistedState<{ model: string }>("useSideChatSettings");
export const useContextSummarySettings = createPersistedState<{ enabled: boolean; prompt: string }>("useContextSummarySettings");

export const useEnhancedRendering = createPersistedState<boolean>("useEnhancedRendering");

export const useQueueDelaySeconds = createPersistedState<any>("useQueueDelaySeconds");

export const useHiddenInputActions = createPersistedState<string[]>("useHiddenInputActions");

export const useOpenEditorClicked = createPersistedState<boolean>("useOpenEditorClicked");

export const useExampleFilled = createPersistedState<boolean>("useExampleFilled");
export const useSuggestKeywords = createPersistedState<boolean>("useSuggestKeywords");
export const useEnableKB = createPersistedState<boolean>("useEnableKB");
