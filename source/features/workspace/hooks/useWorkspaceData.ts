import type { Memory } from "../../../shared/types";
import type { Dispatch, SetStateAction } from "react";
import type { Chat } from "../../../shared/types";
import { useCallback, useMemo, useRef } from "react";
import { removeMemory, upsertMemory } from "../../agents/MemoryCommandRuntime.ts";
import { hueToColor, getHueBackgroundColor } from "../../../shared/utils/colors.ts";
import { normalizeChats } from "../../chat/history/chatListHelpers.ts";
import { haveChatsChanged } from "../../chat/history/chatList.ts";
import { uniqueTagsByName } from "../../../shared/utils/data.ts";
import { captureException } from "@sentry/browser";

export function useWorkspaceData({
  setDeletedMemoryIDs,
  chatStoreRef,
  isDarkMode,
  scheduleSync,
  setChatUniqeTags,
  setChats,
  setChatsLoaded,
  setUserMemories,
  sidebarColorHue,
  viewArchivedChats,
}: {
  setDeletedMemoryIDs: (
    nextStateOrUpdater: string[] | ((previousState: string[]) => string[]),
  ) => void;
  chatStoreRef: { current: any };
  isDarkMode: boolean;
  scheduleSync: () => void;
  setChatUniqeTags: (value: { name: string }[]) => void;
  setChats: Dispatch<SetStateAction<Chat[]>>;
  setChatsLoaded: (value: boolean) => void;
  setUserMemories: (value: any) => void;
  sidebarColorHue: number;
  viewArchivedChats: boolean;
}) {
  const handleMemoryAction = useCallback(
    ({ action, memory }: { action?: any; memory?: Memory } = {}) => {
      if (memory?.id) {
        if (action === "delete") {
          setDeletedMemoryIDs((previousDeletedMemoryIDs: string[]) => [
            ...previousDeletedMemoryIDs,
            memory.id,
          ]);
        }
        setUserMemories((previousUserMemories: boolean) =>
          action === "delete"
            ? removeMemory({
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
  const sidebarColorVariables = useMemo(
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
  const verifyLicenseKeyRef = useRef(() => {});
  const mergeUpdatedChats = useCallback((updatedChats: Chat[]) => {
    if (updatedChats) {
      setChats((previousChats: any[]) =>
        previousChats.map((previousChat) => {
          const updatedChat = updatedChats[previousChat.id];
          if (!updatedChat) return previousChat;
          const chat = normalizeChats([updatedChat])[0];
          return {
            ...previousChat,
            ...chat,
          };
        }),
      );
      window.localStorage.setItem("TM_crossTabLastSynced", String(new Date().getTime()));
    }
  }, []);
  const setChatsArchived = useCallback(
    async (items: string[], isArchived = true) => {
      mergeUpdatedChats(
        await chatStoreRef.current.bulkUpdateChatFields(
          items.reduce((accumulator: any, item: any) => {
            accumulator[item] = {
              archivedAt: isArchived ? new Date() : null,
              syncedAt: null,
            };
            return accumulator;
          }, {}),
        ),
      );
      scheduleSync();
    },
    [mergeUpdatedChats, scheduleSync, chatStoreRef],
  );
  const refreshChats = useCallback(
    async ({ withArchived = viewArchivedChats }: { withArchived?: boolean } = {}) => {
      try {
        const allChats = await chatStoreRef.current.getAllChats({
          withArchived,
        });
        let didChatsChange = false;
        setChats((previousChats: any[]) => {
          if (haveChatsChanged(previousChats, allChats)) {
            didChatsChange = true;
            return allChats;
          }
          return previousChats;
        });
        setChatsLoaded(true);
        if (didChatsChange) {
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
    mergeUpdatedChats,
    setChatsArchived,
    refreshChats,
    sidebarColorVariables,
    verifyLicenseKeyRef,
    handleMemoryAction,
  };
}
