import { DOCUMENT_FILE_FORMAT, getFileFormatFromMimeType } from "./FileFormatAndMimeUtilities.ts";

export const ATTACHMENT_FORMAT = Object.freeze({
  TEXT: DOCUMENT_FILE_FORMAT.TEXT,
  PDF: DOCUMENT_FILE_FORMAT.PDF,
  DOCX: DOCUMENT_FILE_FORMAT.DOCX,
  XLSX: DOCUMENT_FILE_FORMAT.XLSX,
  IMAGE: "image",
  BINARY: "binary",
});

export const getAttachmentFormatFromMime = (text: string) =>
  (typeof text == "string" ? text.toLowerCase() : "").startsWith("image/")
    ? ATTACHMENT_FORMAT.IMAGE
    : getFileFormatFromMimeType(text) || ATTACHMENT_FORMAT.BINARY;
