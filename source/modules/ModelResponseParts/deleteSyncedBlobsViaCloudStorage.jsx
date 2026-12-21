import { JsCookieBinding, undefinedBinding21, undefinedBinding17 } from "../ModelResponse.jsx";
export const deleteSyncedBlobsViaCloudStorage = async ({
  blobIDs
}) => {
  let s = [...new Set((blobIDs || []).filter(Boolean))];
  if (!s.length || "function" != typeof fetch) return;
  let l = JsCookieBinding.f.get("typingmindcloud_token") || JsCookieBinding.f.get("org_token");
  if (!l) return void console.warn("Skipping synced blob delete: not signed in");
  let u = (0, undefinedBinding21.kk)();
  try {
    let o = await fetch(`${u}/api/cloud/storage/delete`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${l}`
      },
      body: JSON.stringify({
        ids: s,
        type: undefinedBinding21.q9.BLOB
      })
    });
    if (!o.ok) throw Error(`HTTP ${o.status}`);
  } catch (error2) {
    console.error("Failed to delete synced blobs from cloud storage", error2), undefinedBinding17.y(error2, {
      extra: {
        source: "delete-synced-blobs",
        blobIDs: s
      }
    });
  }
};
