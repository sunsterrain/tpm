import { createPersistedState } from "../../services/storage/persistedState.js";

export const useProviderSettings = createPersistedState("useProviderSettings");
export const useResetOpenAIProxyAt = createPersistedState(
  "useResetOpenAIProxyAt",
);

export const useCurrentCompletionEndpoint = createPersistedState(
  "useCurrentCompletionEndpoint",
);
