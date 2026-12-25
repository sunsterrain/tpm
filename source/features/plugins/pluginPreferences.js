import { createPersistedState } from "../../services/storage/persistedState.js";

export const usePluginPresets = createPersistedState("usePluginPresets");
export const useEnabledPluginsMap = createPersistedState(
  "useEnabledPluginsMap",
);

export const useSearchEngine = createPersistedState("useSearchEngine");
export const useActivatePlugins = createPersistedState("useActivatePlugins");
export const useUserPluginSettings = createPersistedState(
  "useUserPluginSettings",
);

export const usePluginOAuthTokens = createPersistedState(
  "usePluginOAuthTokens",
);

export const usePluginsFilled = createPersistedState("usePluginsFilled");
export const useCustomSearchEngineID = createPersistedState(
  "useCustomSearchEngineID",
);

export const useCustomSearchAPIKey = createPersistedState(
  "useCustomSearchAPIKey",
);

export const useCachedPluginPreviewSettings = createPersistedState(
  "useCachedPluginPreviewSettings",
);

export const useDeletedPluginIDs = createPersistedState("useDeletedPluginIDs");
export const useDraftMCPServersJSON = createPersistedState(
  "useDraftMCPServersJSON",
);

export const useSavedMCPConnectorDetails = createPersistedState(
  "useSavedMCPConnectorDetails",
);

export const useSavedMCPServersJSON = createPersistedState(
  "useSavedMCPServersJSON",
);

export const useLastConnectorChecked = createPersistedState(
  "useLastConnectorChecked",
);

export const useUserPreferredConnectorID = createPersistedState(
  "useUserPreferredConnectorID",
);

export const useOAuthStateStore = createPersistedState("useOAuthStateStore");
