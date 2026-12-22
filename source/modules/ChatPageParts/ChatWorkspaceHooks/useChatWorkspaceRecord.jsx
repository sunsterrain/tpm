import { useCallback, useMemo, useRef } from "react";
import {
  handleStore2,
  upsertMemory,
} from "../../agents/MemoryCommandRuntime.jsx";
import {
  hueToColor,
  getHueBackgroundColor,
  normalizeChats,
  haveChatsChanged,
  uniqueTagsByName,
} from "../../ChatUtilities.jsx";
import { captureException } from "@sentry/browser";
export function useChatWorkspaceRecord({
  setDeletedMemoryIDs,
  chatStoreRef,
  isDarkMode,
  scheduleSync,
  setChatUniqeTags2: setChatUniqeTags,
  setChats,
  setChatsLoaded,
  setUserMemories,
  sidebarColorHue,
  viewArchivedChats,
}) {
  const value12 = useCallback(
    ({ action, memory } = {}) => {
      if (memory?.id) {
        if (action === "delete") {
          setDeletedMemoryIDs((previousDeletedMemoryIDs) => [
            ...previousDeletedMemoryIDs,
            memory.id,
          ]);
        }
        setUserMemories((previousUserMemories) =>
          action === "delete"
            ? handleStore2({
                store: previousUserMemories,
                id: memory.id,
              }).store
            : upsertMemory({
                store: previousUserMemories,
                memory,
              }).store,
        );
        scheduleSync();
      }
    },
    [setUserMemories, setDeletedMemoryIDs, scheduleSync],
  );
  const record = useMemo(
    () => ({
      "--sidebar-menu-color": hueToColor({
        hue: sidebarColorHue,
        level: 17,
        saturation: 49,
      }),
      "--sidebar-color": hueToColor({
        hue: sidebarColorHue,
        level: 5,
        saturation: 76,
      }),
      "--popup-color": hueToColor({
        hue: sidebarColorHue,
        level: isDarkMode ? 20 : 5,
      }),
      "--workspace-color": hueToColor({
        hue: sidebarColorHue,
        level: 18,
        saturation: 29,
      }),
      "--main-dark-color": "#1b1d21",
      "--main-dark-popup-color": "#1A1C1F",
      "--brand-color": getHueBackgroundColor({
        hue: sidebarColorHue,
      }),
    }),
    [sidebarColorHue, isDarkMode],
  );
  const ref3 = useRef(() => {});
  const callback3 = useCallback((value) => {
    if (value) {
      setChats((previousChats) =>
        previousChats.map((previousChat) => {
          const valueEntry = value[previousChat.id];
          if (!valueEntry) return previousChat;
          const chat = normalizeChats([valueEntry])[0];
          return {
            ...previousChat,
            ...chat,
          };
        }),
      );
      window.localStorage.setItem(
        "TM_crossTabLastSynced",
        new Date().getTime(),
      );
    }
  }, []);
  const handleScheduleSync = useCallback(
    async (items, value = true) => {
      callback3(
        await chatStoreRef.current.bulkUpdateChatFields(
          items.reduce((accumulator, item) => {
            accumulator[item] = {
              archivedAt: value ? new Date() : null,
              syncedAt: null,
            };
            return accumulator;
          }, {}),
        ),
      );
      scheduleSync();
    },
    [callback3, scheduleSync, chatStoreRef],
  );
  const callback5 = useCallback(
    async ({ withArchived = viewArchivedChats } = {}) => {
      try {
        const allChats = await chatStoreRef.current.getAllChats({
          withArchived,
        });
        let flag16 = false;
        setChats((previousChats) =>
          haveChatsChanged(previousChats, allChats)
            ? ((flag16 = true), allChats)
            : previousChats,
        );
        setChatsLoaded(true);
        if (flag16) {
          setChatUniqeTags(uniqueTagsByName(allChats));
        }
        return allChats;
      } catch (error) {
        captureException(error, {
          extra: {
            source: "load-chat-error",
          },
        });
        console.error("load chat error", error);
      }
    },
    [setChatUniqeTags, viewArchivedChats],
  );
  return {
    callback3,
    callback4: handleScheduleSync,
    callback5,
    record,
    ref3,
    value12,
  };
}
