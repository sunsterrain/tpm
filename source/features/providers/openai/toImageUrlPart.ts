import type { Attachment } from "../../../shared/types";
import type {
  BlobStorageController,
  CacheController,
} from "../../chat/generation/generatorTypes.ts";
import { parseAttachmentWithCache } from "../../attachments/AttachmentTextExtraction.ts";

/** An attached image as OpenAI expects it: by address where the model can fetch it, otherwise inline. */
export async function toImageUrlPart(
  attachment: Attachment,
  {
    cacheController,
    blobStorageController,
    externalImageURLSupported,
  }: {
    cacheController?: CacheController;
    blobStorageController?: BlobStorageController;
    externalImageURLSupported: boolean;
  },
) {
  let url;
  if (attachment.metadata?.localBlobID) {
    if (!blobStorageController)
      throw Error("Blob file found but blobStorageController is not provided");
    url = await blobStorageController.getBlobBase64(attachment.metadata.localBlobID, {
      metadata: attachment.metadata,
    });
    if (!url)
      throw Error(
        `Unable to access the attachment "${attachment.metadata.name || ""}". Please try again or check your attachments.`,
      );
  } else if (!externalImageURLSupported && attachment.sync?.url) {
    const { base64 } = await parseAttachmentWithCache(attachment, {
      cacheController,
      blobStorageController,
    });
    url = base64;
  } else url = attachment.sync?.url || attachment.metadata!.base64;
  return {
    type: "image_url",
    image_url: {
      url,
      detail: "high",
    },
  };
}
