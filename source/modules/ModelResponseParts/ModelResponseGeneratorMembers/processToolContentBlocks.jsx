import {
  getExtensionFromMimeType,
  handleNameType2,
  handleNameType,
  textToBase64,
} from "../../attachments/AttachmentContentBuilders.jsx";
import {
  getFileFormatFromMimeType,
  DOCUMENT_FILE_FORMAT,
} from "../../attachments/FileFormatAndMimeUtilities.jsx";
import { splitLines } from "../../attachments/TextRangeExtractor.jsx";
import { ATTACHMENT_FILE_TYPES } from "../../state/ApplicationConstants.jsx";
import { PluginOutputUploadError } from "../../ModelResponse.jsx";
import { ATTACHMENT_REF_TYPE } from "../../chat/AttachmentReferenceResolver.jsx";
import { formatAttachmentDescription } from "../../attachments/AttachmentPromptFormatter.jsx";
export async function processToolContentBlocks({
  content,
  callID,
  pluginItem,
  source,
}) {
  let blocks;
  let records;
  const resolveFileName = (mimeType, text) => {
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
  const mapped = content.map((item) => {
    if (item.type === "text")
      return {
        type: "text",
        text: item.text,
      };
    if (item.type === "image" && item.data) {
      const lowerCased = item.mimeType?.split(";")[0].trim().toLowerCase();
      return handleNameType2({
        name: resolveFileName(lowerCased),
        type: lowerCased,
        base64: `data:${lowerCased};base64,${item.data}`,
      });
    }
    if (item.type === "audio" && item.data)
      return handleNameType({
        name: resolveFileName(item.mimeType),
        type: item.mimeType,
        base64: `data:${item.mimeType};base64,${item.data}`,
        fileFormat: getFileFormatFromMimeType(item.mimeType),
      });
    if (item.type === "resource" && item.resource) {
      const { uri, mimeType, text, blob } = item.resource;
      if (typeof text == "string") {
        const mimeType2 = mimeType || "text/plain";
        return handleNameType({
          name: resolveFileName(mimeType2, uri?.split("/").pop()),
          type: mimeType2,
          size: new TextEncoder().encode(text).length,
          base64: text
            ? textToBase64(text, mimeType2)
            : `data:${mimeType2};base64,`,
          fileFormat: DOCUMENT_FILE_FORMAT.TEXT,
          totalLines: splitLines(text).length,
        });
      }
      if (typeof blob == "string") {
        const lowerCased = mimeType?.split(";")[0].trim().toLowerCase();
        return [
          "image/png",
          "image/jpeg",
          "image/gif",
          "image/webp",
          "image/svg+xml",
        ].includes(lowerCased)
          ? handleNameType2({
              name: resolveFileName(lowerCased, uri?.split("/").pop()),
              type: lowerCased,
              base64: `data:${lowerCased};base64,${blob}`,
            })
          : handleNameType({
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
  if (!mapped.some((item) => ATTACHMENT_FILE_TYPES.includes(item.type)))
    return mapped;
  try {
    ({ blocks, records } = await this._saveOutputAttachments({
      blocks: mapped,
      source,
    }));
  } catch (error) {
    console.error("Tool output upload error", error);
    throw new PluginOutputUploadError(
      `Unable to save tool output for "${pluginItem.title}": ${error.message}`,
    );
  }
  return blocks.flatMap((block) => {
    const matches =
      block.type === ATTACHMENT_REF_TYPE &&
      records.find((attachmentRecord) => attachmentRecord.id === block.id);
    return matches
      ? [
          block,
          {
            type: "text",
            text: formatAttachmentDescription(matches),
          },
        ]
      : [block];
  });
}
