import {
  claudeMessageFields,
  sanitizeClaudeContentBlocks,
} from "./ClaudeMessageConversion.js";
import { joinTextParts } from "../../chat/generation/ContextWindowTruncation.js";
import { summarizeAttachmentSizes } from "../../attachments/attachmentUploads.js";
import * as Lodash from "lodash";
import { convertClaudeContentBlock } from "./convertClaudeContentBlock.js";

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

export const buildClaudeMessages = async ({
  messages,
  cacheController,
  blobStorageController,
  pdfSupported,
  externalImageURLSupported = true,
}) => {
  const { totalSizeInPages, totalSizeInMB } =
    summarizeAttachmentSizes(messages);
  const canSendPDFs =
    pdfSupported && totalSizeInPages <= 100 && totalSizeInMB <= 25;
  return pickClaudeMessageFields(
    await Promise.all(
      messages.map(async (message) => {
        if (Array.isArray(message.content)) {
          let claudeBlocks = (
            await Promise.all(
              message.content.map((block) =>
                convertClaudeContentBlock({
                  block,
                  cacheController,
                  blobStorageController,
                  pdfSupported: canSendPDFs,
                  externalImageURLSupported,
                }),
              ),
            )
          ).filter(Boolean);
          claudeBlocks = joinTextParts(claudeBlocks);
          if (
            claudeBlocks.some((item) => item.type === "image") &&
            !claudeBlocks.some(
              (item) => item.type === "text" && (item.text || "").trim(),
            )
          ) {
            claudeBlocks = claudeBlocks.map((item) =>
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
            content: claudeBlocks,
          };
        }
        return message;
      }),
    ),
  );
};
