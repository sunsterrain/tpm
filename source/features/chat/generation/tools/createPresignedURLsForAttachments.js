import { SYNCABLE_BLOCK_TYPES } from "../../../../shared/constants/ApplicationConstants.js";
import { captureException } from "@sentry/browser";

export async function createPresignedURLsForAttachments(
  presignedURLs,
  { blobSource } = {},
) {
  if (!this.createPresignedBlobURLs || !presignedURLs.length)
    return presignedURLs;
  const filtered = presignedURLs.filter(
    (presignedURL) =>
      SYNCABLE_BLOCK_TYPES.includes(presignedURL.type) &&
      presignedURL.sync?.url &&
      presignedURL.sync?.blobID,
  );
  const mapped = filtered.map((item) => item.sync.blobID);
  if (!mapped.length) return presignedURLs;
  try {
    const presignedBlobURLs = await this.createPresignedBlobURLs({
      blobIDs: mapped,
      syncedAttachments: filtered,
      blobSource,
    });
    const map = new Map(
      presignedBlobURLs.map((presignedBlobURL) => [
        presignedBlobURL.blobID,
        presignedBlobURL.url,
      ]),
    );
    return presignedURLs.map((presignedURL) => {
      const url = map.get(presignedURL.sync?.blobID);
      return url
        ? {
            ...presignedURL,
            sync: {
              ...presignedURL.sync,
              url,
            },
          }
        : presignedURL;
    });
  } catch (error) {
    console.error(
      "Attempt to create signed URLs for attachments but failed. Error:",
      error,
    );
    captureException(error);
    return presignedURLs;
  }
}
