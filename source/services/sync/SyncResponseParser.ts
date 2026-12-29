import { captureException } from "@sentry/browser";
import { EventStreamParser } from "../api/EventStreamParser.ts";
import { useCallback, useEffect, useState } from "react";
import { getAppStorage } from "../storage/Storage.ts";

export const parseSyncResponse = async (
  response: Response,
  { onItem }: { onItem?: (value: string) => void } = {},
) => {
  let fastResponseEvent;
  let error;
  if ((response.headers.get("content-type") || "").includes("application/json"))
    return response.json();
  const syncResult: Record<string, any> = {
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
      for (const key in dataEvent.data) syncResult[key] = dataEvent.data[key];
    } else if (dataEvent.type === "chat") {
      syncResult.updatedChats.push(dataEvent.data);
    } else if (dataEvent.type === "character") {
      syncResult.updatedCharacters.push(dataEvent.data);
    } else if (dataEvent.type === "folder") {
      syncResult.updatedFolders.push(dataEvent.data);
    } else if (dataEvent.type === "prompt") {
      syncResult.updatedPrompts.push(dataEvent.data);
    } else if (dataEvent.type === "plugin") {
      syncResult.updatedPlugins.push(dataEvent.data);
    } else if (dataEvent.type === "memory") {
      syncResult.updatedMemories.push(dataEvent.data);
    }
    onItem?.(dataEvent);
  });
  eventStreamParser.on("fast-response", (event) => {
    fastResponseEvent = event;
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
  return fastResponseEvent || syncResult;
};

export const SYNC_PHASE = {
  preparing: "preparing",
  downloading: "downloading",
  saving: "saving",
  finishing: "finishing",
};

const clampProgress = (number: number) => Math.min(Math.max(number, 0), 1);
export const appendProgressSample = (items: any[], listEntry: { at: number; fraction: any }) =>
  [...items, listEntry].filter((item) => listEntry.at - item.at <= 10_000);

function formatSyncProgress({
  preparing,
  chatsToDownload,
  totalBytes,
  number,
  totalChats,
  completedChats,
}: {
  preparing: string;
  chatsToDownload: any;
  totalBytes: number;
  number: number;
  totalChats: number;
  completedChats: number;
}) {
  if (preparing === SYNC_PHASE.downloading)
    return {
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
    };
  if (preparing === SYNC_PHASE.saving)
    return {
      phase: preparing,
      fraction: 0.85 + 0.1 * (totalChats > 0 ? clampProgress(completedChats / totalChats) : 1),
      completedChats,
      totalChats,
    };
  if (preparing === SYNC_PHASE.finishing)
    return {
      phase: preparing,
      fraction: 1,
      completedChats,
      totalChats,
    };
  return {
    phase: preparing,
    fraction: null,
    completedChats: 0,
    totalChats: null,
  };
}

export const createSyncProgressReporter = ({
  onProgress,
}: {
  onProgress: (...args: any[]) => void;
}) => {
  let preparing = SYNC_PHASE.preparing;
  let chatsToDownload: any = null;
  let receivedChats = 0;
  let totalBytes = 0;
  let totalChats = 0;
  let completedChats = 0;
  let lastReportedAt = 0;
  const reportProgress = ({ force = false }: { force?: boolean } = {}) => {
    const now = Date.now();
    if (force || !(now - lastReportedAt < 200)) {
      lastReportedAt = now;
      onProgress(
        formatSyncProgress({
          preparing,
          chatsToDownload,
          totalBytes,
          number: receivedChats,
          totalChats,
          completedChats,
        }),
      );
    }
  };
  return {
    onItemReceived: (receivedItem: any) => {
      if (receivedItem.type === "stats") {
        chatsToDownload = receivedItem.data?.chatsToDownload || null;
        preparing = SYNC_PHASE.downloading;
        reportProgress({
          force: true,
        });
      } else if (receivedItem.type === "chat") {
        receivedChats += 1;
        totalBytes += Number(receivedItem.data?.size) || 0;
        reportProgress();
      }
    },
    onSavingStarted: ({ chatsCount }: { chatsCount: number }) => {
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

export const estimateSyncEta = (list: any[]) => {
  if (list.length < 2) return null;
  const firstSample = list[0];
  const lastSample = list[list.length - 1];
  const elapsedTime = lastSample.at - firstSample.at;
  const fractionGained = lastSample.fraction - firstSample.fraction;
  return elapsedTime < 2000 || fractionGained <= 0
    ? null
    : ((1 - lastSample.fraction) * elapsedTime) / fractionGained / 1000;
};

export const useStoredUserPrompts = (initialPrompts: any[] | null = []) => {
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
    useCallback(async (promptsOrUpdater: (storedUserPrompts: any) => any) => {
      const storedUserPrompts = (await getAppStorage().get("TM_useUserPrompts")) || [];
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
  ] as const;
};
