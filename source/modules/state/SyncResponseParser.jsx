import { captureException } from "@sentry/browser";
import { EventStreamParser } from "./EventStreamParser.jsx";
import { useEventListener } from "../LocalState.jsx";
import * as React from "react";
import { LocalStateApi as LocalStateApiImport } from "../LocalState.jsx";
import { getAppStorage } from "../Storage.jsx";
let SyncResponseParserSection2;
let parseSyncResponse = async (value, { onItem } = {}) => {
  let value2, value3;
  if ((value.headers.get("content-type") || "").includes("application/json"))
    return value.json();
  let options = {
      updatedChats: [],
      updatedFolders: [],
      updatedPrompts: [],
      updatedCharacters: [],
      updatedPlugins: [],
      updatedMemories: [],
    },
    eventStreamParser = new EventStreamParser({
      response: value,
    });
  eventStreamParser.on("data", (value4) => {
    if (value4.type === "stats")
      for (let key in value4.data) options[key] = value4.data[key];
    else
      value4.type === "chat"
        ? options.updatedChats.push(value4.data)
        : value4.type === "character"
          ? options.updatedCharacters.push(value4.data)
          : value4.type === "folder"
            ? options.updatedFolders.push(value4.data)
            : value4.type === "prompt"
              ? options.updatedPrompts.push(value4.data)
              : value4.type === "plugin"
                ? options.updatedPlugins.push(value4.data)
                : value4.type === "memory" &&
                  options.updatedMemories.push(value4.data);
    onItem?.(value4);
  });
  eventStreamParser.on("fast-response", (value4) => {
    value2 = value4;
  });
  eventStreamParser.on("error", (value4) => {
    value3 = value4;
    captureException(value3, {
      extra: {
        source: "parseSyncResponse",
      },
    });
  });
  await eventStreamParser.process();
  if (value3) throw value3;
  return value2 || options;
};
let SYNC_PHASE = {
    preparing: "preparing",
    downloading: "downloading",
    saving: "saving",
    finishing: "finishing",
  },
  callback = (number) => Math.min(Math.max(number, 0), 1);
const appendProgressSample = (items, value) =>
  [...items, value].filter((item) => value.at - item.at <= 1e4);
const createSyncProgressReporter = ({ onProgress }) => {
  let preparing = SYNC_PHASE.preparing,
    value = null,
    number = 0,
    number2 = 0,
    number3 = 0,
    number4 = 0,
    number5 = 0,
    callback2 = ({ force = false } = {}) => {
      let now = Date.now();
      if (force || !(now - number5 < 200)) {
        number5 = now;
        onProgress(
          preparing === SYNC_PHASE.downloading
            ? {
                phase: preparing,
                fraction: value
                  ? 0.85 *
                    (value.totalBytes > 0
                      ? callback(number2 / value.totalBytes)
                      : value.count > 0
                        ? callback(number / value.count)
                        : 1)
                  : null,
                completedChats: number,
                totalChats: value ? value.count : null,
              }
            : preparing === SYNC_PHASE.saving
              ? {
                  phase: preparing,
                  fraction:
                    0.85 +
                    0.1 * (number3 > 0 ? callback(number4 / number3) : 1),
                  completedChats: number4,
                  totalChats: number3,
                }
              : preparing === SYNC_PHASE.finishing
                ? {
                    phase: preparing,
                    fraction: 1,
                    completedChats: number4,
                    totalChats: number3,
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
        value = value2.data?.chatsToDownload || null;
        preparing = SYNC_PHASE.downloading;
        callback2({
          force: true,
        });
      } else if (value2.type === "chat") {
        number += 1;
        number2 += Number(value2.data?.size) || 0;
        callback2();
      }
    },
    onSavingStarted: ({ chatsCount }) => {
      preparing = SYNC_PHASE.saving;
      number3 = chatsCount;
      callback2({
        force: true,
      });
    },
    onChatSaved: () => {
      number4 += 1;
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
  let listEntry = list[0],
    listEntry2 = list[list.length - 1],
    amount = listEntry2.at - listEntry.at,
    amount2 = listEntry2.fraction - listEntry.fraction;
  return amount < 2e3 || amount2 <= 0
    ? null
    : ((1 - listEntry2.fraction) * amount) / amount2 / 1e3;
};
SyncResponseParserSection2 = {
  get f() {
    return useEventListener;
  },
};
LocalStateApiImport;
const SyncResponseParser = (value = []) => {
  let [state, setState] = React.useState(value);
  React.useEffect(() => {
    let callback2 = async () => {
      setState((await getAppStorage().get("TM_useUserPrompts")) || []);
    };
    callback2();
    window.addEventListener("update-user-prompts", callback2);
    return () => {
      window.removeEventListener("update-user-prompts", callback2);
    };
  }, []);
  return [
    state,
    React.useCallback(async (callback2) => {
      let value2 = (await getAppStorage().get("TM_useUserPrompts")) || [],
        state2 = typeof callback2 == "function" ? callback2(value2) : callback2;
      setState(state2);
      await getAppStorage().set("TM_useUserPrompts", state2);
      {
        let event = new Event("update-user-prompts");
        window.dispatchEvent(event);
      }
    }, []),
  ];
};
export { SyncResponseParserSection2 };
export { parseSyncResponse };
export {
  SYNC_PHASE,
  createSyncProgressReporter,
  appendProgressSample,
  estimateSyncEta,
};
export { SyncResponseParser };
