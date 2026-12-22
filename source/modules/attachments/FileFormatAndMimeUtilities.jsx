let options = {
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
  },
  callback = (value) => options[value] || null,
  DOCUMENT_FILE_FORMAT = Object.freeze({
    TEXT: "text",
    PDF: "pdf",
    DOCX: "docx",
    XLSX: "xlsx",
    PPTX: "pptx",
  }),
  items = ["text/"],
  set = new Set([
    "application/json",
    "application/yaml",
    "application/x-yaml",
    "application/x-python",
    "application/javascript",
    "application/x-shellscript",
    "application/sql",
    "image/svg+xml",
  ]),
  items2 = [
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
  ],
  callback2 = (text) => (typeof text == "string" ? text.toLowerCase() : ""),
  getFileFormatFromMimeType = (text) => {
    let callback2Result = callback2(text);
    if (!callback2Result) return null;
    for (let item of items2)
      if (
        item.mimeTypes?.has(callback2Result) ||
        item.matchMime?.(callback2Result)
      )
        return item.fileFormat;
    return null;
  },
  getFileExtension = (text) =>
    (typeof text == "string"
      ? text.match(/\.([a-z0-9]{1,12})$/i)?.[1]?.toLowerCase()
      : null) || null,
  detectFileFormat = ({ mimeType, name }) => {
    let fileFormatFromMimeType = getFileFormatFromMimeType(mimeType);
    if (fileFormatFromMimeType) return fileFormatFromMimeType;
    let fileExtension = getFileExtension(name);
    return (
      items2.find((item) => item.extensions?.has(fileExtension))?.fileFormat ||
      null
    );
  },
  getFileFormat = (value) => {
    let { fileFormat, type, name } = value.metadata || {};
    return Object.values(DOCUMENT_FILE_FORMAT).includes(fileFormat) &&
      fileFormat !== DOCUMENT_FILE_FORMAT.TEXT
      ? fileFormat
      : detectFileFormat({
          mimeType: type,
          name,
        }) || fileFormat;
  },
  FILE_FORMAT = Object.freeze({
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
  }),
  options2 = {
    [DOCUMENT_FILE_FORMAT.PDF]: FILE_FORMAT.PDF,
    [DOCUMENT_FILE_FORMAT.DOCX]: FILE_FORMAT.DOCX,
    [DOCUMENT_FILE_FORMAT.PPTX]: FILE_FORMAT.PPTX,
    [DOCUMENT_FILE_FORMAT.XLSX]: FILE_FORMAT.SPREADSHEET,
  },
  set2 = new Set(["csv", "tsv"]),
  set3 = new Set(["text/csv", "text/tab-separated-values"]),
  set4 = new Set(["md", "markdown"]),
  set5 = new Set(["text/markdown", "text/x-markdown"]),
  set6 = new Set(["html", "htm", "svg"]),
  set7 = new Set(["text/html", "image/svg+xml"]),
  set8 = new Set([
    "mp3",
    "wav",
    "m4a",
    "aac",
    "ogg",
    "oga",
    "opus",
    "flac",
    "weba",
  ]),
  set9 = new Set(["mp4", "m4v", "webm", "mov", "ogv"]),
  set10 = new Set(["png", "jpg", "jpeg", "gif", "webp", "avif"]),
  set11 = new Set([
    "image/png",
    "image/jpeg",
    "image/gif",
    "image/webp",
    "image/avif",
  ]);
const hasCodeExtension = (value) =>
  callback(getFileExtension(value.metadata?.name));
const classifyPreviewFormat = (value) => {
  let fileFormat = getFileFormat(value),
    { type, name } = value.metadata || {},
    options3 = {
      extension: getFileExtension(name),
      mimeType: callback2(type),
    };
  return value.type === "tm_text_file" ||
    fileFormat === DOCUMENT_FILE_FORMAT.TEXT
    ? (({ extension, mimeType }) =>
        set2.has(extension) || set3.has(mimeType)
          ? FILE_FORMAT.SPREADSHEET
          : set4.has(extension) || set5.has(mimeType)
            ? FILE_FORMAT.MARKDOWN
            : set6.has(extension) || set7.has(mimeType)
              ? FILE_FORMAT.HTML
              : callback(extension)
                ? FILE_FORMAT.CODE
                : FILE_FORMAT.TEXT)(options3)
    : options2[fileFormat] ||
        (({ extension, mimeType }) =>
          mimeType.startsWith("audio/")
            ? FILE_FORMAT.AUDIO
            : mimeType.startsWith("video/")
              ? FILE_FORMAT.VIDEO
              : mimeType && mimeType !== "application/octet-stream"
                ? null
                : set8.has(extension)
                  ? FILE_FORMAT.AUDIO
                  : set9.has(extension)
                    ? FILE_FORMAT.VIDEO
                    : null)(options3) ||
        null;
};
const getFileTypeLabel = (value) => {
  let fileFormat = getFileFormat(value),
    fileExtension =
      getFileExtension(value.metadata?.name) ||
      (fileFormat && fileFormat !== "unknown" ? fileFormat : null);
  return fileExtension?.toUpperCase() || null;
};
const isImageAttachment = (value) => {
  if (value.type === "tm_image_file" || value.type === "image_url") return true;
  let callback2Result = callback2(value.metadata?.type);
  return (
    !!set11.has(callback2Result) ||
    ((!callback2Result || callback2Result === "application/octet-stream") &&
      set10.has(getFileExtension(value.metadata?.name)))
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
