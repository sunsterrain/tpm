import {
  claudeMessageFields,
  sanitizeClaudeContentBlocks,
} from "../ProviderToolMessageConversion.jsx";
import { joinTextParts } from "../../chat/ContextWindowTruncation.jsx";
import { summarizeAttachmentSizes } from "../../ChatUtilities.jsx";
import * as Lodash from "lodash";
import { handleBlockCacheController } from "./handleBlockCacheController.jsx";
function pickClaudeMessageFields(items = []) {
  return items.map((item) => {
    const message = Lodash.default.pickBy(
      Lodash.default.pick(item, claudeMessageFields[item.role] || []),
      (fieldValue) => fieldValue != null,
    );
    if (Array.isArray(message.content)) {
      message.content = sanitizeClaudeContentBlocks(message.content, {
        role: message.role,
      });
    }
    return message;
  });
}

export const handleMessagesCacheController = async ({
  messages,
  cacheController,
  blobStorageController,
  pdfSupported,
  externalImageURLSupported = true,
}) => {
  const { totalSizeInPages, totalSizeInMB } =
    summarizeAttachmentSizes(messages);
  const matches =
    pdfSupported && totalSizeInPages <= 100 && totalSizeInMB <= 25;
  return pickClaudeMessageFields(
    await Promise.all(
      messages.map(async (message) => {
        if (Array.isArray(message.content)) {
          let filtered = (
            await Promise.all(
              message.content.map((block) =>
                handleBlockCacheController({
                  block,
                  cacheController,
                  blobStorageController,
                  pdfSupported: matches,
                  externalImageURLSupported,
                }),
              ),
            )
          ).filter(Boolean);
          filtered = joinTextParts(filtered);
          if (
            filtered.some((item) => item.type === "image") &&
            !filtered.some(
              (item) => item.type === "text" && (item.text || "").trim(),
            )
          ) {
            filtered = filtered.map((item) =>
              item.type === "text"
                ? {
                    ...item,
                    text: "(Image)",
                  }
                : item,
            );
          }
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
