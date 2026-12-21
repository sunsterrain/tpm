import { SYNCABLE_BLOCK_TYPES } from "../../state/ApplicationConstants.jsx";
import { captureException } from "@sentry/browser";
export async function createPresignedURLsForMessageAttachments(items) {
  let value;
  if (!this.createPresignedBlobURLs) return items;
  let filtered = items
      .flatMap((item) => [
        ...(Array.isArray(item.content) ? item.content : []),
        ...(Array.isArray(item.metaBlobs) ? item.metaBlobs : []),
      ])
      .filter(
        (item) =>
          SYNCABLE_BLOCK_TYPES.includes(item.type) &&
          item.sync?.url &&
          item.sync?.blobID,
      ),
    mapped = filtered.map((item) => item.sync.blobID);
  if (!mapped.length) return items;
  try {
    let items2 = await this.createPresignedBlobURLs({
      blobIDs: mapped,
      syncedAttachments: filtered,
    });
    value = new Map(items2.map((item) => [item.blobID, item.url]));
  } catch (error2) {
    console.error(
      "Attempt to create signed URLs for message attachments but failed. Error:",
      error2,
    );
    captureException(error2);
    return items;
  }
  let callback = (items2) =>
    items2.map((item) => {
      let value2 = value.get(item.sync?.blobID);
      return value2
        ? {
            ...item,
            sync: {
              ...item.sync,
              url: value2,
            },
          }
        : item;
    });
  return items.map((item) => {
    let callbackResult = Array.isArray(item.content)
        ? callback(item.content)
        : item.content,
      callbackResult2 = Array.isArray(item.metaBlobs)
        ? callback(item.metaBlobs)
        : item.metaBlobs;
    return {
      ...item,
      content: callbackResult,
      metaBlobs: callbackResult2,
    };
  });
}
