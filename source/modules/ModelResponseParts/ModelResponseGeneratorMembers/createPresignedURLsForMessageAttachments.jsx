import { SYNCABLE_BLOCK_TYPES } from "../../state/ApplicationConstants.jsx";
import { captureException } from "@sentry/browser";
export async function createPresignedURLsForMessageAttachments(presignedURLs) {
  let presignedURLsByBlobID;
  if (!this.createPresignedBlobURLs) return presignedURLs;
  const filtered = presignedURLs
    .flatMap((presignedURL) => [
      ...(Array.isArray(presignedURL.content) ? presignedURL.content : []),
      ...(Array.isArray(presignedURL.metaBlobs) ? presignedURL.metaBlobs : []),
    ])
    .filter(
      (item) =>
        SYNCABLE_BLOCK_TYPES.includes(item.type) &&
        item.sync?.url &&
        item.sync?.blobID,
    );
  const mapped = filtered.map((item) => item.sync.blobID);
  if (!mapped.length) return presignedURLs;
  try {
    const presignedBlobURLs = await this.createPresignedBlobURLs({
      blobIDs: mapped,
      syncedAttachments: filtered,
    });
    presignedURLsByBlobID = new Map(
      presignedBlobURLs.map((presignedBlobURL) => [
        presignedBlobURL.blobID,
        presignedBlobURL.url,
      ]),
    );
  } catch (error) {
    console.error(
      "Attempt to create signed URLs for message attachments but failed. Error:",
      error,
    );
    captureException(error);
    return presignedURLs;
  }
  const applyPresignedURLs = (presignedURLContent) =>
    presignedURLContent.map((item) => {
      const url = presignedURLsByBlobID.get(item.sync?.blobID);
      return url
        ? {
            ...item,
            sync: {
              ...item.sync,
              url,
            },
          }
        : item;
    });
  return presignedURLs.map((presignedURL) => {
    const callbackResult = Array.isArray(presignedURL.content)
      ? applyPresignedURLs(presignedURL.content)
      : presignedURL.content;
    const callbackResult2 = Array.isArray(presignedURL.metaBlobs)
      ? applyPresignedURLs(presignedURL.metaBlobs)
      : presignedURL.metaBlobs;
    return {
      ...presignedURL,
      content: callbackResult,
      metaBlobs: callbackResult2,
    };
  });
}
