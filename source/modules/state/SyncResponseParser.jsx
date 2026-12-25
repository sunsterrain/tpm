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
  eventStreamParser.on("error", (parserError) => {
    error = parserError;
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
  const reportProgress = ({ force = false } = {}) => {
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
    onItemReceived: (receivedItem) => {
      if (receivedItem.type === "stats") {
        chatsToDownload = receivedItem.data?.chatsToDownload || null;
        preparing = SYNC_PHASE.downloading;
        reportProgress({
          force: true,
        });
      } else if (receivedItem.type === "chat") {
        number += 1;
        totalBytes += Number(receivedItem.data?.size) || 0;
        reportProgress();
      }
    },
    onSavingStarted: ({ chatsCount }) => {
      preparing = SYNC_PHASE.saving;
      totalChats = chatsCount;
      reportProgress({
        force: true,
      });
    },
    onChatSaved: () => {
      completedChats += 1;
      reportProgress();
    },
    onFinished: () => {
      preparing = SYNC_PHASE.finishing;
      reportProgress({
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
  const fractionGained = listEntry2.fraction - listEntry.fraction;
  return amount < 2e3 || fractionGained <= 0
    ? null
    : ((1 - listEntry2.fraction) * amount) / fractionGained / 1e3;
};
const useStoredUserPrompts = (initialPrompts = []) => {
  const [userPrompts, setUserPrompts] = useState(initialPrompts);
  useEffect(() => {
    const updateState = async () => {
      setUserPrompts((await getAppStorage().get("TM_useUserPrompts")) || []);
    };
    updateState();
    window.addEventListener("update-user-prompts", updateState);
    return () => {
      window.removeEventListener("update-user-prompts", updateState);
    };
  }, []);
  return [
    userPrompts,
    useCallback(async (promptsOrUpdater) => {
      const storedUserPrompts =
        (await getAppStorage().get("TM_useUserPrompts")) || [];
      const nextPrompts =
        typeof promptsOrUpdater == "function"
          ? promptsOrUpdater(storedUserPrompts)
          : promptsOrUpdater;
      setUserPrompts(nextPrompts);
      await getAppStorage().set("TM_useUserPrompts", nextPrompts);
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
