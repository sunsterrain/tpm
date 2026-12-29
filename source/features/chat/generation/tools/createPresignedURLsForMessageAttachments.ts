import type { ModelResponseGenerator } from "../ModelResponseGenerator.ts";
import { SYNCABLE_BLOCK_TYPES } from "../../../../shared/constants/ApplicationConstants.ts";
import { captureException } from "@sentry/browser";

export async function createPresignedURLsForMessageAttachments(
  generator: ModelResponseGenerator,
  presignedURLs: any[],
) {
  let presignedURLsByBlobID;
  if (!generator.createPresignedBlobURLs) return presignedURLs;
  const signedParts = presignedURLs
    .flatMap((presignedURL: any) => [
      ...(Array.isArray(presignedURL.content) ? presignedURL.content : []),
      ...(Array.isArray(presignedURL.metaBlobs) ? presignedURL.metaBlobs : []),
    ])
    .filter(
      (item) => SYNCABLE_BLOCK_TYPES.includes(item.type) && item.sync?.url && item.sync?.blobID,
    );
  const blobIDs = signedParts.map((item) => item.sync.blobID);
  if (!blobIDs.length) return presignedURLs;
  try {
    const presignedBlobURLs = await generator.createPresignedBlobURLs({
      blobIDs,
      syncedAttachments: signedParts,
    });
    presignedURLsByBlobID = new Map(
      presignedBlobURLs.map((presignedBlobURL: any) => [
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
  const applyPresignedURLs = (presignedURLContent: any[]) =>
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
  return presignedURLs.map((presignedURL: any) => {
    const signedContent = Array.isArray(presignedURL.content)
      ? applyPresignedURLs(presignedURL.content)
      : presignedURL.content;
    const metaBlobs = Array.isArray(presignedURL.metaBlobs)
      ? applyPresignedURLs(presignedURL.metaBlobs)
      : presignedURL.metaBlobs;
    return {
      ...presignedURL,
      content: signedContent,
      metaBlobs,
    };
  });
}
