import { createPersistedState } from "../../services/storage/persistedState.ts";

export const useKeyboardShortcuts = createPersistedState("useKeyboardShortcuts");

export const useExtensionURLs = createPersistedState("useExtensionURLs");
export const useInstallMobileTipDismissed = createPersistedState("useInstallMobileTipDismissed");

export const useStateUpdateHistory = createPersistedState("useStateUpdateHistory");

export const useLatestSeenUpdate = createPersistedState("useLatestSeenUpdate");
