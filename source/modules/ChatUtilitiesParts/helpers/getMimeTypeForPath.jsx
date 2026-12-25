const MIME_TYPES_BY_EXTENSION = {
  md: "text/markdown",
  py: "text/x-python",
  txt: "text/plain",
  json: "application/json",
  yaml: "application/yaml",
  yml: "application/yaml",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  webp: "image/webp",
  svg: "image/svg+xml",
  pdf: "application/pdf",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  xml: "text/xml",
  html: "text/html",
  htm: "text/html",
  css: "text/css",
  js: "application/javascript",
  ts: "application/typescript",
  sh: "application/x-shellscript",
};
export const getMimeTypeForPath = (filePath) =>
  MIME_TYPES_BY_EXTENSION[
    String(filePath || "")
      .toLowerCase()
      .split(".")
      .pop()
  ] || "application/octet-stream";
