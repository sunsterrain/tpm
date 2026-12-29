import type { CacheController } from "../chat/generation/generatorTypes.ts";
import type { BlobStorageController } from "../chat/generation/generatorTypes.ts";
import type { Attachment } from "../../shared/types";
import { fetchResourceBlob, fetchPresignedText } from "./PresignedResourceFetch.ts";
import { extractPdfText } from "./extractPdfText.ts";
import { dataUrlToFile, readFileContent } from "./AttachmentContentBuilders.ts";
import { DOCUMENT_FILE_FORMAT, getFileFormat } from "./FileFormatAndMimeUtilities.ts";
import { extractTextRange } from "./TextRangeExtractor.ts";
import type { AttachmentMetadata } from "../../shared/types";

const TEXT_DOCUMENT_FORMATS = new Set([
  DOCUMENT_FILE_FORMAT.PPTX,
  DOCUMENT_FILE_FORMAT.DOCX,
  DOCUMENT_FILE_FORMAT.XLSX,
]);

export const AttachmentTextExtractionView = (
  props: any,
  {
    metadata,
    id,
    range,
    command,
    includeLineNumbers = false,
    includeFullText = false,
  }: {
    metadata?: AttachmentMetadata;
    id?: string;
    range?: { pattern?: any; startLine: any; endLine: any; startColumn: any; maxLines: number };
    command?: string;
    includeLineNumbers?: boolean;
    includeFullText?: boolean;
  } = {},
) => {
  const note = TEXT_DOCUMENT_FORMATS.has(
    getFileFormat({
      metadata,
    }),
  )
    ? "Text extraction only. Use other available tools to inspect the original file for images, charts, or layout."
    : null;
  const textRange: any = extractTextRange({
    text: String(props ?? ""),
    ...range,
    ...(includeFullText && {
      maxLines: Infinity,
      maxCharacters: Infinity,
    }),
    numbered: includeLineNumbers,
  });
  const firstLine = textRange.lines[0];
  const lastLine = textRange.lines.at(-1);
  const attributeText = Object.entries({
    name: metadata?.name || id || "(Empty)",
    ...(id && {
      attachmentID: id,
    }),
    ...(command && {
      command,
    }),
    ...(note && {
      note,
    }),
    totalLines: textRange.totalLines,
    lineCount: textRange.lines.length,
    ...(firstLine && {
      startLine: firstLine.lineNumber,
      startColumn: firstLine.startColumn || 1,
      endLine: lastLine.lineNumber,
      endColumn: (lastLine.startColumn || 1) + lastLine.text.length,
    }),
    ...(includeLineNumbers && {
      format: "line:column: text",
    }),
    truncated: textRange.truncated,
    ...(textRange.nextStartLine && {
      nextStartLine: textRange.nextStartLine,
      nextStartColumn: textRange.nextStartColumn,
    }),
  })
    .map(
      ([key, attributeValue]) =>
        `${key}="${String(attributeValue).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;")}"`,
    )
    .join(" ");
  const bodyText = textRange.lines
    .map((line: any) =>
      includeLineNumbers ? `${line.lineNumber}:${line.startColumn || 1}: ${line.text}` : line.text,
    )
    .join("\n");
  return `
<FILE_CONTENT ${attributeText}>
${bodyText.replaceAll("</FILE_CONTENT>", "&lt;/FILE_CONTENT>")}
</FILE_CONTENT>
`;
};

class AttachmentExtractionError extends Error {}

async function extractDocumentText(
  attachment: Attachment,
  {
    blobStorageController,
    rawPDF = false,
  }: { blobStorageController?: BlobStorageController; rawPDF?: boolean } = {},
) {
  let base64 = attachment.metadata?.base64;
  if (attachment.metadata?.localBlobID) {
    if (!blobStorageController)
      throw new AttachmentExtractionError(
        "Blob file found but blobStorageController is not provided",
      );
    base64 = await blobStorageController!.getBlobBase64(attachment.metadata.localBlobID, {
      metadata: attachment.metadata,
    });
    if (!base64)
      throw new AttachmentExtractionError(
        `Unable to access the attachment "${attachment.metadata.name || ""}". Please try again or check your attachments.`,
      );
  }
  switch (attachment.type) {
    case "tm_image_file":
      if (attachment.sync?.url) {
        base64 = await fetchResourceBlob(attachment.sync?.url);
      }
      return {
        base64,
      };
    case "tm_text_file": {
      let rawText = attachment.text;
      if (!rawText && attachment.sync?.url) {
        try {
          rawText = await fetchPresignedText(attachment.sync.url);
        } catch (error) {
          console.error("error fetching attachment", error);
          throw new AttachmentExtractionError(
            `Unable to access the attachment "${attachment.metadata?.name || attachment.sync.url}", it may have been deleted or became unaccessible. Please try again or remove the attachments to continue the chat.`,
          );
        }
      }
      return {
        text: AttachmentTextExtractionView(rawText, attachment),
        rawText,
      };
    }
    case "tm_blob_file": {
      if (!base64 && attachment.sync?.url) {
        try {
          base64 = await fetchResourceBlob(attachment.sync?.url);
        } catch (error) {
          console.error("error fetching attachment", error);
          throw new AttachmentExtractionError(
            `Unable to retrieve the attachment "${attachment.metadata?.name || attachment.sync.url}". Please try again or check your attachments.`,
          );
        }
      }
      const fileFormat = getFileFormat(attachment);
      if (fileFormat === DOCUMENT_FILE_FORMAT.PPTX) {
        const { pptxToText } = await import("./pptxToText.ts");
        const props = await pptxToText(
          await dataUrlToFile(base64!, attachment.metadata?.name).arrayBuffer(),
        );
        return {
          text: AttachmentTextExtractionView(props, attachment),
          rawText: props,
          base64,
        };
      }
      if (fileFormat === DOCUMENT_FILE_FORMAT.PDF) {
        if (rawPDF)
          return {
            base64,
          };
        const pdfText = await extractPdfText(dataUrlToFile(base64!, attachment.metadata?.name));
        let props = "";
        props = pdfText.state === "success" ? pdfText.content : "[Could not read PDF text content]";
        return {
          ...(props
            ? {
                text: AttachmentTextExtractionView(props, attachment),
                rawText: props,
              }
            : {}),
          base64,
        };
      }
      if (fileFormat === DOCUMENT_FILE_FORMAT.XLSX) {
        const { read, utils } = await import("xlsx");
        const file = dataUrlToFile(base64!, attachment.metadata?.name);
        const workbook = read(await file.arrayBuffer());
        let props = "";
        workbook.SheetNames.forEach((sheetName) => {
          const sheet = workbook.Sheets[sheetName];
          const sheetText = utils.sheet_to_txt(sheet);
          props += sheetText;
        });
        return {
          text: AttachmentTextExtractionView(props, attachment),
          rawText: props,
          base64,
        };
      }
      if (fileFormat === DOCUMENT_FILE_FORMAT.DOCX) {
        const { extractRawText } = await import("mammoth/mammoth.browser");
        const buffer = await dataUrlToFile(base64!, attachment.metadata?.name).arrayBuffer();
        const rawText = await extractRawText({
          arrayBuffer: buffer,
        });
        if (rawText?.value)
          return {
            text: AttachmentTextExtractionView(rawText.value, attachment),
            rawText: rawText.value,
            base64,
          };
        throw new AttachmentExtractionError("Could not read the file.");
      }
      if (fileFormat === DOCUMENT_FILE_FORMAT.TEXT) {
        const file = dataUrlToFile(base64!, attachment.metadata?.name);
        const fileContent = await readFileContent(file);
        if (typeof fileContent == "string")
          return {
            text: AttachmentTextExtractionView(fileContent, attachment),
            rawText: fileContent,
            base64,
          };
        throw new AttachmentExtractionError("Could not read the file.");
      }
      return {
        base64,
      };
    }
    default:
      throw new AttachmentExtractionError(`Unsupported attachment type: ${attachment}`);
  }
}

const cacheGroup = "attachment_parser";
const isParsableDocument = (attachment: Attachment) => {
  const fileFormat = getFileFormat(attachment);
  return [DOCUMENT_FILE_FORMAT.PPTX, DOCUMENT_FILE_FORMAT.DOCX, DOCUMENT_FILE_FORMAT.XLSX].includes(
    fileFormat,
  )
    ? `-${fileFormat}-v3`
    : "";
};

export const parseAttachmentWithCache = async (
  attachment: any,
  {
    cacheController,
    blobStorageController,
    rawPDF = false,
  }: {
    cacheController?: CacheController;
    blobStorageController?: BlobStorageController;
    rawPDF?: boolean;
  } = {},
) => {
  if (
    attachment.type === "tm_blob_file" &&
    getFileFormat(attachment) === DOCUMENT_FILE_FORMAT.PDF
  ) {
    if (rawPDF)
      return extractDocumentText(attachment, {
        blobStorageController,
        rawPDF,
      });
    const getRawText = async () => {
      const { rawText } = await extractDocumentText(attachment, {
        blobStorageController,
      });
      return rawText || "";
    };
    const rawText =
      typeof cacheController == "function" && attachment.id
        ? await cacheController({
            cacheKey: `attachment-pdf-text-${attachment.id}`,
            cacheGroup,
            fn: getRawText,
            expireInSeconds: 8_640_000,
          })
        : await getRawText();
    return {
      rawText,
      text: AttachmentTextExtractionView(rawText, attachment),
    };
  }
  if (cacheController && typeof cacheController == "function" && attachment.id) {
    return cacheController({
      cacheKey: `attachment-${attachment.id}${isParsableDocument(attachment)}${attachment.includeFullText ? "-full-text" : ""}`,
      cacheGroup,
      fn: () =>
        extractDocumentText(attachment, {
          blobStorageController,
        }),
      expireInSeconds: 8_640_000,
    });
  }
  if (!cacheController) {
    console.warn(
      "parseAttachmentWithCache called without cache controller provided. Skipping cache.",
    );
  }
  if (typeof cacheController != "function") {
    console.warn("parseAttachmentWithCache called with invalid cache controller. Skipping cache.");
  }
  if (!attachment.id) {
    console.warn("Attachment without id, skipping cache.");
  }
  return extractDocumentText(attachment, {
    blobStorageController,
  });
};

const parseAttachmentTextWithCache = (
  attachment: Attachment,
  {
    cacheController,
    blobStorageController,
  }: {
    cacheController?: CacheController;
    blobStorageController?: BlobStorageController;
  } = {},
) => {
  const extractText = async () => {
    const { rawText } = await parseAttachmentWithCache(attachment, {
      cacheController,
      blobStorageController,
    });
    return {
      rawText,
    };
  };
  return typeof cacheController == "function" && attachment.id
    ? cacheController({
        cacheKey: "attachment-text-" + attachment.id + isParsableDocument(attachment),
        cacheGroup,
        fn: extractText,
        expireInSeconds: 8_640_000,
      })
    : extractText();
};

export const AttachmentTextExtractionApi = {
  parseAttachmentTextWithCache,
  parseAttachmentWithCache,
};
