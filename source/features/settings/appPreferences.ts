import { createPersistedState } from "../../services/storage/persistedState.ts";
import type { DateValue } from "../../shared/types";

export const useKeyboardShortcuts = createPersistedState<Record<string, string>>("useKeyboardShortcuts");

export const useExtensionURLs = createPersistedState<string[]>("useExtensionURLs");
export const useInstallMobileTipDismissed = createPersistedState<boolean>("useInstallMobileTipDismissed");

export const useStateUpdateHistory = createPersistedState<Record<string, any>>("useStateUpdateHistory");

export const useLatestSeenUpdate = createPersistedState<DateValue | null | undefined>("useLatestSeenUpdate");
