import type { ModelResponseGenerator } from "../ModelResponseGenerator.ts";
import { SYNCABLE_BLOCK_TYPES } from "../../../../shared/constants/ApplicationConstants.ts";
import { captureException } from "@sentry/browser";

export async function createPresignedURLsForAttachments(
  generator: ModelResponseGenerator,
  presignedURLs: any[],
  { blobSource }: { blobSource?: any } = {},
) {
  if (!generator.createPresignedBlobURLs || !presignedURLs.length) return presignedURLs;
  const matchingPresignedURLs = presignedURLs.filter(
    (presignedURL: any) =>
      SYNCABLE_BLOCK_TYPES.includes(presignedURL.type) &&
      presignedURL.sync?.url &&
      presignedURL.sync?.blobID,
  );
  const blobIDs = matchingPresignedURLs.map((item: any) => item.sync.blobID);
  if (!blobIDs.length) return presignedURLs;
  try {
    const presignedBlobURLs = await generator.createPresignedBlobURLs({
      blobIDs,
      syncedAttachments: matchingPresignedURLs,
      blobSource,
    });
    const urlsByBlobID = new Map(
      presignedBlobURLs.map((presignedBlobURL: any) => [
        presignedBlobURL.blobID,
        presignedBlobURL.url,
      ]),
    );
    return presignedURLs.map((presignedURL: any) => {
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
    console.error("Attempt to create signed URLs for attachments but failed. Error:", error);
    captureException(error);
    return presignedURLs;
  }
}
