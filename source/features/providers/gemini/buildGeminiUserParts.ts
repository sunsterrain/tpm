import type { CacheController } from "../../chat/generation/generatorTypes.ts";
import type { BlobStorageController } from "../../chat/generation/generatorTypes.ts";
import type { Attachment, Message } from "../../../shared/types";
import { documentMimeTypes, mediaMimePrefixes } from "./geminiMessageParts.ts";
import { formatAttachmentDescription } from "../../attachments/AttachmentPromptFormatter.ts";
import { fetchResourceBlob } from "../../attachments/PresignedResourceFetch.ts";
import { parseAttachmentWithCache } from "../../attachments/AttachmentTextExtraction.ts";
import { Base64DataUrlParser } from "../../attachments/Base64DataUrlParser.ts";

const MAX_PDF_BYTES = 80 * 1024 * 1024;
const FILE_BLOCK_TYPES = ["tm_image_file", "tm_text_file", "tm_blob_file"];

const isReadableByGemini = (mimeType: string) =>
  documentMimeTypes.has(mimeType) ||
  mediaMimePrefixes.some((mediaMimePrefix) => mimeType.startsWith(mediaMimePrefix));

async function buildImagePart(imageURL: string) {
  const dataURL = imageURL.startsWith("data:image") ? imageURL : await fetchResourceBlob(imageURL);
  const { mimeType, data } = Base64DataUrlParser(dataURL);
  return { inlineData: { mimeType, data } };
}

async function buildFilePart(
  attachment: Attachment,
  {
    acceptsPDF,
    cacheController,
    blobStorageController,
  }: {
    acceptsPDF: boolean;
    cacheController?: CacheController;
    blobStorageController?: BlobStorageController;
  },
) {
  const sendsRawPDF =
    acceptsPDF &&
    attachment.metadata?.fileFormat === "pdf" &&
    attachment.metadata?.size! <= MAX_PDF_BYTES;
  const { text, base64 } = await parseAttachmentWithCache(attachment, {
    rawPDF: sendsRawPDF,
    cacheController,
    blobStorageController,
  });
  if (sendsRawPDF && base64) {
    return {
      inline_data: {
        mime_type: "application/pdf",
        data: base64.replace(/^data:application\/pdf;base64,/, ""),
      },
    };
  }
  if (text) return { text };
  const { data, mimeType } = Base64DataUrlParser(base64);
  return isReadableByGemini(mimeType)
    ? { inlineData: { mimeType, data } }
    : { text: formatAttachmentDescription(attachment) };
}

/** Turns the text and files of a user message or a tool result into Gemini parts. */
export async function buildGeminiUserParts({
  message,
  cacheController,
  blobStorageController,
  pdfSupported,
  multimodalFunctionResponseSupported,
}: {
  message: Message;
  cacheController?: CacheController;
  blobStorageController?: BlobStorageController;
  pdfSupported: boolean;
  multimodalFunctionResponseSupported: boolean;
}) {
  if (!["user", "tool"].includes(message.role) || !Array.isArray(message.content)) {
    return [{ text: message.content }];
  }
  const acceptsPDF =
    pdfSupported && (message.role === "user" || multimodalFunctionResponseSupported);
  const parts = await Promise.all(
    message.content.map(async (block: any) => {
      if (block.type === "image_url" && block.image_url?.url) {
        return buildImagePart(block.image_url.url);
      }
      if (FILE_BLOCK_TYPES.includes(block.type)) {
        return buildFilePart(block, { acceptsPDF, cacheController, blobStorageController });
      }
      return { text: block.text };
    }),
  );
  return parts.filter((part: any) => typeof part.text != "string" || part.text.trim() !== "");
}
