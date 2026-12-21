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
    tex: "latex"
  },
  r = t => e[t] || null,
  n = Object.freeze({
    TEXT: "text",
    PDF: "pdf",
    DOCX: "docx",
    XLSX: "xlsx",
    PPTX: "pptx"
  }),
  i = ["text/"],
  o = new Set(["application/json", "application/yaml", "application/x-yaml", "application/x-python", "application/javascript", "application/x-shellscript", "application/sql", "image/svg+xml"]),
  a = [{
    fileFormat: n.PPTX,
    mimeTypes: new Set(["application/vnd.openxmlformats-officedocument.presentationml.presentation"]),
    extensions: new Set(["pptx"])
  }, {
    fileFormat: n.PDF,
    mimeTypes: new Set(["application/pdf"]),
    extensions: new Set(["pdf"])
  }, {
    fileFormat: n.DOCX,
    mimeTypes: new Set(["application/vnd.openxmlformats-officedocument.wordprocessingml.document"]),
    extensions: new Set(["docx"])
  }, {
    fileFormat: n.XLSX,
    mimeTypes: new Set(["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "application/vnd.ms-excel", "application/vnd.ms-excel.sheet.macroenabled.12", "application/vnd.ms-excel.sheet.binary.macroenabled.12"]),
    extensions: new Set(["xlsx", "xlsm", "xlsb", "xls"])
  }, {
    fileFormat: n.TEXT,
    matchMime: t => i.some(e => t.startsWith(e)) || o.has(t),
    extensions: new Set(["txt", "md", "markdown", "csv", "tsv", "json", "log", "svg"])
  }],
  s = t => "string" == typeof t ? t.toLowerCase() : "",
  f = t => {
    let e = s(t);
    if (!e) return null;
    for (let t of a) if (t.mimeTypes?.has(e) || t.matchMime?.(e)) return t.fileFormat;
    return null;
  },
  l = t => ("string" == typeof t ? t.match(/\.([a-z0-9]{1,12})$/i)?.[1]?.toLowerCase() : null) || null,
  u = ({
    mimeType,
    name
  }) => {
    let r = f(mimeType);
    if (r) return r;
    let n = l(name);
    return a.find(t => t.extensions?.has(n))?.fileFormat || null;
  },
  h = t => {
    let {
      fileFormat,
      type,
      name
    } = t.metadata || {};
    return Object.values(n).includes(fileFormat) && fileFormat !== n.TEXT ? fileFormat : u({
      mimeType: type,
      name
    }) || fileFormat;
  },
  c = Object.freeze({
    PDF: "pdf",
    DOCX: "docx",
    PPTX: "pptx",
    SPREADSHEET: "spreadsheet",
    MARKDOWN: "markdown",
    HTML: "html",
    CODE: "code",
    TEXT: "text",
    AUDIO: "audio",
    VIDEO: "video"
  }),
  p = {
    [n.PDF]: c.PDF,
    [n.DOCX]: c.DOCX,
    [n.PPTX]: c.PPTX,
    [n.XLSX]: c.SPREADSHEET
  },
  g = new Set(["csv", "tsv"]),
  y = new Set(["text/csv", "text/tab-separated-values"]),
  d = new Set(["md", "markdown"]),
  m = new Set(["text/markdown", "text/x-markdown"]),
  w = new Set(["html", "htm", "svg"]),
  b = new Set(["text/html", "image/svg+xml"]),
  v = new Set(["mp3", "wav", "m4a", "aac", "ogg", "oga", "opus", "flac", "weba"]),
  x = new Set(["mp4", "m4v", "webm", "mov", "ogv"]),
  E = new Set(["png", "jpg", "jpeg", "gif", "webp", "avif"]),
  A = new Set(["image/png", "image/jpeg", "image/gif", "image/webp", "image/avif"]);
const FileFormatAndMimeUtilities_q = t => r(l(t.metadata?.name));
const FileFormatAndMimeUtilities_o = t => {
  let e = h(t),
    {
      type,
      name
    } = t.metadata || {},
    a = {
      extension: l(name),
      mimeType: s(type)
    };
  return "tm_text_file" === t.type || e === n.TEXT ? (({
    extension,
    mimeType
  }) => g.has(extension) || y.has(mimeType) ? c.SPREADSHEET : d.has(extension) || m.has(mimeType) ? c.MARKDOWN : w.has(extension) || b.has(mimeType) ? c.HTML : r(extension) ? c.CODE : c.TEXT)(a) : p[e] || (({
    extension,
    mimeType
  }) => mimeType.startsWith("audio/") ? c.AUDIO : mimeType.startsWith("video/") ? c.VIDEO : mimeType && "application/octet-stream" !== mimeType ? null : v.has(extension) ? c.AUDIO : x.has(extension) ? c.VIDEO : null)(a) || null;
};
const FileFormatAndMimeUtilities_F = t => {
  let e = h(t),
    r = l(t.metadata?.name) || (e && "unknown" !== e ? e : null);
  return r?.toUpperCase() || null;
};
const FileFormatAndMimeUtilities_E = t => {
  if ("tm_image_file" === t.type || "image_url" === t.type) return true;
  let e = s(t.metadata?.type);
  return !!A.has(e) || (!e || "application/octet-stream" === e) && E.has(l(t.metadata?.name));
};
export { n as M, f as S, c as k, FileFormatAndMimeUtilities_o, FileFormatAndMimeUtilities_E, FileFormatAndMimeUtilities_F, FileFormatAndMimeUtilities_q, h as d, u as T, l as D };
