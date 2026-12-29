import type { CacheController } from "../../chat/generation/generatorTypes.ts";
import type { BlobStorageController } from "../../chat/generation/generatorTypes.ts";
import type { Message } from "../../../shared/types";
import { parseAttachmentWithCache } from "../../attachments/AttachmentTextExtraction.ts";
import type { ContentPart } from "../../../shared/types";

export const mediaMimePrefixes = ["image/", "audio/", "video/"];
export const documentMimeTypes = new Set([
  "application/rtf",
  "application/msword",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.template",
  "application/vnd.oasis.opendocument.text",
  "application/vnd.oasis.opendocument.presentation",
  "application/vnd.oasis.opendocument.spreadsheet",
]);

export const resolveMetaBlobText = async (
  text: any,
  items: ContentPart[] | undefined,
  {
    cacheController,
    blobStorageController,
  }: { cacheController?: CacheController; blobStorageController?: BlobStorageController },
) => {
  if (!text) return null;
  if (typeof text == "string") return text;
  if (typeof text != "object" || !text.metaBlobID) return null;
  const attachment = items?.find((item) => item.id === text.metaBlobID);
  if (!attachment) return null;
  const { rawText } = await parseAttachmentWithCache(attachment, {
    cacheController,
    blobStorageController,
  });
  return rawText;
};

export const buildGeminiMessageParts = async ({
  message,
  cacheController,
  blobStorageController,
}: {
  message: Message;
  cacheController?: CacheController;
  blobStorageController?: BlobStorageController;
}) => {
  const geminiParts = message.reasoning_content?.trim()
    ? [
        {
          text: message.reasoning_content,
          thought: true,
        },
      ]
    : [];
  const filteredMessageContent = Array.isArray(message.content)
    ? message.content.filter((item) => item.type === "text" && !item.text && item.thoughtSignature)
    : [];
  return [
    ...geminiParts,
    ...(
      await Promise.all(
        filteredMessageContent.map(async (item) => ({
          text: "",
          thoughtSignature: await resolveMetaBlobText(item.thoughtSignature, message.metaBlobs, {
            cacheController,
            blobStorageController,
          }),
        })),
      )
    ).filter((item) => item.thoughtSignature),
  ];
};
