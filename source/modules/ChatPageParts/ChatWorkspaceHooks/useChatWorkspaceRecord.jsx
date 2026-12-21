import * as React from "react";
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
import JsCookieJsCookie from "js-cookie";
export function useChatWorkspaceRecord({
  callback,
  chatStoreRef,
  isDarkMode,
  scheduleSync,
  setChatUniqeTags2,
  setChats,
  setChatsLoaded,
  setUserMemories,
  sidebarColorHue,
  viewArchivedChats,
}) {
  let value12 = React.useCallback(
    ({ action, memory } = {}) => {
      if (memory?.id) {
        "delete" === action && callback((items) => [...items, memory.id]);
        setUserMemories((previousUserMemories) =>
          "delete" === action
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
    [setUserMemories, callback, scheduleSync],
  );
  let record = React.useMemo(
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
  let ref3 = React.useRef(() => {});
  let callback3 = React.useCallback((value) => {
    if (value) {
      setChats((previousChats) =>
        previousChats.map((previousChat) => {
          let valueEntry = value[previousChat.id];
          if (!valueEntry) return previousChat;
          let value3 = normalizeChats([valueEntry])[0];
          return {
            ...previousChat,
            ...value3,
          };
        }),
      );
      window.localStorage.setItem(
        "TM_crossTabLastSynced",
        new Date().getTime(),
      );
    }
  }, []);
  let callback4 = React.useCallback(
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
  let callback5 = React.useCallback(
    async ({ withArchived = viewArchivedChats } = {}) => {
      try {
        let value = await chatStoreRef.current.getAllChats({
            withArchived,
          }),
          flag16 = false;
        setChats((previousChats) =>
          haveChatsChanged(previousChats, value)
            ? ((flag16 = true), value)
            : previousChats,
        );
        setChatsLoaded(true);
        flag16 && setChatUniqeTags2(uniqueTagsByName(value));
        return value;
      } catch (error) {
        captureException(error, {
          extra: {
            source: "load-chat-error",
          },
        });
        console.error("load chat error", error);
      }
    },
    [setChatUniqeTags2, viewArchivedChats],
  );
  return {
    callback3,
    callback4,
    callback5,
    record,
    ref3,
    value12,
  };
}
