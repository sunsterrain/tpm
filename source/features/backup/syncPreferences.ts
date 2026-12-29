import { createPersistedState } from "../../services/storage/persistedState.ts";
import type { SyncStats } from "../../shared/types";

export const useSyncSettingsEnabledMap = createPersistedState<Record<string, boolean>>("useSyncSettingsEnabledMap");

export const useSyncSettingsEnabledMapOpen = createPersistedState<boolean>("useSyncSettingsEnabledMapOpen");

export const useLastRemindedUnsyncedChats = createPersistedState<number>("useLastRemindedUnsyncedChats");

export const useRemindBackupDone = createPersistedState<boolean>("useRemindBackupDone");
export const useLastReminded = createPersistedState<number>("useLastReminded");
export const useLastDismissedSyncErrorAt = createPersistedState<string>("useLastDismissedSyncErrorAt");

export const useSyncInitiatedOnDevice = createPersistedState<boolean>("useSyncInitiatedOnDevice");

export const useSyncStats = createPersistedState<SyncStats | null>("useSyncStats");
export const useExportSelections = createPersistedState<Record<string, boolean>>("useExportSelections");
