import "../OpenAIChatCompletionsAdapter.jsx";
import { tryParseJson } from "../../ChatUtilities.jsx";
import { parseAttachmentWithCache } from "../../attachments/AttachmentTextExtraction.jsx";
import * as Lodash from "lodash";
export const handleMessagesCacheController2 = async ({
  messages,
  cacheController,
  blobStorageController,
}) => {
  const restoreMessageReasoning = async (message) => {
    const found = message.metaBlobs?.find(
      (metaBlob) => metaBlob.id === message.reasoning_details.metaBlobID,
    );
    if (!found) return null;
    try {
      const { rawText } = await parseAttachmentWithCache(found, {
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
    messages.map(async (message) => {
      if (
        !message.reasoning_details ||
        Array.isArray(message.reasoning_details) ||
        typeof message.reasoning_details != "object" ||
        !message.reasoning_details.metaBlobID
      )
        return message;
      const restoreMessageReasoningResult =
        await restoreMessageReasoning(message);
      return restoreMessageReasoningResult
        ? {
            ...message,
            reasoning_details: restoreMessageReasoningResult,
          }
        : Lodash.default.omit(message, "reasoning_details");
    }),
  );
};
