import { splitLines } from "./TextRangeExtractor.jsx";
import { UuidUtilitiesApi as UuidUtilitiesApiImport } from "../state/UuidUtilities.jsx";
import { uuidv4 } from "../state/UuidUtilities.jsx";
import { estimateTokenCountMemoized } from "./TextRangeExtractor.jsx";
import { extractPdfText } from "./PdfTextExtraction.jsx";
import {
  detectFileFormat,
  DOCUMENT_FILE_FORMAT,
} from "./FileFormatAndMimeUtilities.jsx";
let AttachmentContentBuildersApi;
var UuidUtilitiesApi = UuidUtilitiesApiImport;
let record = {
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
import { handleNameType } from "./AttachmentContentBuildersParts/handleNameType.jsx";
import { handleNameType2 } from "./AttachmentContentBuildersParts/handleNameType2.jsx";
let fileToAttachment = async (blob, { saveBlob }) => {
  try {
    let value2,
      value3,
      uuidv4Result = uuidv4();
    if (saveBlob) {
      let blob2 = new Blob([blob], {
        type: blob.type,
      });
      await saveBlob({
        id: uuidv4Result,
        blob: blob2,
      });
      value2 = uuidv4Result;
    } else {
      console.warn(
        "DEPRECATED: Base64 conversion is deprecated, please use saveBlob instead.",
      );
      value3 = await readFileAsDataURL(blob);
    }
    let options = {
      id: uuidv4Result,
      includeFullText: true,
      name: blob.name,
      type: blob.type,
      size: blob.size,
      base64: value3,
      localBlobID: value2,
    };
    if (
      ["image/jpeg", "image/png", "image/gif", "image/webp"].includes(blob.type)
    ) {
      let value;
      try {
        value = await new Promise((resolve) => {
          let image = new Image(),
            objectUrl = URL.createObjectURL(blob);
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
      return handleNameType2({
        ...options,
        id: uuidv4(),
        width: value?.width,
        height: value?.height,
      });
    }
    let detectFileFormatResult = detectFileFormat({
      mimeType: blob.type,
      name: blob.name,
    });
    if (detectFileFormatResult === DOCUMENT_FILE_FORMAT.PDF) {
      let pdfText = await extractPdfText(blob);
      if ("success" === pdfText.state) {
        let content = pdfText.content;
        return handleNameType({
          ...options,
          fileFormat: DOCUMENT_FILE_FORMAT.PDF,
          characters: content?.length,
          totalLines: splitLines(content).length,
          estimatedTokens: estimateTokenCountMemoized(content),
          thumbnailBase64: pdfText.thumbnailBase64,
          numPages: pdfText.numPages,
        });
      }
      return handleNameType({
        ...options,
        fileFormat: DOCUMENT_FILE_FORMAT.PDF,
        thumbnailBase64: pdfText.thumbnailBase64,
        numPages: pdfText.numPages,
      });
    }
    if (detectFileFormatResult === DOCUMENT_FILE_FORMAT.PPTX) {
      let { pptxToText } = await import("../PowerPoint.js"),
        list = await pptxToText(await blob.arrayBuffer());
      return handleNameType({
        ...options,
        fileFormat: detectFileFormatResult,
        characters: list.length,
        totalLines: splitLines(list).length,
        estimatedTokens: estimateTokenCountMemoized(list),
      });
    }
    if (detectFileFormatResult === DOCUMENT_FILE_FORMAT.DOCX)
      try {
        let { extractRawText } = await import("mammoth/mammoth.browser"),
          buffer = await blob.arrayBuffer(),
          rawText = await extractRawText({
            arrayBuffer: buffer,
          });
        if (rawText?.value) {
          let value = rawText.value;
          return handleNameType({
            ...options,
            fileFormat: DOCUMENT_FILE_FORMAT.DOCX,
            characters: value.length,
            totalLines: splitLines(value).length,
            estimatedTokens: estimateTokenCountMemoized(value),
          });
        }
        throw Error();
      } catch (error) {
        console.error("Error on parsing .docx file", error);
        throw Error("Could not read the file.");
      }
    if (detectFileFormatResult === DOCUMENT_FILE_FORMAT.XLSX)
      try {
        let { read, utils } = await import("xlsx"),
          buffer = await blob.arrayBuffer(),
          readResult = read(buffer),
          list = "";
        readResult.SheetNames.forEach((SheetName) => {
          let value = readResult.Sheets[SheetName],
            value4 = utils.sheet_to_txt(value);
          list += value4;
        });
        return handleNameType({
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
    let fileContent = await readFileContent(blob);
    if ("string" == typeof fileContent)
      return handleNameType({
        ...options,
        fileFormat: DOCUMENT_FILE_FORMAT.TEXT,
        characters: fileContent?.length,
        totalLines: splitLines(fileContent).length,
        estimatedTokens: estimateTokenCountMemoized(fileContent),
      });
    return handleNameType({
      ...options,
      fileFormat: "unknown",
    });
  } catch (error) {
    console.error("Error parsing attachment", error);
    if ("QuotaExceededError" === error.name)
      throw Error("Storage quota exceeded. Please free up some space.");
    throw error;
  }
};
async function readFileContent(value) {
  return new Promise(
    value.type?.startsWith("text/") ||
    items.includes(value.name.slice(value.name.lastIndexOf(".")))
      ? (callback) => {
          let fileReader = new FileReader();
          fileReader.onload = function (event) {
            callback(event.target.result);
          };
          fileReader.onerror = function () {
            callback(null);
          };
          fileReader.readAsText(value);
        }
      : (callback) => {
          let fileReader = new FileReader();
          fileReader.onload = function (event) {
            let result = event.target.result;
            try {
              let decoded = new TextDecoder("utf-8", {
                fatal: true,
              }).decode(result);
              callback(decoded);
            } catch (error) {
              console.error(error);
              callback(null);
            }
          };
          fileReader.onerror = function () {
            callback(null);
          };
          fileReader.readAsArrayBuffer(value);
        },
  );
}
let filesToAttachments = async (source, { saveBlob }) =>
  await Promise.all(
    Array.from(source).map(
      async (item) =>
        await fileToAttachment(item, {
          saveBlob,
        }),
    ),
  );
function readFileAsDataURL(value) {
  return new Promise((resolve, reject) => {
    var fileReader = new FileReader();
    fileReader.onload = function (event) {
      resolve(event.target.result);
    };
    fileReader.onerror = function (value2) {
      reject(value2);
    };
    fileReader.readAsDataURL(value);
  });
}
let items = [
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
let getExtensionFromMimeType = (value) => {
  let found = Object.entries(record).find(([, value2]) => value2 === value);
  return found?.[0];
};
const arrayBufferToBase64 = (value) => {
  let uint8Array = new Uint8Array(value),
    text = "";
  for (let index = 0; index < uint8Array.byteLength; index++)
    text += String.fromCharCode(uint8Array[index]);
  return btoa(text);
};
function dataUrlToFile(text, value = "") {
  let parts = text.split(";base64,"),
    text2 = parts[0].split(":")[1],
    text3 = atob(parts[1]),
    length = text3.length,
    lowerCased = text2.split(";")[0].trim().toLowerCase(),
    extensionFromMimeType =
      getExtensionFromMimeType(lowerCased) || lowerCased.split("/")[1],
    text4 = `${value || uuidv4()}.${extensionFromMimeType}`,
    uint8Array = new Uint8Array(length);
  for (let index = 0; index < length; ++index)
    uint8Array[index] = text3.charCodeAt(index);
  return new File([uint8Array], text4, {
    type: text2,
  });
}
const textToBase64 = (value, value2 = "text/plain") => {
  if (!value) throw Error("No text provided for base64 conversion");
  let value3 = (function (value4) {
    let encoded = new TextEncoder().encode(value4),
      text = "";
    for (let item of encoded) text += String.fromCharCode(item);
    return btoa(text);
  })(value);
  return `data:${value2};base64,${value3}`;
};
const getMimeTypeFromExtension = (value) =>
  record[(value || "").split(".").pop()?.toLowerCase()] ||
  "application/octet-stream";
AttachmentContentBuildersApi = {
  l: arrayBufferToBase64,
  F: dataUrlToFile,
  L: readFileAsDataURL,
  e: textToBase64,
  o: handleNameType,
  r: handleNameType2,
  U: getExtensionFromMimeType,
  C: getMimeTypeFromExtension,
  i: fileToAttachment,
  E: readFileContent,
  D: filesToAttachments,
};
export { AttachmentContentBuildersApi };
export { UuidUtilitiesApi };
export {
  dataUrlToFile,
  filesToAttachments,
  readFileAsDataURL,
  getExtensionFromMimeType,
  textToBase64,
  handleNameType2,
  handleNameType,
  readFileContent,
  fileToAttachment,
  getMimeTypeFromExtension,
  arrayBufferToBase64,
};
