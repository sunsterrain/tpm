import Cookies from "js-cookie";
import { captureException } from "@sentry/browser";
import { clearAllStorageEntries } from "../storage/legacyStorage.ts";

import { thereErrorSyncingDataMessage } from "./thereErrorSyncingDataMessage.ts";
import type { I18n } from "@lingui/core";
import type { SyncStats } from "../../shared/types";

const thisSyncTooMuchDataToMessage = {
  id: "This sync has too much data to upload at once. Your data is still on this device. Contact support so we can help you sync it.",
};

async function readErrorResponse({
  syncEndpoint,
  userID,
}: {
  syncEndpoint: Response;
  userID: string;
}) {
  try {
    return await syncEndpoint.clone().json();
  } catch (error) {
    try {
      const responseText = await syncEndpoint.clone().text();
      console.error("failed to parse json, text=", responseText);
      captureException(Error("Sync Response Error"), {
        extra: {
          source: "sync-error-response",
          responseText,
          userID,
        },
      });
    } catch (error) {
      console.error("failed to parse response as text", error);
    }
  }
}

/** The server refused the sync (status 400 or higher): tell the user why, or sign out when the session was revoked. */
export async function handleSyncErrorResponse({
  syncEndpoint,
  userID,
  i18n,
  syncStats,
  setSyncStats,
  stopWithError,
}: {
  syncEndpoint: Response;
  userID: string;
  i18n: I18n;
  syncStats: SyncStats;
  setSyncStats: (value: string) => void;
  stopWithError: (message: string) => void;
}) {
  if (syncEndpoint.status === 503) {
    stopWithError(
      "Sorry, cloud sync is temporarily disabled. We will resume cloud sync service as soon as possible. Sorry for the inconvenience.",
    );
    return;
  }
  const responseData = await readErrorResponse({ syncEndpoint, userID });
  if (responseData?.code === "session_revoked_delete_all_data") {
    Cookies.remove("org_token");
    Cookies.remove("typingmindcloud_token");
    window.localStorage.clear();
    await clearAllStorageEntries();
    window.alert("Your session has expired. Please log in again.");
    window.location.reload();
    return;
  }
  const isPayloadTooLarge =
    syncEndpoint.status === 413 || responseData?.error === "sync_payload_too_large";
  stopWithError(
    isPayloadTooLarge
      ? i18n._(thisSyncTooMuchDataToMessage)
      : responseData?.userMessage || i18n._(thereErrorSyncingDataMessage),
  );
  if (responseData?.syncStats) {
    setSyncStats({
      ...responseData.syncStats,
      lastSyncAt: syncStats?.lastSyncAt,
      lastSyncBySections: syncStats?.lastSyncBySections,
    });
  }
}
