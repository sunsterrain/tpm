import { createPersistedState } from "../../services/storage/persistedState.js";

export const useSyncSettingsEnabledMap = createPersistedState(
  "useSyncSettingsEnabledMap",
);

export const useSyncSettingsEnabledMapOpen = createPersistedState(
  "useSyncSettingsEnabledMapOpen",
);

export const useLastRemindedUnsyncedChats = createPersistedState(
  "useLastRemindedUnsyncedChats",
);

export const useRemindBackupDone = createPersistedState("useRemindBackupDone");
export const useLastReminded = createPersistedState("useLastReminded");
export const useLastDismissedSyncErrorAt = createPersistedState(
  "useLastDismissedSyncErrorAt",
);

export const useSyncInitiatedOnDevice = createPersistedState(
  "useSyncInitiatedOnDevice",
);

export const useSyncStats = createPersistedState("useSyncStats");
export const useExportSelections = createPersistedState("useExportSelections");
