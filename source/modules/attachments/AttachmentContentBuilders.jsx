import {
  splitLines,
  estimateTokenCountMemoized,
} from "./TextRangeExtractor.jsx";
import { v4 as uuidv4 } from "uuid";
import { extractPdfText } from "./PdfTextExtraction.jsx";
import {
  detectFileFormat,
  DOCUMENT_FILE_FORMAT,
} from "./FileFormatAndMimeUtilities.jsx";
const MIME_TYPES_BY_EXTENSION = {
  pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  csv: "text/csv",
  txt: "text/plain",
  json: "application/json",
  pdf: "application/pdf",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  webp: "image/webp",
  svg: "image/svg+xml",
  html: "text/html",
  xml: "application/xml",
  zip: "application/zip",
  mp3: "audio/mpeg",
  mp4: "video/mp4",
  wav: "audio/wav",
};
import { buildFileAttachment } from "./AttachmentContentBuildersParts/buildFileAttachment.jsx";
import { buildImageAttachment } from "./AttachmentContentBuildersParts/buildImageAttachment.jsx";
const fileToAttachment = async (blob, { saveBlob }) => {
  try {
    let uuidv4Result2;
    let fileAsDataURL;
    const uuidv4Result = uuidv4();
    if (saveBlob) {
      const blob2 = new Blob([blob], {
        type: blob.type,
      });
      await saveBlob({
        id: uuidv4Result,
        blob: blob2,
      });
      uuidv4Result2 = uuidv4Result;
    } else {
      console.warn(
        "DEPRECATED: Base64 conversion is deprecated, please use saveBlob instead.",
      );
      fileAsDataURL = await readFileAsDataURL(blob);
    }
    const options = {
      id: uuidv4Result,
      includeFullText: true,
      name: blob.name,
      type: blob.type,
      size: blob.size,
      base64: fileAsDataURL,
      localBlobID: uuidv4Result2,
    };
    if (
      ["image/jpeg", "image/png", "image/gif", "image/webp"].includes(blob.type)
    ) {
      let rect;
      try {
        rect = await new Promise((resolve) => {
          const image = new Image();
          const objectUrl = URL.createObjectURL(blob);
          image.onload = () => {
            URL.revokeObjectURL(objectUrl);
            resolve({
              width: image.naturalWidth,
              height: image.naturalHeight,
            });
          };
          image.onerror = () => {
            URL.revokeObjectURL(objectUrl);
            resolve({
              width: null,
              height: null,
            });
          };
          image.src = objectUrl;
        });
      } catch (error) {
        console.error("Error getting image dimensions", error);
      }
      return buildImageAttachment({
        ...options,
        id: uuidv4(),
        width: rect?.width,
        height: rect?.height,
      });
    }
    const detectFileFormatResult = detectFileFormat({
      mimeType: blob.type,
      name: blob.name,
    });
    if (detectFileFormatResult === DOCUMENT_FILE_FORMAT.PDF) {
      const pdfText = await extractPdfText(blob);
      if (pdfText.state === "success") {
        const content = pdfText.content;
        return buildFileAttachment({
          ...options,
          fileFormat: DOCUMENT_FILE_FORMAT.PDF,
          characters: content?.length,
          totalLines: splitLines(content).length,
          estimatedTokens: estimateTokenCountMemoized(content),
          thumbnailBase64: pdfText.thumbnailBase64,
          numPages: pdfText.numPages,
        });
      }
      return buildFileAttachment({
        ...options,
        fileFormat: DOCUMENT_FILE_FORMAT.PDF,
        thumbnailBase64: pdfText.thumbnailBase64,
        numPages: pdfText.numPages,
      });
    }
    if (detectFileFormatResult === DOCUMENT_FILE_FORMAT.PPTX) {
      const { pptxToText } = await import("../PowerPoint.js");
      const list = await pptxToText(await blob.arrayBuffer());
      return buildFileAttachment({
        ...options,
        fileFormat: detectFileFormatResult,
        characters: list.length,
        totalLines: splitLines(list).length,
        estimatedTokens: estimateTokenCountMemoized(list),
      });
    }
    if (detectFileFormatResult === DOCUMENT_FILE_FORMAT.DOCX) {
      try {
        const { extractRawText } = await import("mammoth/mammoth.browser");
        const buffer = await blob.arrayBuffer();
        const rawText = await extractRawText({
          arrayBuffer: buffer,
        });
        if (rawText?.value) {
          const rawTextValue = rawText.value;
          return buildFileAttachment({
            ...options,
            fileFormat: DOCUMENT_FILE_FORMAT.DOCX,
            characters: rawTextValue.length,
            totalLines: splitLines(rawTextValue).length,
            estimatedTokens: estimateTokenCountMemoized(rawTextValue),
          });
        }
        throw Error();
      } catch (error) {
        console.error("Error on parsing .docx file", error);
        throw Error("Could not read the file.");
      }
    }
    if (detectFileFormatResult === DOCUMENT_FILE_FORMAT.XLSX) {
      try {
        const { read, utils } = await import("xlsx");
        const buffer = await blob.arrayBuffer();
        const readResult = read(buffer);
        let list = "";
        readResult.SheetNames.forEach((SheetName) => {
          const sheet = readResult.Sheets[SheetName];
          const sheetText = utils.sheet_to_txt(sheet);
          list += sheetText;
        });
        return buildFileAttachment({
          ...options,
          fileFormat: DOCUMENT_FILE_FORMAT.XLSX,
          characters: list.length,
          totalLines: splitLines(list).length,
          estimatedTokens: estimateTokenCountMemoized(list),
        });
      } catch (error) {
        console.error("Error on parsing .xlsx file", error);
        throw Error("Could not read the file.");
      }
    }
    const fileContent = await readFileContent(blob);
    if (typeof fileContent == "string")
      return buildFileAttachment({
        ...options,
        fileFormat: DOCUMENT_FILE_FORMAT.TEXT,
        characters: fileContent?.length,
        totalLines: splitLines(fileContent).length,
        estimatedTokens: estimateTokenCountMemoized(fileContent),
      });
    return buildFileAttachment({
      ...options,
      fileFormat: "unknown",
    });
  } catch (error) {
    console.error("Error parsing attachment", error);
    if (error.name === "QuotaExceededError")
      throw Error("Storage quota exceeded. Please free up some space.");
    throw error;
  }
};
async function readFileContent(dataUrlToFileResult) {
  return new Promise(
    dataUrlToFileResult.type?.startsWith("text/") ||
    items.includes(
      dataUrlToFileResult.name.slice(dataUrlToFileResult.name.lastIndexOf(".")),
    )
      ? (resolveFile) => {
          const fileReader = new FileReader();
          fileReader.onload = function (event) {
            resolveFile(event.target.result);
          };
          fileReader.onerror = function () {
            resolveFile(null);
          };
          fileReader.readAsText(dataUrlToFileResult);
        }
      : (resolveFile) => {
          const fileReader = new FileReader();
          fileReader.onload = function (event) {
            const targetResult = event.target.result;
            try {
              const decoded = new TextDecoder("utf-8", {
                fatal: true,
              }).decode(targetResult);
              resolveFile(decoded);
            } catch (error) {
              console.error(error);
              resolveFile(null);
            }
          };
          fileReader.onerror = function () {
            resolveFile(null);
          };
          fileReader.readAsArrayBuffer(dataUrlToFileResult);
        },
  );
}
const filesToAttachments = async (source, { saveBlob }) =>
  await Promise.all(
    Array.from(source).map(
      async (item) =>
        await fileToAttachment(item, {
          saveBlob,
        }),
    ),
  );
function readFileAsDataURL(blob) {
  return new Promise((resolve, reject) => {
    const fileReader = new FileReader();
    fileReader.onload = function (event) {
      resolve(event.target.result);
    };
    fileReader.onerror = function (error) {
      reject(error);
    };
    fileReader.readAsDataURL(blob);
  });
}
const items = [
  ".docx",
  ".csv",
  ".md",
  ".txt",
  ".json",
  ".html",
  ".htm",
  ".jpg",
  ".jpeg",
  ".png",
  ".gif",
  ".webp",
  ".xlsx",
  ".bas",
  ".cls",
  ".frm",
];
const getExtensionFromMimeType = (mimeType) => {
  const found = Object.entries(MIME_TYPES_BY_EXTENSION).find(
    ([, knownMimeType]) => knownMimeType === mimeType,
  );
  return found?.[0];
};
const arrayBufferToBase64 = (buffer) => {
  const uint8Array = new Uint8Array(buffer);
  let text = "";
  for (let index = 0; index < uint8Array.byteLength; index++)
    text += String.fromCharCode(uint8Array[index]);
  return btoa(text);
};
function dataUrlToFile(text, metadataName = "") {
  const parts = text.split(";base64,");
  const partPart = parts[0].split(":")[1];
  const match = atob(parts[1]);
  const length = match.length;
  const lowerCased = partPart.split(";")[0].trim().toLowerCase();
  const extensionFromMimeType =
    getExtensionFromMimeType(lowerCased) || lowerCased.split("/")[1];
  const fileName = `${metadataName || uuidv4()}.${extensionFromMimeType}`;
  const uint8Array = new Uint8Array(length);
  for (let index = 0; index < length; ++index)
    uint8Array[index] = match.charCodeAt(index);
  return new File([uint8Array], fileName, {
    type: partPart,
  });
}
const textToBase64 = (thoughtSignature, mimeType = "text/plain") => {
  if (!thoughtSignature) throw Error("No text provided for base64 conversion");
  const base64Text = (function (plainText) {
    const encoded = new TextEncoder().encode(plainText);
    let text = "";
    for (const item of encoded) text += String.fromCharCode(item);
    return btoa(text);
  })(thoughtSignature);
  return `data:${mimeType};base64,${base64Text}`;
};
const getMimeTypeFromExtension = (filename) =>
  MIME_TYPES_BY_EXTENSION[(filename || "").split(".").pop()?.toLowerCase()] ||
  "application/octet-stream";
export {
  dataUrlToFile,
  filesToAttachments,
  readFileAsDataURL,
  getExtensionFromMimeType,
  textToBase64,
  buildImageAttachment as handleNameType2,
  buildFileAttachment as handleNameType,
  readFileContent,
  fileToAttachment,
  getMimeTypeFromExtension,
  arrayBufferToBase64,
};
