const options = {
  js: "javascript",
  mjs: "javascript",
  cjs: "javascript",
  jsx: "jsx",
  ts: "typescript",
  mts: "typescript",
  cts: "typescript",
  tsx: "tsx",
  json: "json",
  jsonc: "json",
  py: "python",
  rb: "ruby",
  php: "php",
  java: "java",
  kt: "kotlin",
  kts: "kotlin",
  scala: "scala",
  groovy: "groovy",
  go: "go",
  rs: "rust",
  swift: "swift",
  m: "objectivec",
  c: "c",
  h: "c",
  cc: "cpp",
  cpp: "cpp",
  cxx: "cpp",
  hpp: "cpp",
  cs: "csharp",
  vb: "vbnet",
  bas: "visual-basic",
  cls: "visual-basic",
  frm: "visual-basic",
  dart: "dart",
  lua: "lua",
  pl: "perl",
  r: "r",
  jl: "julia",
  hs: "haskell",
  ex: "elixir",
  exs: "elixir",
  clj: "clojure",
  sh: "bash",
  bash: "bash",
  zsh: "bash",
  ps1: "powershell",
  bat: "batch",
  cmd: "batch",
  sql: "sql",
  graphql: "graphql",
  gql: "graphql",
  proto: "protobuf",
  css: "css",
  scss: "scss",
  less: "less",
  html: "markup",
  htm: "markup",
  xml: "markup",
  svg: "markup",
  yaml: "yaml",
  yml: "yaml",
  toml: "toml",
  ini: "ini",
  diff: "diff",
  patch: "diff",
  tex: "latex",
};
const hasCodeExtension2 = (fileExtension) => options[fileExtension] || null;
const DOCUMENT_FILE_FORMAT = Object.freeze({
  TEXT: "text",
  PDF: "pdf",
  DOCX: "docx",
  XLSX: "xlsx",
  PPTX: "pptx",
});
const items = ["text/"];
const set = new Set([
  "application/json",
  "application/yaml",
  "application/x-yaml",
  "application/x-python",
  "application/javascript",
  "application/x-shellscript",
  "application/sql",
  "image/svg+xml",
]);
const DOCUMENT_FORMATS = [
  {
    fileFormat: DOCUMENT_FILE_FORMAT.PPTX,
    mimeTypes: new Set([
      "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    ]),
    extensions: new Set(["pptx"]),
  },
  {
    fileFormat: DOCUMENT_FILE_FORMAT.PDF,
    mimeTypes: new Set(["application/pdf"]),
    extensions: new Set(["pdf"]),
  },
  {
    fileFormat: DOCUMENT_FILE_FORMAT.DOCX,
    mimeTypes: new Set([
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ]),
    extensions: new Set(["docx"]),
  },
  {
    fileFormat: DOCUMENT_FILE_FORMAT.XLSX,
    mimeTypes: new Set([
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "application/vnd.ms-excel",
      "application/vnd.ms-excel.sheet.macroenabled.12",
      "application/vnd.ms-excel.sheet.binary.macroenabled.12",
    ]),
    extensions: new Set(["xlsx", "xlsm", "xlsb", "xls"]),
  },
  {
    fileFormat: DOCUMENT_FILE_FORMAT.TEXT,
    matchMime: (text) =>
      items.some((item) => text.startsWith(item)) || set.has(text),
    extensions: new Set([
      "txt",
      "md",
      "markdown",
      "csv",
      "tsv",
      "json",
      "log",
      "svg",
    ]),
  },
];
const toLowerCaseText = (text) =>
  typeof text == "string" ? text.toLowerCase() : "";
const getFileFormatFromMimeType = (text) => {
  const toLowerCaseTextResult = toLowerCaseText(text);
  if (!toLowerCaseTextResult) return null;
  for (const item of DOCUMENT_FORMATS) {
    if (
      item.mimeTypes?.has(toLowerCaseTextResult) ||
      item.matchMime?.(toLowerCaseTextResult)
    )
      return item.fileFormat;
  }
  return null;
};
const getFileExtension = (text) =>
  (typeof text == "string"
    ? text.match(/\.([a-z0-9]{1,12})$/i)?.[1]?.toLowerCase()
    : null) || null;
const detectFileFormat = ({ mimeType, name }) => {
  const fileFormatFromMimeType = getFileFormatFromMimeType(mimeType);
  if (fileFormatFromMimeType) return fileFormatFromMimeType;
  const fileExtension = getFileExtension(name);
  return (
    DOCUMENT_FORMATS.find((item) => item.extensions?.has(fileExtension))
      ?.fileFormat || null
  );
};
const getFileFormat = (attachment) => {
  const { fileFormat, type, name } = attachment.metadata || {};
  return Object.values(DOCUMENT_FILE_FORMAT).includes(fileFormat) &&
    fileFormat !== DOCUMENT_FILE_FORMAT.TEXT
    ? fileFormat
    : detectFileFormat({
        mimeType: type,
        name,
      }) || fileFormat;
};
const FILE_FORMAT = Object.freeze({
  PDF: "pdf",
  DOCX: "docx",
  PPTX: "pptx",
  SPREADSHEET: "spreadsheet",
  MARKDOWN: "markdown",
  HTML: "html",
  CODE: "code",
  TEXT: "text",
  AUDIO: "audio",
  VIDEO: "video",
});
const FILE_FORMAT_BY_DOCUMENT_FORMAT = {
  [DOCUMENT_FILE_FORMAT.PDF]: FILE_FORMAT.PDF,
  [DOCUMENT_FILE_FORMAT.DOCX]: FILE_FORMAT.DOCX,
  [DOCUMENT_FILE_FORMAT.PPTX]: FILE_FORMAT.PPTX,
  [DOCUMENT_FILE_FORMAT.XLSX]: FILE_FORMAT.SPREADSHEET,
};
const TABLE_EXTENSIONS = new Set(["csv", "tsv"]);
const TABLE_MIME_TYPES = new Set(["text/csv", "text/tab-separated-values"]);
const MARKDOWN_EXTENSIONS = new Set(["md", "markdown"]);
const MARKDOWN_MIME_TYPES = new Set(["text/markdown", "text/x-markdown"]);
const HTML_EXTENSIONS = new Set(["html", "htm", "svg"]);
const HTML_MIME_TYPES = new Set(["text/html", "image/svg+xml"]);
const AUDIO_EXTENSIONS = new Set([
  "mp3",
  "wav",
  "m4a",
  "aac",
  "ogg",
  "oga",
  "opus",
  "flac",
  "weba",
]);
const VIDEO_EXTENSIONS = new Set(["mp4", "m4v", "webm", "mov", "ogv"]);
const IMAGE_EXTENSIONS = new Set(["png", "jpg", "jpeg", "gif", "webp", "avif"]);
const IMAGE_MIME_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/gif",
  "image/webp",
  "image/avif",
]);
const hasCodeExtension = (attachment) =>
  hasCodeExtension2(getFileExtension(attachment.metadata?.name));
const classifyPreviewFormat = (attachment) => {
  const fileFormat = getFileFormat(attachment);
  const { type, name } = attachment.metadata || {};
  const fileFormatHints = {
    extension: getFileExtension(name),
    mimeType: toLowerCaseText(type),
  };
  return attachment.type === "tm_text_file" ||
    fileFormat === DOCUMENT_FILE_FORMAT.TEXT
    ? (({ extension, mimeType }) =>
        TABLE_EXTENSIONS.has(extension) || TABLE_MIME_TYPES.has(mimeType)
          ? FILE_FORMAT.SPREADSHEET
          : MARKDOWN_EXTENSIONS.has(extension) ||
              MARKDOWN_MIME_TYPES.has(mimeType)
            ? FILE_FORMAT.MARKDOWN
            : HTML_EXTENSIONS.has(extension) || HTML_MIME_TYPES.has(mimeType)
              ? FILE_FORMAT.HTML
              : hasCodeExtension2(extension)
                ? FILE_FORMAT.CODE
                : FILE_FORMAT.TEXT)(fileFormatHints)
    : FILE_FORMAT_BY_DOCUMENT_FORMAT[fileFormat] ||
        (({ extension, mimeType }) =>
          mimeType.startsWith("audio/")
            ? FILE_FORMAT.AUDIO
            : mimeType.startsWith("video/")
              ? FILE_FORMAT.VIDEO
              : mimeType && mimeType !== "application/octet-stream"
                ? null
                : AUDIO_EXTENSIONS.has(extension)
                  ? FILE_FORMAT.AUDIO
                  : VIDEO_EXTENSIONS.has(extension)
                    ? FILE_FORMAT.VIDEO
                    : null)(fileFormatHints) ||
        null;
};
const getFileTypeLabel = (attachment) => {
  const fileFormat = getFileFormat(attachment);
  const fileExtension =
    getFileExtension(attachment.metadata?.name) ||
    (fileFormat && fileFormat !== "unknown" ? fileFormat : null);
  return fileExtension?.toUpperCase() || null;
};
const isImageAttachment = (attachment) => {
  if (attachment.type === "tm_image_file" || attachment.type === "image_url")
    return true;
  const toLowerCaseTextResult = toLowerCaseText(attachment.metadata?.type);
  return (
    !!IMAGE_MIME_TYPES.has(toLowerCaseTextResult) ||
    ((!toLowerCaseTextResult ||
      toLowerCaseTextResult === "application/octet-stream") &&
      IMAGE_EXTENSIONS.has(getFileExtension(attachment.metadata?.name)))
  );
};
export {
  DOCUMENT_FILE_FORMAT,
  getFileFormatFromMimeType,
  FILE_FORMAT,
  classifyPreviewFormat,
  isImageAttachment,
  getFileTypeLabel,
  hasCodeExtension,
  getFileFormat,
  detectFileFormat,
  getFileExtension,
};
