import "../ModelResponse.jsx";
import JsCookie from "js-cookie";
import { captureException } from "@sentry/browser";
import { resolveApiOrigin } from "../ChatUtilities.jsx";
import { resourceTypes } from "../ChatUtilitiesParts/data/resourceTypes.jsx";
export const deleteSyncedBlobsViaCloudStorage = async ({ blobIDs }) => {
  let list = [...new Set((blobIDs || []).filter(Boolean))];
  if (!list.length || typeof fetch != "function") return;
  let value =
    JsCookie.get("typingmindcloud_token") || JsCookie.get("org_token");
  if (!value)
    return void console.warn("Skipping synced blob delete: not signed in");
  let value2 = resolveApiOrigin();
  try {
    let response = await fetch(`${value2}/api/cloud/storage/delete`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${value}`,
      },
      body: JSON.stringify({
        ids: list,
        type: resourceTypes.BLOB,
      }),
    });
    if (!response.ok) throw Error(`HTTP ${response.status}`);
  } catch (error2) {
    console.error("Failed to delete synced blobs from cloud storage", error2);
    captureException(error2, {
      extra: {
        source: "delete-synced-blobs",
        blobIDs: list,
      },
    });
  }
};
