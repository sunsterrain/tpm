import type { Dispatch, SetStateAction } from "react";
import { useCallback, useEffect, useRef } from "react";
import Cookies from "js-cookie";
import { startOrQueueSync } from "./startOrQueueSync.ts";
import { useEventListener } from "../storage/persistedState.ts";

/**
 * Starts a sync a few seconds after a synced setting changes. Settings that change while a sync is
 * already running are remembered and synced afterwards.
 */
export function useScheduledSync({
  userSettings,
  appliedRemoteSettingsRef,
  syncQueueRef,
  rerunRequestedRef,
  setStateUpdateHistory,
  setSyncStatus,
}: {
  userSettings: Record<string, any>;
  appliedRemoteSettingsRef: { current: any };
  syncQueueRef: { current: any };
  rerunRequestedRef: { current: any };
  setStateUpdateHistory: (
    nextStateOrUpdater:
      | Record<string, any>
      | ((previousState: Record<string, any>) => Record<string, any>),
  ) => void;
  setSyncStatus: Dispatch<SetStateAction<string>>;
}) {
  const syncTimerRef = useRef<ReturnType<typeof setTimeout>>(null!);
  const changedDuringSyncRef = useRef<any>(null);
  const scheduleSync = useCallback(
    ({ debounceMs = 3000 }: { debounceMs?: number } = {}) => {
      if (Cookies.get("typingmindcloud_token")) {
        if (syncTimerRef.current) {
          clearTimeout(syncTimerRef.current);
        }
        syncTimerRef.current = setTimeout(() => {
          if (
            !startOrQueueSync({
              syncQueueRef,
              rerunRequestedRef,
              runSync: () => window.__SYNC_WITH_LATEST_VALUES(),
              onSettled: ({ rerunRequested }: { rerunRequested: boolean }) => {
                if (changedDuringSyncRef.current) {
                  setStateUpdateHistory((previousStateUpdateHistory) => {
                    const updatedHistory = Object.keys(changedDuringSyncRef.current).reduce(
                      (history, settingName) => ({
                        ...history,
                        [settingName]: new Date().toISOString(),
                      }),
                      previousStateUpdateHistory,
                    );
                    changedDuringSyncRef.current = null;
                    return updatedHistory;
                  });
                  scheduleSync();
                  return;
                }
                if (rerunRequested) {
                  scheduleSync();
                }
              },
            })
          ) {
            console.debug("Sync already in progress, will run again after it");
          }
        }, debounceMs || 3000);
        setSyncStatus("scheduled");
      }
    },
    [setStateUpdateHistory],
  );
  const handleSettingChanged = ({ key }: { key: string }) => {
    const keyPart = key.split("TM_use")[1];
    const settingName = keyPart ? keyPart[0].toLowerCase() + keyPart.slice(1) : "";
    if (appliedRemoteSettingsRef.current[settingName]) {
      appliedRemoteSettingsRef.current[settingName] = false;
      return;
    }
    if (userSettings[settingName]) {
      if (syncQueueRef.current) {
        changedDuringSyncRef.current = {
          ...(changedDuringSyncRef.current || {}),
          [settingName]: true,
        };
        return;
      }
      setStateUpdateHistory((previousStateUpdateHistory) => ({
        ...previousStateUpdateHistory,
        [settingName]: new Date().toISOString(),
      }));
      scheduleSync();
    }
  };
  useEventListener("local-storage", handleSettingChanged);
  useEffect(() => {
    const handleEvent = (customEvent: any) => {
      handleSettingChanged({ key: customEvent.detail.name });
    };
    window.addEventListener("async-storage-updated", handleEvent);
    return () => {
      window.removeEventListener("async-storage-updated", handleEvent);
    };
  }, []);
  useEffect(
    () => () => {
      clearTimeout(syncTimerRef.current);
    },
    [],
  );
  return scheduleSync;
}
