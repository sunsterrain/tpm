import {
  fetchResourceBlob,
  fetchPresignedText,
} from "./PresignedResourceFetch.jsx";
import { extractPdfText } from "./PdfTextExtraction.jsx";
import {
  dataUrlToFile,
  readFileContent,
} from "./AttachmentContentBuilders.jsx";
import {
  DOCUMENT_FILE_FORMAT,
  getFileFormat,
} from "./FileFormatAndMimeUtilities.jsx";
import { extractTextRange } from "./TextRangeExtractor.jsx";
const set = new Set([
  DOCUMENT_FILE_FORMAT.PPTX,
  DOCUMENT_FILE_FORMAT.DOCX,
  DOCUMENT_FILE_FORMAT.XLSX,
]);
const AttachmentTextExtractionView = (
  props,
  {
    metadata,
    id,
    range,
    command,
    includeLineNumbers = false,
    includeFullText = false,
  } = {},
) => {
  const text = set.has(
    getFileFormat({
      metadata,
    }),
  )
    ? "Text extraction only. Use other available tools to inspect the original file for images, charts, or layout."
    : null;
  const textRange = extractTextRange({
    text: String(props ?? ""),
    ...range,
    ...(includeFullText && {
      maxLines: 1 / 0,
      maxCharacters: 1 / 0,
    }),
    numbered: includeLineNumbers,
  });
  const line = textRange.lines[0];
  const line2 = textRange.lines.at(-1);
  const joined = Object.entries({
    name: metadata?.name || id || "(Empty)",
    ...(id && {
      attachmentID: id,
    }),
    ...(command && {
      command,
    }),
    ...(text && {
      note: text,
    }),
    totalLines: textRange.totalLines,
    lineCount: textRange.lines.length,
    ...(line && {
      startLine: line.lineNumber,
      startColumn: line.startColumn || 1,
      endLine: line2.lineNumber,
      endColumn: (line2.startColumn || 1) + line2.text.length,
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
  const joined2 = textRange.lines
    .map((line) =>
      includeLineNumbers
        ? `${line.lineNumber}:${line.startColumn || 1}: ${line.text}`
        : line.text,
    )
    .join("\n");
  return `
<FILE_CONTENT ${joined}>
${joined2.replaceAll("</FILE_CONTENT>", "&lt;/FILE_CONTENT>")}
</FILE_CONTENT>
`;
};
class AttachmentExtractionError extends Error {}
async function extractDocumentText(
  attachment,
  { blobStorageController, rawPDF = false } = {},
) {
  let base64 = attachment.metadata?.base64;
  if (attachment.metadata?.localBlobID) {
    if (!blobStorageController)
      throw new AttachmentExtractionError(
        "Blob file found but blobStorageController is not provided",
      );
    base64 = await blobStorageController.getBlobBase64(
      attachment.metadata.localBlobID,
      {
        metadata: attachment.metadata,
      },
    );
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
      let text = attachment.text;
      if (!text && attachment.sync?.url) {
        try {
          text = await fetchPresignedText(attachment.sync.url);
        } catch (error) {
          console.error("error fetching attachment", error);
          throw new AttachmentExtractionError(
            `Unable to access the attachment "${attachment.metadata?.name || attachment.sync.url}", it may have been deleted or became unaccessible. Please try again or remove the attachments to continue the chat.`,
          );
        }
      }
      return {
        text: AttachmentTextExtractionView(text, attachment),
        rawText: text,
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
        const { pptxToText } = await import("../PowerPoint.js");
        const props = await pptxToText(
          await dataUrlToFile(base64, attachment.metadata?.name).arrayBuffer(),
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
        const pdfText = await extractPdfText(
          dataUrlToFile(base64, attachment.metadata?.name),
        );
        let props = "";
        props =
          pdfText.state === "success"
            ? pdfText.content
            : "[Could not read PDF text content]";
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
        const dataUrlToFileResult = dataUrlToFile(
          base64,
          attachment.metadata?.name,
        );
        const readResult = read(await dataUrlToFileResult.arrayBuffer());
        let props = "";
        readResult.SheetNames.forEach((SheetName) => {
          const sheet = readResult.Sheets[SheetName];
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
        const buffer = await dataUrlToFile(
          base64,
          attachment.metadata?.name,
        ).arrayBuffer();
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
        const dataUrlToFileResult = dataUrlToFile(
          base64,
          attachment.metadata?.name,
        );
        const fileContent = await readFileContent(dataUrlToFileResult);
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
      throw new AttachmentExtractionError(
        `Unsupported attachment type: ${attachment}`,
      );
  }
}
const cacheGroup = "attachment_parser";
const isParsableDocument = (attachment) => {
  const fileFormat = getFileFormat(attachment);
  return [
    DOCUMENT_FILE_FORMAT.PPTX,
    DOCUMENT_FILE_FORMAT.DOCX,
    DOCUMENT_FILE_FORMAT.XLSX,
  ].includes(fileFormat)
    ? `-${fileFormat}-v3`
    : "";
};
const x = async (
  attachment,
  { cacheController, blobStorageController, rawPDF = false } = {},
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
            expireInSeconds: 864e4,
          })
        : await getRawText();
    return {
      rawText,
      text: AttachmentTextExtractionView(rawText, attachment),
    };
  }
  return cacheController &&
    typeof cacheController == "function" &&
    attachment.id
    ? cacheController({
        cacheKey: `attachment-${attachment.id}${isParsableDocument(attachment)}${attachment.includeFullText ? "-full-text" : ""}`,
        cacheGroup,
        fn: () =>
          extractDocumentText(attachment, {
            blobStorageController,
          }),
        expireInSeconds: 864e4,
      })
    : (cacheController ||
        console.warn(
          "parseAttachmentWithCache called without cache controller provided. Skipping cache.",
        ),
      typeof cacheController != "function" &&
        console.warn(
          "parseAttachmentWithCache called with invalid cache controller. Skipping cache.",
        ),
      attachment.id || console.warn("Attachment without id, skipping cache."),
      extractDocumentText(attachment, {
        blobStorageController,
      }));
};
const parseAttachmentTextWithCache = (
  attachment,
  { cacheController, blobStorageController } = {},
) => {
  const extractText = async () => {
    const { rawText } = await x(attachment, {
      cacheController,
      blobStorageController,
    });
    return {
      rawText,
    };
  };
  return typeof cacheController == "function" && attachment.id
    ? cacheController({
        cacheKey:
          "attachment-text-" + attachment.id + isParsableDocument(attachment),
        cacheGroup,
        fn: extractText,
        expireInSeconds: 864e4,
      })
    : extractText();
};
const AttachmentTextExtractionApi = {
  parseAttachmentTextWithCache,
  parseAttachmentWithCache: x,
};
export { AttachmentTextExtractionApi };
export { AttachmentTextExtractionView };
export { x as parseAttachmentWithCache };
