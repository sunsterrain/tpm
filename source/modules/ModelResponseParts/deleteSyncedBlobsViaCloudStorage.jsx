import "../ModelResponse.jsx";
import Cookies from "js-cookie";
import { captureException } from "@sentry/browser";
import { resolveApiOrigin } from "../ChatUtilities.jsx";
import { resourceTypes } from "../ChatUtilitiesParts/data/resourceTypes.jsx";
export const deleteSyncedBlobsViaCloudStorage = async ({ blobIDs }) => {
  const list = [...new Set((blobIDs || []).filter(Boolean))];
  if (!list.length || typeof fetch != "function") return;
  const cloudToken =
    Cookies.get("typingmindcloud_token") || Cookies.get("org_token");
  if (!cloudToken) {
    console.warn("Skipping synced blob delete: not signed in");
    return;
  }
  const apiOrigin = resolveApiOrigin();
  try {
    const response = await fetch(`${apiOrigin}/api/cloud/storage/delete`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${cloudToken}`,
      },
      body: JSON.stringify({
        ids: list,
        type: resourceTypes.BLOB,
      }),
    });
    if (!response.ok) throw Error(`HTTP ${response.status}`);
  } catch (error) {
    console.error("Failed to delete synced blobs from cloud storage", error);
    captureException(error, {
      extra: {
        source: "delete-synced-blobs",
        blobIDs: list,
      },
    });
  }
};
