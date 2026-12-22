import { captureException } from "@sentry/browser";
import { EventStreamParser } from "./EventStreamParser.jsx";
import "../LocalState.jsx";
import { useCallback, useEffect, useState } from "react";
import { getAppStorage } from "../Storage.jsx";
const parseSyncResponse = async (response, { onItem } = {}) => {
  let fastResponseEvent;
  let error;
  if ((response.headers.get("content-type") || "").includes("application/json"))
    return response.json();
  const options = {
    updatedChats: [],
    updatedFolders: [],
    updatedPrompts: [],
    updatedCharacters: [],
    updatedPlugins: [],
    updatedMemories: [],
  };
  const eventStreamParser = new EventStreamParser({
    response,
  });
  eventStreamParser.on("data", (dataEvent) => {
    if (dataEvent.type === "stats") {
      for (const key in dataEvent.data) options[key] = dataEvent.data[key];
    } else if (dataEvent.type === "chat") {
      options.updatedChats.push(dataEvent.data);
    } else if (dataEvent.type === "character") {
      options.updatedCharacters.push(dataEvent.data);
    } else if (dataEvent.type === "folder") {
      options.updatedFolders.push(dataEvent.data);
    } else if (dataEvent.type === "prompt") {
      options.updatedPrompts.push(dataEvent.data);
    } else if (dataEvent.type === "plugin") {
      options.updatedPlugins.push(dataEvent.data);
    } else if (dataEvent.type === "memory") {
      options.updatedMemories.push(dataEvent.data);
    }
    onItem?.(dataEvent);
  });
  eventStreamParser.on("fast-response", (fastResponseEvent2) => {
    fastResponseEvent = fastResponseEvent2;
  });
  eventStreamParser.on("error", (error2) => {
    error = error2;
    captureException(error, {
      extra: {
        source: "parseSyncResponse",
      },
    });
  });
  await eventStreamParser.process();
  if (error) throw error;
  return fastResponseEvent || options;
};
const SYNC_PHASE = {
  preparing: "preparing",
  downloading: "downloading",
  saving: "saving",
  finishing: "finishing",
};
const clampProgress = (number) => Math.min(Math.max(number, 0), 1);
const appendProgressSample = (items, listEntry) =>
  [...items, listEntry].filter((item) => listEntry.at - item.at <= 1e4);
const createSyncProgressReporter = ({ onProgress }) => {
  let preparing = SYNC_PHASE.preparing;
  let chatsToDownload = null;
  let number = 0;
  let totalBytes = 0;
  let totalChats = 0;
  let completedChats = 0;
  let now2 = 0;
  const callback2 = ({ force = false } = {}) => {
    const now = Date.now();
    if (force || !(now - now2 < 200)) {
      now2 = now;
      onProgress(
        preparing === SYNC_PHASE.downloading
          ? {
              phase: preparing,
              fraction: chatsToDownload
                ? 0.85 *
                  (chatsToDownload.totalBytes > 0
                    ? clampProgress(totalBytes / chatsToDownload.totalBytes)
                    : chatsToDownload.count > 0
                      ? clampProgress(number / chatsToDownload.count)
                      : 1)
                : null,
              completedChats: number,
              totalChats: chatsToDownload ? chatsToDownload.count : null,
            }
          : preparing === SYNC_PHASE.saving
            ? {
                phase: preparing,
                fraction:
                  0.85 +
                  0.1 *
                    (totalChats > 0
                      ? clampProgress(completedChats / totalChats)
                      : 1),
                completedChats,
                totalChats,
              }
            : preparing === SYNC_PHASE.finishing
              ? {
                  phase: preparing,
                  fraction: 1,
                  completedChats,
                  totalChats,
                }
              : {
                  phase: preparing,
                  fraction: null,
                  completedChats: 0,
                  totalChats: null,
                },
      );
    }
  };
  return {
    onItemReceived: (value2) => {
      if (value2.type === "stats") {
        chatsToDownload = value2.data?.chatsToDownload || null;
        preparing = SYNC_PHASE.downloading;
        callback2({
          force: true,
        });
      } else if (value2.type === "chat") {
        number += 1;
        totalBytes += Number(value2.data?.size) || 0;
        callback2();
      }
    },
    onSavingStarted: ({ chatsCount }) => {
      preparing = SYNC_PHASE.saving;
      totalChats = chatsCount;
      callback2({
        force: true,
      });
    },
    onChatSaved: () => {
      completedChats += 1;
      callback2();
    },
    onFinished: () => {
      preparing = SYNC_PHASE.finishing;
      callback2({
        force: true,
      });
    },
  };
};
const estimateSyncEta = (list) => {
  if (list.length < 2) return null;
  const listEntry = list[0];
  const listEntry2 = list[list.length - 1];
  const amount = listEntry2.at - listEntry.at;
  const amount2 = listEntry2.fraction - listEntry.fraction;
  return amount < 2e3 || amount2 <= 0
    ? null
    : ((1 - listEntry2.fraction) * amount) / amount2 / 1e3;
};
const useStoredUserPrompts = (value = []) => {
  const [state, setState] = useState(value);
  useEffect(() => {
    const updateState = async () => {
      setState((await getAppStorage().get("TM_useUserPrompts")) || []);
    };
    updateState();
    window.addEventListener("update-user-prompts", updateState);
    return () => {
      window.removeEventListener("update-user-prompts", updateState);
    };
  }, []);
  return [
    state,
    useCallback(async (callback2) => {
      const useUserPrompts =
        (await getAppStorage().get("TM_useUserPrompts")) || [];
      const state2 =
        typeof callback2 == "function" ? callback2(useUserPrompts) : callback2;
      setState(state2);
      await getAppStorage().set("TM_useUserPrompts", state2);
      {
        const event = new Event("update-user-prompts");
        window.dispatchEvent(event);
      }
    }, []),
  ];
};
export { parseSyncResponse };
export {
  SYNC_PHASE,
  createSyncProgressReporter,
  appendProgressSample,
  estimateSyncEta,
};
export { useStoredUserPrompts };
