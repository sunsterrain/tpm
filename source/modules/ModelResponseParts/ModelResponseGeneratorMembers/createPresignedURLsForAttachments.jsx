import { SYNCABLE_BLOCK_TYPES } from "../../state/ApplicationConstants.jsx";
import { captureException } from "@sentry/browser";
export async function createPresignedURLsForAttachments(
  items,
  { blobSource } = {},
) {
  if (!this.createPresignedBlobURLs || !items.length) return items;
  let filtered = items.filter(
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
        blobSource,
      }),
      map = new Map(items2.map((item) => [item.blobID, item.url]));
    return items.map((item) => {
      let value = map.get(item.sync?.blobID);
      return value
        ? {
            ...item,
            sync: {
              ...item.sync,
              url: value,
            },
          }
        : item;
    });
  } catch (error2) {
    console.error(
      "Attempt to create signed URLs for attachments but failed. Error:",
      error2,
    );
    captureException(error2);
    return items;
  }
}
