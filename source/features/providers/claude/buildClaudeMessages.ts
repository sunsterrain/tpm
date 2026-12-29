import type { CacheController } from "../../chat/generation/generatorTypes.ts";
import type { BlobStorageController } from "../../chat/generation/generatorTypes.ts";
import type { Message } from "../../../shared/types";
import { claudeMessageFields, sanitizeClaudeContentBlocks } from "./ClaudeMessageConversion.ts";
import { joinTextParts } from "../../chat/generation/ContextWindowTruncation.ts";
import { summarizeAttachmentSizes } from "../../attachments/attachmentUploads.ts";
import * as Lodash from "lodash";
import { convertClaudeContentBlock } from "./convertClaudeContentBlock.ts";

function pickClaudeMessageFields(items: any[] = []) {
  return items.map((item) => {
    const message = Lodash.default.pickBy(
      Lodash.default.pick(item, claudeMessageFields[item.role] || []),
      (fieldValue: any) => fieldValue != null,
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
}: {
  messages: Message[];
  cacheController?: CacheController;
  blobStorageController?: BlobStorageController;
  pdfSupported: any;
  externalImageURLSupported?: boolean;
}) => {
  const { totalSizeInPages, totalSizeInMB } = summarizeAttachmentSizes(messages);
  const canSendPDFs = pdfSupported && totalSizeInPages <= 100 && totalSizeInMB <= 25;
  return pickClaudeMessageFields(
    await Promise.all(
      messages.map(async (message: Message) => {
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
            !claudeBlocks.some((item) => item.type === "text" && (item.text || "").trim())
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
