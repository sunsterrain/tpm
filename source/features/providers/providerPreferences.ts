import { createPersistedState } from "../../services/storage/persistedState.ts";

export const useProviderSettings = createPersistedState<Record<string, any>>("useProviderSettings");
export const useResetOpenAIProxyAt = createPersistedState<number>("useResetOpenAIProxyAt");

export const useCurrentCompletionEndpoint = createPersistedState<string>("useCurrentCompletionEndpoint");
