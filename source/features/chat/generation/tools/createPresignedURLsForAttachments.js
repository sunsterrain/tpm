import { SYNCABLE_BLOCK_TYPES } from "../../../../shared/constants/ApplicationConstants.js";
import { captureException } from "@sentry/browser";

export async function createPresignedURLsForAttachments(
  presignedURLs,
  { blobSource } = {},
) {
  if (!this.createPresignedBlobURLs || !presignedURLs.length)
    return presignedURLs;
  const matchingPresignedURLs = presignedURLs.filter(
    (presignedURL) =>
      SYNCABLE_BLOCK_TYPES.includes(presignedURL.type) &&
      presignedURL.sync?.url &&
      presignedURL.sync?.blobID,
  );
  const blobIDs = matchingPresignedURLs.map((item) => item.sync.blobID);
  if (!blobIDs.length) return presignedURLs;
  try {
    const presignedBlobURLs = await this.createPresignedBlobURLs({
      blobIDs,
      syncedAttachments: matchingPresignedURLs,
      blobSource,
    });
    const urlsByBlobID = new Map(
      presignedBlobURLs.map((presignedBlobURL) => [
        presignedBlobURL.blobID,
        presignedBlobURL.url,
      ]),
    );
    return presignedURLs.map((presignedURL) => {
      const url = urlsByBlobID.get(presignedURL.sync?.blobID);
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
