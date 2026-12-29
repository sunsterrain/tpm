import type { CacheController } from "../../chat/generation/generatorTypes.ts";
import type { BlobStorageController } from "../../chat/generation/generatorTypes.ts";
import type { ContentPart, Message } from "../../../shared/types";
import { tryParseJson } from "../../../shared/utils/data.ts";
import { parseAttachmentWithCache } from "../../attachments/AttachmentTextExtraction.ts";
import * as Lodash from "lodash";

export const restoreReasoningDetails = async ({
  messages,
  cacheController,
  blobStorageController,
}: {
  messages: Message[];
  cacheController?: CacheController;
  blobStorageController?: BlobStorageController;
}) => {
  const restoreMessageReasoning = async (message: any) => {
    const matchingMetaBlob = message.metaBlobs?.find(
      (metaBlob: ContentPart) => metaBlob.id === message.reasoning_details!.metaBlobID,
    );
    if (!matchingMetaBlob) return null;
    try {
      const { rawText } = await parseAttachmentWithCache(matchingMetaBlob, {
        cacheController,
        blobStorageController,
      });
      return tryParseJson(rawText);
    } catch (error) {
      console.warn(
        "Unable to read OpenRouter reasoning details, sending the message without them.",
        error,
      );
      return null;
    }
  };
  return await Promise.all(
    messages.map(async (message: any) => {
      if (
        !message.reasoning_details ||
        Array.isArray(message.reasoning_details) ||
        typeof message.reasoning_details != "object" ||
        !message.reasoning_details.metaBlobID
      )
        return message;
      const restoredReasoning = await restoreMessageReasoning(message);
      return restoredReasoning
        ? {
            ...message,
            reasoning_details: restoredReasoning,
          }
        : Lodash.default.omit(message, "reasoning_details");
    }),
  );
};
