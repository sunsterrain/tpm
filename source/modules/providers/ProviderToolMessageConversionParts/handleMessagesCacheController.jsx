import {
  claudeMessageFields,
  sanitizeClaudeContentBlocks,
} from "../ProviderToolMessageConversion.jsx";
import { joinTextParts } from "../../chat/ContextWindowTruncation.jsx";
import { summarizeAttachmentSizes } from "../../ChatUtilities.jsx";
import * as Lodash from "lodash";
import { handleBlockCacheController } from "./handleBlockCacheController.jsx";
export const handleMessagesCacheController = async ({
  messages,
  cacheController,
  blobStorageController,
  pdfSupported,
  externalImageURLSupported = true,
}) => {
  let { totalSizeInPages, totalSizeInMB } = summarizeAttachmentSizes(messages),
    matches = pdfSupported && totalSizeInPages <= 100 && totalSizeInMB <= 25;
  return ((items = []) =>
    items.map((item) => {
      let value = Lodash.default.pickBy(
        Lodash.default.pick(item, claudeMessageFields[item.role] || []),
        (value2) => null != value2,
      );
      Array.isArray(value.content) &&
        (value.content = sanitizeClaudeContentBlocks(value.content, {
          role: value.role,
        }));
      return value;
    }))(
    await Promise.all(
      messages.map(async (message) => {
        if (Array.isArray(message.content)) {
          let filtered = (
            await Promise.all(
              message.content.map((item) =>
                handleBlockCacheController({
                  block: item,
                  cacheController,
                  blobStorageController,
                  pdfSupported: matches,
                  externalImageURLSupported,
                }),
              ),
            )
          ).filter(Boolean);
          (filtered = joinTextParts(filtered)).some(
            (item) => "image" === item.type,
          ) &&
            !filtered.some(
              (item) => "text" === item.type && (item.text || "").trim(),
            ) &&
            (filtered = filtered.map((item) =>
              "text" === item.type
                ? {
                    ...item,
                    text: "(Image)",
                  }
                : item,
            ));
          return {
            ...message,
            content: filtered,
          };
        }
        return message;
      }),
    ),
  );
};
