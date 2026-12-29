import type { Chat } from "../../shared/types";
import { downloadBlob } from "../../shared/utils/downloadFile.ts";
import { i18n } from "@lingui/core";
import { format } from "date-fns";
import { isIndexedDbAvailable } from "../../services/storage/Storage.ts";
import { tryParseJson } from "../../shared/utils/data.ts";

/** How many of the largest saved items the report lists. */
const MAX_REPORTED_ITEMS = 15;

function isLocalStorageAvailable() {
  try {
    localStorage.setItem("__test__", "__test__");
    localStorage.removeItem("__test__");
    return true;
  } catch (error) {
    return false;
  }
}

/** Reads the browser name and version from the user agent. */
function detectBrowser() {
  const userAgent = navigator.userAgent;
  let browser = i18n._({
    id: "Ef7StM" /* Unknown */,
  });
  let version = "";
  if (userAgent.includes("Firefox/")) {
    browser = "Firefox";
    version = userAgent.match(/Firefox\/([\d.]+)/)?.[1] || "";
  } else if (userAgent.includes("Edg/")) {
    browser = "Edge";
    version = userAgent.match(/Edg\/([\d.]+)/)?.[1] || "";
  } else if (userAgent.includes("Chrome/")) {
    browser = "Chrome";
    version = userAgent.match(/Chrome\/([\d.]+)/)?.[1] || "";
  } else if (userAgent.includes("Safari/") && !userAgent.includes("Chrome")) {
    browser = "Safari";
    version = userAgent.match(/Version\/([\d.]+)/)?.[1] || "";
  }
  return { browser, version };
}

/** Describes the browser, the address the app runs on and which storage is available. */
export async function describeEnvironment() {
  const { browser, version } = detectBrowser();
  const localStorageAvailable = isLocalStorageAvailable();
  const indexedDBAvailable = await isIndexedDbAvailable();
  return {
    browser: `${browser} ${version}`,
    platform: navigator.platform,
    hostname: window.location.hostname,
    port: window.location.port,
    protocol: window.location.protocol,
    localStorageAvailable,
    indexedDBAvailable,
  };
}

/** Lists the largest items in local storage, with a readable label for each. */
export function measureLocalStorage({ localStorageAvailable }: { localStorageAvailable: boolean }) {
  let localItems: any[] = [];
  if (localStorageAvailable) {
    Object.keys(localStorage || {}).forEach((key) => {
      const storedValue = localStorage.getItem(key) || "";
      const size = new Blob([storedValue]).size;
      const isChatKey = key.startsWith("CHAT_");
      const isBlobKey = key.startsWith("BLOB_");
      const parsedJson = isChatKey ? tryParseJson(storedValue) : null;
      localItems.push({
        key,
        sizeInBytes: size,
        isChatKey,
        isBlobKey,
        data: parsedJson,
        label: isChatKey
          ? parsedJson?.chatTitle ||
            parsedJson?.title ||
            i18n._({
              id: "Ds-arr" /* Untitled chat */,
            })
          : isBlobKey
            ? i18n._({
                id: "gsYOOC" /* File Blob Data */,
              })
            : i18n._({
                id: "6v3MGH" /* Required data */,
              }),
      });
    });
  }
  localItems.sort((left, right) => right.sizeInBytes - left.sizeInBytes);
  localItems = localItems.slice(0, MAX_REPORTED_ITEMS);
  const total = localItems.reduce((accumulator, item) => accumulator + item.sizeInBytes, 0);
  return {
    localItems,
    totalLocalBytes: total,
  };
}

/** Saves one stored chat as a file that can be imported again. */
export function exportStoredChat(chat: Chat) {
  if (!chat) return;
  const hostSuffix = window.location.hostname ? `_${window.location.hostname}` : "";
  const blob = new Blob([JSON.stringify({ data: { chats: [chat] } })], {
    type: "application/json",
  });
  downloadBlob({
    blob,
    fileName: `${format(new Date(), "yyyyMMdd_HHmmss")}${hostSuffix}_chat.json`,
  });
}
