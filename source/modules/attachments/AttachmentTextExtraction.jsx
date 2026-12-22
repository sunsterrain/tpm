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
let AttachmentTextExtractionApi;
let set = new Set([
    DOCUMENT_FILE_FORMAT.PPTX,
    DOCUMENT_FILE_FORMAT.DOCX,
    DOCUMENT_FILE_FORMAT.XLSX,
  ]),
  AttachmentTextExtractionView = (
    props,
    {
      metadata,
      id: id,
      range,
      command,
      includeLineNumbers = false,
      includeFullText = false,
    } = {},
  ) => {
    let text = set.has(
        getFileFormat({
          metadata,
        }),
      )
        ? "Text extraction only. Use other available tools to inspect the original file for images, charts, or layout."
        : null,
      textRange = extractTextRange({
        text: String(props ?? ""),
        ...range,
        ...(includeFullText && {
          maxLines: 1 / 0,
          maxCharacters: 1 / 0,
        }),
        numbered: includeLineNumbers,
      }),
      value = textRange.lines[0],
      entry = textRange.lines.at(-1),
      joined = Object.entries({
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
        ...(value && {
          startLine: value.lineNumber,
          startColumn: value.startColumn || 1,
          endLine: entry.lineNumber,
          endColumn: (entry.startColumn || 1) + entry.text.length,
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
          ([value2, value3]) =>
            `${value2}="${String(value3).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;")}"`,
        )
        .join(" "),
      joined2 = textRange.lines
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
async function callback(value, { blobStorageController, rawPDF = false } = {}) {
  let base64 = value.metadata?.base64;
  if (value.metadata?.localBlobID) {
    if (!blobStorageController)
      throw new AttachmentExtractionError(
        "Blob file found but blobStorageController is not provided",
      );
    if (
      !(base64 = await blobStorageController.getBlobBase64(
        value.metadata.localBlobID,
        {
          metadata: value.metadata,
        },
      ))
    )
      throw new AttachmentExtractionError(
        `Unable to access the attachment "${value.metadata.name || ""}". Please try again or check your attachments.`,
      );
  }
  switch (value.type) {
    case "tm_image_file":
      value.sync?.url && (base64 = await fetchResourceBlob(value.sync?.url));
      return {
        base64: base64,
      };
    case "tm_text_file": {
      let text = value.text;
      if (!text && value.sync?.url)
        try {
          text = await fetchPresignedText(value.sync.url);
        } catch (error) {
          console.error("error fetching attachment", error);
          throw new AttachmentExtractionError(
            `Unable to access the attachment "${value.metadata?.name || value.sync.url}", it may have been deleted or became unaccessible. Please try again or remove the attachments to continue the chat.`,
          );
        }
      return {
        text: AttachmentTextExtractionView(text, value),
        rawText: text,
      };
    }
    case "tm_blob_file": {
      if (!base64 && value.sync?.url)
        try {
          base64 = await fetchResourceBlob(value.sync?.url);
        } catch (error) {
          console.error("error fetching attachment", error);
          throw new AttachmentExtractionError(
            `Unable to retrieve the attachment "${value.metadata?.name || value.sync.url}". Please try again or check your attachments.`,
          );
        }
      let fileFormat = getFileFormat(value);
      if (fileFormat === DOCUMENT_FILE_FORMAT.PPTX) {
        let { pptxToText } = await import("../PowerPoint.js"),
          props = await pptxToText(
            await dataUrlToFile(base64, value.metadata?.name).arrayBuffer(),
          );
        return {
          text: AttachmentTextExtractionView(props, value),
          rawText: props,
          base64: base64,
        };
      }
      if (fileFormat === DOCUMENT_FILE_FORMAT.PDF) {
        if (rawPDF)
          return {
            base64: base64,
          };
        let pdfText = await extractPdfText(
            dataUrlToFile(base64, value.metadata?.name),
          ),
          props = "";
        return {
          ...((props =
            pdfText.state === "success"
              ? pdfText.content
              : "[Could not read PDF text content]")
            ? {
                text: AttachmentTextExtractionView(props, value),
                rawText: props,
              }
            : {}),
          base64: base64,
        };
      }
      if (fileFormat === DOCUMENT_FILE_FORMAT.XLSX) {
        let { read, utils } = await import("xlsx"),
          dataUrlToFileResult = dataUrlToFile(base64, value.metadata?.name),
          readResult = read(await dataUrlToFileResult.arrayBuffer()),
          props = "";
        readResult.SheetNames.forEach((SheetName) => {
          let value2 = readResult.Sheets[SheetName],
            value3 = utils.sheet_to_txt(value2);
          props += value3;
        });
        return {
          text: AttachmentTextExtractionView(props, value),
          rawText: props,
          base64: base64,
        };
      }
      if (fileFormat === DOCUMENT_FILE_FORMAT.DOCX) {
        let { extractRawText } = await import("mammoth/mammoth.browser"),
          buffer = await dataUrlToFile(
            base64,
            value.metadata?.name,
          ).arrayBuffer(),
          rawText = await extractRawText({
            arrayBuffer: buffer,
          });
        if (rawText?.value)
          return {
            text: AttachmentTextExtractionView(rawText.value, value),
            rawText: rawText.value,
            base64: base64,
          };
        throw new AttachmentExtractionError("Could not read the file.");
      }
      if (fileFormat === DOCUMENT_FILE_FORMAT.TEXT) {
        let dataUrlToFileResult = dataUrlToFile(base64, value.metadata?.name),
          fileContent = await readFileContent(dataUrlToFileResult);
        if (typeof fileContent == "string")
          return {
            text: AttachmentTextExtractionView(fileContent, value),
            rawText: fileContent,
            base64: base64,
          };
        throw new AttachmentExtractionError("Could not read the file.");
      }
      return {
        base64: base64,
      };
    }
    default:
      throw new AttachmentExtractionError(
        `Unsupported attachment type: ${value}`,
      );
  }
}
let text2 = "attachment_parser",
  callback2 = (value) => {
    let fileFormat = getFileFormat(value);
    return [
      DOCUMENT_FILE_FORMAT.PPTX,
      DOCUMENT_FILE_FORMAT.DOCX,
      DOCUMENT_FILE_FORMAT.XLSX,
    ].includes(fileFormat)
      ? `-${fileFormat}-v3`
      : "";
  },
  x = async (
    value,
    { cacheController, blobStorageController, rawPDF = false } = {},
  ) => {
    if (
      value.type === "tm_blob_file" &&
      getFileFormat(value) === DOCUMENT_FILE_FORMAT.PDF
    ) {
      if (rawPDF)
        return callback(value, {
          blobStorageController,
          rawPDF,
        });
      let callback3 = async () => {
          let { rawText } = await callback(value, {
            blobStorageController,
          });
          return rawText || "";
        },
        props =
          typeof cacheController == "function" && value.id
            ? await cacheController({
                cacheKey: `attachment-pdf-text-${value.id}`,
                cacheGroup: text2,
                fn: callback3,
                expireInSeconds: 864e4,
              })
            : await callback3();
      return {
        rawText: props,
        text: AttachmentTextExtractionView(props, value),
      };
    }
    return cacheController && typeof cacheController == "function" && value.id
      ? cacheController({
          cacheKey: `attachment-${value.id}${callback2(value)}${value.includeFullText ? "-full-text" : ""}`,
          cacheGroup: text2,
          fn: () =>
            callback(value, {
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
        value.id || console.warn("Attachment without id, skipping cache."),
        callback(value, {
          blobStorageController,
        }));
  };
const parseAttachmentTextWithCache = (
  value,
  { cacheController, blobStorageController } = {},
) => {
  let callback3 = async () => {
    let { rawText } = await x(value, {
      cacheController,
      blobStorageController,
    });
    return {
      rawText,
    };
  };
  return typeof cacheController == "function" && value.id
    ? cacheController({
        cacheKey: "attachment-text-" + value.id + callback2(value),
        cacheGroup: text2,
        fn: callback3,
        expireInSeconds: 864e4,
      })
    : callback3();
};
AttachmentTextExtractionApi = {
  parseAttachmentTextWithCache,
  parseAttachmentWithCache: x,
};
export { AttachmentTextExtractionApi };
export { AttachmentTextExtractionView };
export { x as parseAttachmentWithCache };
