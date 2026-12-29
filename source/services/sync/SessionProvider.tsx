import { useServerHostConfig } from "../api/serverHostConfig.ts";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useStoredUserPrompts } from "./SyncResponseParser.ts";
import { useUserCharacters } from "../../features/agents/useUserCharacters.ts";
import { useInstalledPlugins } from "../../features/plugins/useInstalledPlugins.ts";
import { useLingui } from "@lingui/react";
import EventEmitter from "eventemitter3";
import { describeSyncedSettings } from "./describeSyncedSettings.ts";
import { useSyncedSettingSetters } from "./useSyncedSettingSetters.ts";
import { useScheduledSync } from "./useScheduledSync.ts";
import { startOrQueueSync } from "./startOrQueueSync.ts";
import { uploadLocalBlobs } from "./uploadLocalBlobs.ts";
import { sync } from "./sync.ts";
import { resetUserSettings } from "./resetUserSettings.ts";
import {
  useDeletedCharacterIDs,
  useDeletedMemoryIDs,
} from "../../features/agents/agentPreferences.ts";
import { useLastVerifiedToken } from "../../features/account/accountPreferences.ts";
import {
  useSyncInitiatedOnDevice,
  useSyncStats,
  useSyncSettingsEnabledMap,
} from "../../features/backup/syncPreferences.ts";
import {
  useFolderList,
  useDeletedFolderIDs,
  useDeletedChatIDs,
} from "../../features/chat/history/chatListPreferences.ts";
import { useDeletedPromptIDs } from "../../features/prompts/promptPreferences.ts";
import { useDeletedPluginIDs } from "../../features/plugins/pluginPreferences.ts";
import { SessionContext } from "./Session.ts";
import type { ReactNode } from "react";

export function SessionProvider({ children }: { children: ReactNode }) {
  const serverHostConfig = useServerHostConfig();
  const [, setSyncInitiatedOnDevice] = useSyncInitiatedOnDevice(false);
  const [syncStats, setSyncStats] = useSyncStats(null);
  const [syncLoading, setSyncLoading] = useState(false);
  const [syncError, setSyncError] = useState<any>(null);
  const [, setFolderList] = useFolderList([]);
  const [, setDeletedFolderIDs] = useDeletedFolderIDs([]);
  const [, setDeletedChatIDs] = useDeletedChatIDs([]);
  const [syncStatus, setSyncStatus] = useState("init");
  const [syncDetails, setSyncDetails] = useState<Record<string, any>>({});
  const [, setUserPrompts] = useStoredUserPrompts([]);
  const [deletedPromptIDs, setDeletedPromptIDs] = useDeletedPromptIDs([]);
  const [, setUserCharacters] = useUserCharacters(null);
  const [deletedCharacterIDs, setDeletedCharacterIDs] = useDeletedCharacterIDs([]);
  const [lastVerifiedToken, setLastVerifiedToken] = useLastVerifiedToken(null);
  const [syncSettingsEnabledMap] = useSyncSettingsEnabledMap({});
  const [deletedPluginIDs, setDeletedPluginIDs] = useDeletedPluginIDs([]);
  const [deletedMemoryIDs, setDeletedMemoryIDs] = useDeletedMemoryIDs([]);
  const [, setInstalledPlugins] = useInstalledPlugins(null);
  const syncQueueRef = useRef<HTMLDivElement | null>(null);
  const rerunRequestedRef = useRef(false);
  const { i18n } = useLingui();
  const appliedRemoteSettingsRef = useRef<any>({});
  const settingSetters = useSyncedSettingSetters();
  const {
    setStateUpdateHistory,
    setUserMemories,
    setDefaultModelParameters,
    setProviderSettings,
    setUserInstalledModelIDs,
  } = settingSetters;
  const { exampleChats } = serverHostConfig || {};
  const eventEmitterRef = useRef(new EventEmitter());
  // The setters never change order, so the list itself can serve as the dependency list.
  const userSettings = useMemo(
    () => describeSyncedSettings(settingSetters),
    Object.values(settingSetters),
  );
  const scheduleSync = useScheduledSync({
    userSettings,
    appliedRemoteSettingsRef,
    syncQueueRef,
    rerunRequestedRef,
    setStateUpdateHistory,
    setSyncStatus,
  });
  const handleUploadLocalBlobs = useCallback(
    () =>
      uploadLocalBlobs({
        eventEmitterRef,
        setFolderList,
      }),
    [setFolderList],
  );
  const syncContext = {
    setUserPrompts,
    scheduleSync,
    handleUploadLocalBlobs,
    setUserCharacters,
    setInstalledPlugins,
    deletedCharacterIDs,
    deletedMemoryIDs,
    deletedPluginIDs,
    deletedPromptIDs,
    exampleChats,
    i18n,
    appliedRemoteSettingsRef,
    eventEmitterRef,
    serverHostConfig,
    setDefaultModelParameters,
    setDeletedCharacterIDs,
    setDeletedChatIDs,
    setDeletedFolderIDs,
    setDeletedMemoryIDs,
    setDeletedPluginIDs,
    setDeletedPromptIDs,
    setSyncLoading,
    setFolderList,
    setProviderSettings,
    setSyncDetails,
    setSyncError,
    setStateUpdateHistory,
    setSyncInitiatedOnDevice,
    setSyncStats,
    setSyncStatus,
    setUserInstalledModelIDs,
    setUserMemories,
    syncSettingsEnabledMap,
    syncStats,
    userSettings,
  };
  const runSync = useCallback(
    (...args: any) => (sync as any)(syncContext, ...args),
    Object.values(syncContext),
  );
  const reSyncEverything = useCallback(
    () =>
      startOrQueueSync({
        syncQueueRef,
        rerunRequestedRef,
        runSync: () =>
          runSync(new Date(0), {
            resync: true,
          }),
        onSettled: ({ rerunRequested }) => {
          console.debug("Resync finished");
          if (rerunRequested) {
            scheduleSync();
          }
        },
        startEvenIfRunning: true,
      }),
    [runSync, scheduleSync],
  );
  const syncSinceLast = useCallback(
    () =>
      runSync(syncStats?.lastSyncAt || new Date(0), {
        lastSyncBySections: syncStats?.lastSyncBySections,
      }),
    [syncStats, runSync],
  );
  const resetSettings = useCallback(
    () => resetUserSettings({ ...settingSetters, setDeletedMemoryIDs }),
    [...Object.values(settingSetters), setDeletedMemoryIDs],
  );
  useEffect(() => {
    window.__SYNC_WITH_LATEST_VALUES = syncSinceLast;
  }, [syncSinceLast]);
  const sessionContextValue = useMemo(
    () => ({
      syncLoading,
      syncError,
      syncStats,
      setSyncStats,
      sync: syncSinceLast,
      reSyncEverything,
      scheduleSync,
      syncStatus,
      syncDetails,
      lastVerifiedToken,
      syncEventRef: eventEmitterRef,
      resetUserSettings: resetSettings,
    }),
    [
      syncLoading,
      syncError,
      syncStats,
      setSyncStats,
      syncSinceLast,
      reSyncEverything,
      scheduleSync,
      syncStatus,
      syncDetails,
      lastVerifiedToken,
      eventEmitterRef,
      resetSettings,
    ],
  );
  return <SessionContext.Provider value={sessionContextValue}>{children}</SessionContext.Provider>;
}
