import { splitLines, estimateTokenCountMemoized } from "./TextRangeExtractor.ts";
import { v4 as uuidv4 } from "uuid";
import { extractPdfText } from "./extractPdfText.ts";
import { detectFileFormat, DOCUMENT_FILE_FORMAT } from "./FileFormatAndMimeUtilities.ts";
import { buildFileAttachment } from "./buildFileAttachment.ts";
import { buildImageAttachment } from "./buildImageAttachment.ts";

const MIME_TYPES_BY_EXTENSION: Record<string, any> = {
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

export const fileToAttachment = async (
  blob: any,
  { saveBlob }: { saveBlob: (...args: any[]) => any },
) => {
  try {
    let localBlobID;
    let fileAsDataURL;
    const attachmentID = uuidv4();
    if (saveBlob) {
      const typedBlob = new Blob([blob], {
        type: blob.type,
      });
      await saveBlob({
        id: attachmentID,
        blob: typedBlob,
      });
      localBlobID = attachmentID;
    } else {
      console.warn("DEPRECATED: Base64 conversion is deprecated, please use saveBlob instead.");
      fileAsDataURL = await readFileAsDataURL(blob);
    }
    const attachment = {
      id: attachmentID,
      includeFullText: true,
      name: blob.name,
      type: blob.type,
      size: blob.size,
      base64: fileAsDataURL,
      localBlobID,
    };
    if (["image/jpeg", "image/png", "image/gif", "image/webp"].includes(blob.type)) {
      let rect;
      try {
        rect = await new Promise<any>((resolve) => {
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
      } catch (error: any) {
        console.error("Error getting image dimensions", error);
      }
      return buildImageAttachment({
        ...attachment,
        id: uuidv4(),
        width: rect?.width,
        height: rect?.height,
      });
    }
    const detectedFormat = detectFileFormat({
      mimeType: blob.type,
      name: blob.name,
    });
    if (detectedFormat === DOCUMENT_FILE_FORMAT.PDF) {
      const pdfText = await extractPdfText(blob);
      if (pdfText.state === "success") {
        const content = pdfText.content;
        return buildFileAttachment({
          ...attachment,
          fileFormat: DOCUMENT_FILE_FORMAT.PDF,
          characters: content?.length,
          totalLines: splitLines(content).length,
          estimatedTokens: estimateTokenCountMemoized(content),
          thumbnailBase64: pdfText.thumbnailBase64,
          numPages: pdfText.numPages,
        });
      }
      return buildFileAttachment({
        ...attachment,
        fileFormat: DOCUMENT_FILE_FORMAT.PDF,
        thumbnailBase64: pdfText.thumbnailBase64,
        numPages: pdfText.numPages,
      });
    }
    if (detectedFormat === DOCUMENT_FILE_FORMAT.PPTX) {
      const { pptxToText } = await import("./pptxToText.ts");
      const slidesText = await pptxToText(await blob.arrayBuffer());
      return buildFileAttachment({
        ...attachment,
        fileFormat: detectedFormat,
        characters: slidesText.length,
        totalLines: splitLines(slidesText).length,
        estimatedTokens: estimateTokenCountMemoized(slidesText),
      });
    }
    if (detectedFormat === DOCUMENT_FILE_FORMAT.DOCX) {
      try {
        const { extractRawText } = await import("mammoth/mammoth.browser");
        const buffer = await blob.arrayBuffer();
        const rawText = await extractRawText({
          arrayBuffer: buffer,
        });
        if (rawText?.value) {
          const rawTextValue = rawText.value;
          return buildFileAttachment({
            ...attachment,
            fileFormat: DOCUMENT_FILE_FORMAT.DOCX,
            characters: rawTextValue.length,
            totalLines: splitLines(rawTextValue).length,
            estimatedTokens: estimateTokenCountMemoized(rawTextValue),
          });
        }
        throw Error();
      } catch (error: any) {
        console.error("Error on parsing .docx file", error);
        throw Error("Could not read the file.");
      }
    }
    if (detectedFormat === DOCUMENT_FILE_FORMAT.XLSX) {
      try {
        const { read, utils } = await import("xlsx");
        const buffer = await blob.arrayBuffer();
        const workbook = read(buffer);
        let workbookText = "";
        workbook.SheetNames.forEach((sheetName) => {
          const sheet = workbook.Sheets[sheetName];
          const sheetText = utils.sheet_to_txt(sheet);
          workbookText += sheetText;
        });
        return buildFileAttachment({
          ...attachment,
          fileFormat: DOCUMENT_FILE_FORMAT.XLSX,
          characters: workbookText.length,
          totalLines: splitLines(workbookText).length,
          estimatedTokens: estimateTokenCountMemoized(workbookText),
        });
      } catch (error: any) {
        console.error("Error on parsing .xlsx file", error);
        throw Error("Could not read the file.");
      }
    }
    const fileContent = await readFileContent(blob);
    if (typeof fileContent == "string")
      return buildFileAttachment({
        ...attachment,
        fileFormat: DOCUMENT_FILE_FORMAT.TEXT,
        characters: fileContent?.length,
        totalLines: splitLines(fileContent).length,
        estimatedTokens: estimateTokenCountMemoized(fileContent),
      });
    return buildFileAttachment({
      ...attachment,
      fileFormat: "unknown",
    });
  } catch (error: any) {
    console.error("Error parsing attachment", error);
    if (error.name === "QuotaExceededError")
      throw Error("Storage quota exceeded. Please free up some space.");
    throw error;
  }
};

export async function readFileContent(dataUrlToFileResult: File) {
  return new Promise<any>(
    dataUrlToFileResult.type?.startsWith("text/") ||
    OFFICE_EXTENSIONS.includes(
      dataUrlToFileResult.name.slice(dataUrlToFileResult.name.lastIndexOf(".")),
    )
      ? (resolveFile) => {
          const fileReader = new FileReader();
          fileReader.onload = function (event) {
            resolveFile(event.target!.result);
          };
          fileReader.onerror = function () {
            resolveFile(null);
          };
          fileReader.readAsText(dataUrlToFileResult);
        }
      : (resolveFile) => {
          const fileReader = new FileReader();
          fileReader.onload = function (event: any) {
            const fileContent = event.target!.result;
            try {
              const decoded = new TextDecoder("utf-8", {
                fatal: true,
              }).decode(fileContent);
              resolveFile(decoded);
            } catch (error: any) {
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

export const filesToAttachments = async (
  source: unknown[] | FileList | File[] | null,
  { saveBlob }: { saveBlob: (...args: any[]) => any },
) =>
  await Promise.all(
    Array.from(source!).map(
      async (item) =>
        await fileToAttachment(item, {
          saveBlob,
        }),
    ),
  );

export function readFileAsDataURL(blob: Blob) {
  return new Promise<any>((resolve, reject) => {
    const fileReader = new FileReader();
    fileReader.onload = function (event) {
      resolve(event.target!.result);
    };
    fileReader.onerror = function (error) {
      reject(error);
    };
    fileReader.readAsDataURL(blob);
  });
}

const OFFICE_EXTENSIONS = [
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

export const getExtensionFromMimeType = (mimeType: string) => {
  const extensionEntry = Object.entries(MIME_TYPES_BY_EXTENSION).find(
    ([, knownMimeType]) => knownMimeType === mimeType,
  );
  return extensionEntry?.[0];
};

export const arrayBufferToBase64 = (buffer: ArrayBuffer) => {
  const uint8Array = new Uint8Array(buffer);
  let binaryText = "";
  for (let index = 0; index < uint8Array.byteLength; index++)
    binaryText += String.fromCharCode(uint8Array[index]);
  return btoa(binaryText);
};

export function dataUrlToFile(text: string, metadataName: string = "") {
  const parts = text.split(";base64,");
  const partPart = parts[0].split(":")[1];
  const match = atob(parts[1]);
  const length = match.length;
  const lowerCased = partPart.split(";")[0].trim().toLowerCase();
  const extensionFromMimeType = getExtensionFromMimeType(lowerCased) || lowerCased.split("/")[1];
  const fileName = `${metadataName || uuidv4()}.${extensionFromMimeType}`;
  const uint8Array = new Uint8Array(length);
  for (let index = 0; index < length; ++index) uint8Array[index] = match.charCodeAt(index);
  return new File([uint8Array], fileName, {
    type: partPart,
  });
}

function getBase64Text(plainText: string) {
  const encoded = new TextEncoder().encode(plainText);
  let binaryText = "";
  for (const item of encoded) binaryText += String.fromCharCode(item);
  return btoa(binaryText);
}

export const textToBase64 = (thoughtSignature: string, mimeType = "text/plain") => {
  if (!thoughtSignature) throw Error("No text provided for base64 conversion");
  const base64Text = getBase64Text(thoughtSignature);
  return `data:${mimeType};base64,${base64Text}`;
};

export const getMimeTypeFromExtension = (filename: string) =>
  MIME_TYPES_BY_EXTENSION[(filename || "").split(".").pop()?.toLowerCase()!] ||
  "application/octet-stream";
