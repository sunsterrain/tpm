let e = {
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
  r = (t) => e[t] || null,
  DOCUMENT_FILE_FORMAT = Object.freeze({
    TEXT: "text",
    PDF: "pdf",
    DOCX: "docx",
    XLSX: "xlsx",
    PPTX: "pptx",
  }),
  i = ["text/"],
  o = new Set([
    "application/json",
    "application/yaml",
    "application/x-yaml",
    "application/x-python",
    "application/javascript",
    "application/x-shellscript",
    "application/sql",
    "image/svg+xml",
  ]),
  a = [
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
      matchMime: (t) => i.some((e) => t.startsWith(e)) || o.has(t),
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
  s = (t) => ("string" == typeof t ? t.toLowerCase() : ""),
  getFileFormatFromMimeType = (t) => {
    let e = s(t);
    if (!e) return null;
    for (let t of a)
      if (t.mimeTypes?.has(e) || t.matchMime?.(e)) return t.fileFormat;
    return null;
  },
  getFileExtension = (t) =>
    ("string" == typeof t
      ? t.match(/\.([a-z0-9]{1,12})$/i)?.[1]?.toLowerCase()
      : null) || null,
  detectFileFormat = ({ mimeType, name }) => {
    let r = getFileFormatFromMimeType(mimeType);
    if (r) return r;
    let n = getFileExtension(name);
    return a.find((t) => t.extensions?.has(n))?.fileFormat || null;
  },
  getFileFormat = (t) => {
    let { fileFormat, type, name } = t.metadata || {};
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
  p = {
    [DOCUMENT_FILE_FORMAT.PDF]: FILE_FORMAT.PDF,
    [DOCUMENT_FILE_FORMAT.DOCX]: FILE_FORMAT.DOCX,
    [DOCUMENT_FILE_FORMAT.PPTX]: FILE_FORMAT.PPTX,
    [DOCUMENT_FILE_FORMAT.XLSX]: FILE_FORMAT.SPREADSHEET,
  },
  g = new Set(["csv", "tsv"]),
  y = new Set(["text/csv", "text/tab-separated-values"]),
  d = new Set(["md", "markdown"]),
  m = new Set(["text/markdown", "text/x-markdown"]),
  w = new Set(["html", "htm", "svg"]),
  b = new Set(["text/html", "image/svg+xml"]),
  v = new Set([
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
  x = new Set(["mp4", "m4v", "webm", "mov", "ogv"]),
  E = new Set(["png", "jpg", "jpeg", "gif", "webp", "avif"]),
  A = new Set([
    "image/png",
    "image/jpeg",
    "image/gif",
    "image/webp",
    "image/avif",
  ]);
const hasCodeExtension = (t) => r(getFileExtension(t.metadata?.name));
const classifyPreviewFormat = (t) => {
  let e = getFileFormat(t),
    { type, name } = t.metadata || {},
    a = {
      extension: getFileExtension(name),
      mimeType: s(type),
    };
  return "tm_text_file" === t.type || e === DOCUMENT_FILE_FORMAT.TEXT
    ? (({ extension, mimeType }) =>
        g.has(extension) || y.has(mimeType)
          ? FILE_FORMAT.SPREADSHEET
          : d.has(extension) || m.has(mimeType)
            ? FILE_FORMAT.MARKDOWN
            : w.has(extension) || b.has(mimeType)
              ? FILE_FORMAT.HTML
              : r(extension)
                ? FILE_FORMAT.CODE
                : FILE_FORMAT.TEXT)(a)
    : p[e] ||
        (({ extension, mimeType }) =>
          mimeType.startsWith("audio/")
            ? FILE_FORMAT.AUDIO
            : mimeType.startsWith("video/")
              ? FILE_FORMAT.VIDEO
              : mimeType && "application/octet-stream" !== mimeType
                ? null
                : v.has(extension)
                  ? FILE_FORMAT.AUDIO
                  : x.has(extension)
                    ? FILE_FORMAT.VIDEO
                    : null)(a) ||
        null;
};
const getFileTypeLabel = (t) => {
  let e = getFileFormat(t),
    r = getFileExtension(t.metadata?.name) || (e && "unknown" !== e ? e : null);
  return r?.toUpperCase() || null;
};
const isImageAttachment = (t) => {
  if ("tm_image_file" === t.type || "image_url" === t.type) return true;
  let e = s(t.metadata?.type);
  return (
    !!A.has(e) ||
    ((!e || "application/octet-stream" === e) &&
      E.has(getFileExtension(t.metadata?.name)))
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
