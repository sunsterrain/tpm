import { createPersistedState } from "../../services/storage/persistedState.js";

export const useFinalizeResponseSettings = createPersistedState(
  "useFinalizeResponseSettings",
);

export const useShowEstimatedCost = createPersistedState(
  "useShowEstimatedCost",
);

export const useShowContextLengthIndicator = createPersistedState(
  "useShowContextLengthIndicator",
);

export const useCustomNumberMessagesToLoad = createPersistedState(
  "useCustomNumberMessagesToLoad",
);

export const useShowNextMessageContentTokens = createPersistedState(
  "useShowNextMessageContentTokens",
);

export const useDefaultSystemMessage = createPersistedState(
  "useDefaultSystemMessage",
);

export const useEnterToSend = createPersistedState("useEnterToSend");
export const useSoundMode = createPersistedState("useSoundMode");
export const useVoiceAutoSend = createPersistedState("useVoiceAutoSend");
export const useDraftContent = createPersistedState("useDraftContent");
export const useAutomaticTitle = createPersistedState("useAutomaticTitle");
export const useTitleGenerationSettings = createPersistedState(
  "useTitleGenerationSettings",
);

export const useSideChatSettings = createPersistedState("useSideChatSettings");
export const useContextSummarySettings = createPersistedState(
  "useContextSummarySettings",
);

export const useEnhancedRendering = createPersistedState(
  "useEnhancedRendering",
);

export const useQueueDelaySeconds = createPersistedState(
  "useQueueDelaySeconds",
);

export const useHiddenInputActions = createPersistedState(
  "useHiddenInputActions",
);

export const useOpenEditorClicked = createPersistedState(
  "useOpenEditorClicked",
);

export const useExampleFilled = createPersistedState("useExampleFilled");
export const useSuggestKeywords = createPersistedState("useSuggestKeywords");
export const useEnableKB = createPersistedState("useEnableKB");
