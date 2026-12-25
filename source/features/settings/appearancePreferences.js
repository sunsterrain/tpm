import { createPersistedState } from "../../services/storage/persistedState.js";

export const useNewBackgroundBadgeClosed = createPersistedState(
  "useNewBackgroundBadgeClosed",
);

export const useChatRightPanelWidth = createPersistedState(
  "useChatRightPanelWidth",
);

export const useContentWidth = createPersistedState("useContentWidth");
export const useWidenMultiResponse = createPersistedState(
  "useWidenMultiResponse",
);

export const useFontSize = createPersistedState("useFontSize");
export const useSidebarColorHue = createPersistedState("useSidebarColorHue");
export const useCompactSidebarLine = createPersistedState(
  "useCompactSidebarLine",
);

export const useSidebarWidth = createPersistedState("useSidebarWidth");
export const useSavedSidebarOpen = createPersistedState("usedSavedSidebarOpen");
export const useSavedSidebarWidth = createPersistedState(
  "useSavedSidebarWidth",
);

export const useSidebarTheme = createPersistedState("useSidebarTheme");
export const useThemeMode = createPersistedState("useThemeMode");
export const useHiddenButtons = createPersistedState("useHiddenButtons");
export const useActionButtonsLabel = createPersistedState(
  "useActionButtonsLabel",
);
