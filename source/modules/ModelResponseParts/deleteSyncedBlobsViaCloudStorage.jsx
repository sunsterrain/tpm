import { undefinedBinding21 } from "../ModelResponse.jsx";
import JsCookie from "js-cookie";
import { captureException } from "@sentry/browser";
export const deleteSyncedBlobsViaCloudStorage = async ({ blobIDs }) => {
  let s = [...new Set((blobIDs || []).filter(Boolean))];
  if (!s.length || "function" != typeof fetch) return;
  let l = JsCookie.get("typingmindcloud_token") || JsCookie.get("org_token");
  if (!l)
    return void console.warn("Skipping synced blob delete: not signed in");
  let u = (0, undefinedBinding21.kk)();
  try {
    let o = await fetch(`${u}/api/cloud/storage/delete`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${l}`,
      },
      body: JSON.stringify({
        ids: s,
        type: undefinedBinding21.q9.BLOB,
      }),
    });
    if (!o.ok) throw Error(`HTTP ${o.status}`);
  } catch (error2) {
    console.error("Failed to delete synced blobs from cloud storage", error2);
    captureException(error2, {
      extra: {
        source: "delete-synced-blobs",
        blobIDs: s,
      },
    });
  }
};
