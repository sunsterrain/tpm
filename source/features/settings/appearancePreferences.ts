import { createPersistedState } from "../../services/storage/persistedState.ts";

export const useNewBackgroundBadgeClosed = createPersistedState<boolean>("useNewBackgroundBadgeClosed");

export const useChatRightPanelWidth = createPersistedState<number | null>("useChatRightPanelWidth");

export const useContentWidth = createPersistedState<number | string>("useContentWidth");
export const useWidenMultiResponse = createPersistedState<boolean>("useWidenMultiResponse");

export const useFontSize = createPersistedState<string>("useFontSize");
export const useSidebarColorHue = createPersistedState<number>("useSidebarColorHue");
export const useCompactSidebarLine = createPersistedState<boolean>("useCompactSidebarLine");

export const useSidebarWidth = createPersistedState<number | string>("useSidebarWidth");
export const useSavedSidebarOpen = createPersistedState<boolean>("usedSavedSidebarOpen");
export const useSavedSidebarWidth = createPersistedState<number | string>("useSavedSidebarWidth");

export const useSidebarTheme = createPersistedState<string>("useSidebarTheme");
export const useThemeMode = createPersistedState<string>("useThemeMode");
export const useHiddenButtons = createPersistedState<string[]>("useHiddenButtons");
export const useActionButtonsLabel = createPersistedState<boolean>("useActionButtonsLabel");
