import { createPersistedState } from "../../services/storage/persistedState.ts";

export const usePluginPresets = createPersistedState<Array<Record<string, any>>>("usePluginPresets");
export const useEnabledPluginsMap = createPersistedState<Record<string, { enabled: boolean }>>("useEnabledPluginsMap");

export const useSearchEngine = createPersistedState<string>("useSearchEngine");
export const useActivatePlugins = createPersistedState<boolean>("useActivatePlugins");
export const useUserPluginSettings = createPersistedState<Record<string, any>>("useUserPluginSettings");

export const usePluginOAuthTokens = createPersistedState<Record<string, any>>("usePluginOAuthTokens");

export const usePluginsFilled = createPersistedState<boolean>("usePluginsFilled");
export const useCustomSearchEngineID = createPersistedState<string>("useCustomSearchEngineID");

export const useCustomSearchAPIKey = createPersistedState<string>("useCustomSearchAPIKey");

export const useCachedPluginPreviewSettings = createPersistedState<Record<string, any>>(
  "useCachedPluginPreviewSettings",
);

export const useDeletedPluginIDs = createPersistedState<string[]>("useDeletedPluginIDs");
export const useDraftMCPServersJSON = createPersistedState<string>("useDraftMCPServersJSON");

export const useSavedMCPConnectorDetails = createPersistedState<any>("useSavedMCPConnectorDetails");

export const useSavedMCPServersJSON = createPersistedState<string>("useSavedMCPServersJSON");

export const useLastConnectorChecked = createPersistedState<any>("useLastConnectorChecked");

export const useUserPreferredConnectorID = createPersistedState<string>("useUserPreferredConnectorID");

export const useOAuthStateStore = createPersistedState<Record<string, any>>("useOAuthStateStore");
