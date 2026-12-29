import type { ModelResponseGenerator } from "../ModelResponseGenerator.ts";
import type { ContentPart } from "../../../../shared/types";
import { buildImageAttachment } from "../../../attachments/buildImageAttachment.ts";
import { buildFileAttachment } from "../../../attachments/buildFileAttachment.ts";
import {
  getExtensionFromMimeType,
  textToBase64,
} from "../../../attachments/AttachmentContentBuilders.ts";
import {
  getFileFormatFromMimeType,
  DOCUMENT_FILE_FORMAT,
} from "../../../attachments/FileFormatAndMimeUtilities.ts";
import { splitLines } from "../../../attachments/TextRangeExtractor.ts";
import { ATTACHMENT_FILE_TYPES } from "../../../../shared/constants/ApplicationConstants.ts";
import { PluginOutputUploadError } from "../ModelResponse.ts";
import { ATTACHMENT_REF_TYPE } from "../../../attachments/AttachmentReferenceResolver.ts";
import { formatAttachmentDescription } from "../../../attachments/AttachmentPromptFormatter.ts";
import { saveOutputAttachments } from "./saveOutputAttachments.ts";

export async function processToolContentBlocks(
  generator: ModelResponseGenerator,
  {
    content,
    callID,
    pluginItem,
    source,
  }: {
    content: any[];
    callID: string;
    pluginItem: any;
    source: { kind: string; [key: string]: any };
  },
) {
  let blocks;
  let records;
  const resolveFileName = (mimeType: string, text?: string) => {
    if (text) {
      try {
        return decodeURIComponent(text);
      } catch {
        return text;
      }
    }
    const extensionFromMimeType = getExtensionFromMimeType(mimeType) || "bin";
    return `mcp-output-${callID}.${extensionFromMimeType}`;
  };
  const contentBlocks = content.map((item) => {
    if (item.type === "text")
      return {
        type: "text",
        text: item.text,
      };
    if (item.type === "image" && item.data) {
      const lowerCased = item.mimeType?.split(";")[0].trim().toLowerCase();
      return buildImageAttachment({
        name: resolveFileName(lowerCased),
        type: lowerCased,
        base64: `data:${lowerCased};base64,${item.data}`,
      });
    }
    if (item.type === "audio" && item.data)
      return buildFileAttachment({
        name: resolveFileName(item.mimeType),
        type: item.mimeType,
        base64: `data:${item.mimeType};base64,${item.data}`,
        fileFormat: getFileFormatFromMimeType(item.mimeType),
      });
    if (item.type === "resource" && item.resource) {
      const { uri, mimeType, text, blob } = item.resource;
      if (typeof text == "string") {
        const resolvedMimeType = mimeType || "text/plain";
        return buildFileAttachment({
          name: resolveFileName(resolvedMimeType, uri?.split("/").pop()),
          type: resolvedMimeType,
          size: new TextEncoder().encode(text).length,
          base64: text ? textToBase64(text, resolvedMimeType) : `data:${resolvedMimeType};base64,`,
          fileFormat: DOCUMENT_FILE_FORMAT.TEXT,
          totalLines: splitLines(text).length,
        });
      }
      if (typeof blob == "string") {
        const lowerCased = mimeType?.split(";")[0].trim().toLowerCase();
        return ["image/png", "image/jpeg", "image/gif", "image/webp", "image/svg+xml"].includes(
          lowerCased,
        )
          ? buildImageAttachment({
              name: resolveFileName(lowerCased, uri?.split("/").pop()),
              type: lowerCased,
              base64: `data:${lowerCased};base64,${blob}`,
            })
          : buildFileAttachment({
              name: resolveFileName(mimeType, uri?.split("/").pop()),
              type: mimeType,
              base64: `data:${mimeType || "application/octet-stream"};base64,${blob}`,
              fileFormat: getFileFormatFromMimeType(mimeType),
            });
      }
    }
    return {
      type: "text",
      text: `[Unsupported content type: ${item.type}]`,
    };
  });
  if (!contentBlocks.some((item) => ATTACHMENT_FILE_TYPES.includes(item.type)))
    return contentBlocks;
  try {
    ({ blocks, records } = await saveOutputAttachments(generator, {
      blocks: contentBlocks,
      source,
    }));
  } catch (error: any) {
    console.error("Tool output upload error", error);
    throw new PluginOutputUploadError(
      `Unable to save tool output for "${pluginItem.title}": ${error.message}`,
    );
  }
  return blocks.flatMap((block: ContentPart) => {
    const matchingRecord =
      block.type === ATTACHMENT_REF_TYPE &&
      records.find((attachmentRecord: any) => attachmentRecord.id === block.id);
    return matchingRecord
      ? [
          block,
          {
            type: "text",
            text: formatAttachmentDescription(matchingRecord),
          },
        ]
      : [block];
  });
}
