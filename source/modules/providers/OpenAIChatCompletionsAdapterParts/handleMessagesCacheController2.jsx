import "../OpenAIChatCompletionsAdapter.jsx";
import { tryParseJson } from "../../ChatUtilities.jsx";
import { parseAttachmentWithCache } from "../../attachments/AttachmentTextExtraction.jsx";
import * as Lodash from "lodash";
export const handleMessagesCacheController2 = async ({
  messages,
  cacheController,
  blobStorageController,
}) => {
  let callback = async (value) => {
    let found = value.metaBlobs?.find(
      (metaBlob) => metaBlob.id === value.reasoning_details.metaBlobID,
    );
    if (!found) return null;
    try {
      let { rawText } = await parseAttachmentWithCache(found, {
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
        "object" != typeof message.reasoning_details ||
        !message.reasoning_details.metaBlobID
      )
        return message;
      let callbackResult = await callback(message);
      return callbackResult
        ? {
            ...message,
            reasoning_details: callbackResult,
          }
        : Lodash.default.omit(message, "reasoning_details");
    }),
  );
};
