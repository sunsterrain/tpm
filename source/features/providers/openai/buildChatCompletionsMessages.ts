import { toImageUrlPart } from "./toImageUrlPart.ts";
import type {
  CacheController,
  BlobStorageController,
} from "../../chat/generation/generatorTypes.ts";
import type { Attachment, Message } from "../../../shared/types";
import { omitAnimatedGifImage } from "./OpenAIChatCompletionsAdapter.ts";
import { joinTextParts } from "../../chat/generation/ContextWindowTruncation.ts";
import { formatAttachmentDescription } from "../../attachments/AttachmentPromptFormatter.ts";
import { parseAttachmentWithCache } from "../../attachments/AttachmentTextExtraction.ts";
import { summarizeAttachmentSizes } from "../../attachments/attachmentUploads.ts";

export const buildChatCompletionsMessages = async ({
  messages,
  cacheController,
  blobStorageController,
  pdfSupported,
  externalPDFURLSupported,
  externalImageURLSupported = true,
}: {
  messages: Message[];
  cacheController?: CacheController;
  blobStorageController?: BlobStorageController;
  pdfSupported: boolean | undefined;
  externalPDFURLSupported: boolean | undefined;
  externalImageURLSupported?: boolean;
}) => {
  const { totalSizeInMB } = summarizeAttachmentSizes(messages);
  const canSendPdfDirectly = pdfSupported && totalSizeInMB <= 50;
  const convertLocalAttachment = (attachment: Attachment) =>
    toImageUrlPart(attachment, {
      cacheController,
      blobStorageController,
      externalImageURLSupported,
    });
  return await Promise.all(
    messages.map(async (message: Message) => {
      if (!Array.isArray(message.content)) return message;
      if (["user", "tool"].includes(message.role)) {
        const convertedParts = (
          await Promise.all(
            message.content.map(async (attachment: any) => {
              const convertedPart = omitAnimatedGifImage(attachment);
              if (convertedPart) return convertedPart;
              if (attachment.type === "tm_image_file")
                return await convertLocalAttachment(attachment);
              if (["tm_text_file", "tm_blob_file"].includes(attachment.type)) {
                if (
                  canSendPdfDirectly &&
                  message.role === "user" &&
                  attachment.metadata?.fileFormat === "pdf" &&
                  attachment.metadata?.size! < 50 * 1024 * 1024
                ) {
                  let url;
                  if (externalPDFURLSupported && attachment.sync?.url) url = attachment.sync.url;
                  else {
                    const { base64 } = await parseAttachmentWithCache(attachment, {
                      rawPDF: true,
                      cacheController,
                      blobStorageController,
                    });
                    url = base64;
                  }
                  return {
                    type: "file",
                    file: {
                      filename: attachment.metadata?.name || "file.pdf",
                      file_data: url,
                    },
                  };
                }
                const { text } = await parseAttachmentWithCache(attachment, {
                  cacheController,
                  blobStorageController,
                });
                return text
                  ? {
                      type: "text",
                      text,
                    }
                  : {
                      type: "text",
                      text: formatAttachmentDescription(attachment),
                    };
              }
              return attachment;
            }),
          )
        ).filter((item) => typeof item.text != "string" || item.text.trim() !== "");
        return {
          ...message,
          content: joinTextParts(convertedParts),
        };
      }
      if (message.role === "assistant") {
        const content = await Promise.all(
          message.content.map(async (attachment: any) => {
            const convertedPart = omitAnimatedGifImage(attachment);
            return (
              convertedPart ||
              (attachment.type === "tm_image_file"
                ? await convertLocalAttachment(attachment)
                : attachment)
            );
          }),
        );
        return {
          ...message,
          content,
        };
      }
      return message;
    }),
  );
};
