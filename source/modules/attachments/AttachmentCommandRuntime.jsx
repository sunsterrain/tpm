import { AttachmentTextExtractionSection1 as AttachmentTextExtractionSection1Import } from "./AttachmentTextExtraction.jsx";
import { TextRangeExtractorApi as TextRangeExtractorApiImport } from "./TextRangeExtractor.jsx";
import { FileFormatAndMimeUtilitiesApi as FileFormatAndMimeUtilitiesApiImport } from "./FileFormatAndMimeUtilities.jsx";
import { AttachmentPromptFormatterApi as AttachmentPromptFormatterApiImport } from "./AttachmentPromptFormatter.jsx";
import { ApplicationConstantsApi as ApplicationConstantsApiImport } from "../state/ApplicationConstants.jsx";
import { AttachmentReferenceResolverApi as AttachmentReferenceResolverApiImport } from "../chat/AttachmentReferenceResolver.jsx";
import { ModelImageMimeSupportApi as ModelImageMimeSupportApiImport } from "../providers/ModelImageMimeSupport.jsx";
let AttachmentCommandRuntimeApi;
var AttachmentTextExtractionSection1 = AttachmentTextExtractionSection1Import,
  TextRangeExtractorApi = TextRangeExtractorApiImport,
  FileFormatAndMimeUtilitiesApi = FileFormatAndMimeUtilitiesApiImport,
  AttachmentPromptFormatterApi = AttachmentPromptFormatterApiImport,
  ApplicationConstantsApi = ApplicationConstantsApiImport,
  AttachmentReferenceResolverApi = AttachmentReferenceResolverApiImport,
  ModelImageMimeSupportApi = ModelImageMimeSupportApiImport;
class h extends Error {}
let g = ({
    value,
    allowed,
    name
  }) => {
    if (!value || "object" != typeof value || Array.isArray(value)) throw new h(`${name} must be an object.`);
    let u = Object.keys(value).filter(o => !allowed.includes(o));
    if (u.length) throw new h(`Unexpected ${name}: ${u.join(", ")}. Allowed: ${allowed.join(", ")}.`);
  },
  f = {
    [ApplicationConstantsApi.k.GET_URL]: "Get download link",
    [ApplicationConstantsApi.k.READ]: "Read file",
    [ApplicationConstantsApi.k.READ_LINES]: "Read file lines",
    [ApplicationConstantsApi.k.GREP]: "Search file",
    [ApplicationConstantsApi.k.HELP]: "Help"
  },
  y = `Pass the file's id from <CHAT_ATTACHMENTS> as attachmentID (not needed for help).
- read: preview of the file. Text previews contain up to ${TextRangeExtractorApi.D} lines; images and PDFs may come as native media. Attachments are immutable: the same attachmentID always has the same content. Reuse an earlier read result for that attachmentID if it is still in context; only call read again if the earlier result is no longer available.
- read_lines: readLinesParams.startLine and endLine (1-based, inclusive) select any range of the extracted text. Optional startColumn (1-based UTF-16 offset within startLine) continues a long line.
- grep: grepParams.pattern is a case-sensitive literal string, not a regular expression (one line, up to 1,000 characters). Optional startLine and endLine limit the search. Returns up to 50 excerpts containing matches.
- get_url: temporary download URL for the user or another tool. It does not return the content.
- help: this text.
read, read_lines and grep work on ${Object.values(FileFormatAndMimeUtilitiesApi.M).join("/")} files; read also works on images. Other files (e.g. zip archives, audio) cannot be read with these commands; use another available tool if there is one.
Results use FILE_CONTENT XML with the actual range in attributes (startLine, startColumn, endLine, exclusive endColumn), the text, and continuation coordinates. An empty result has lineCount="0". Set includeLineNumbers to true in readLinesParams or grepParams to prefix each line with line:column. Text output is capped at ${TextRangeExtractorApi.c} characters; if truncated, nextStartLine and nextStartColumn identify where the result stopped, and you may read any other range. Attachment metadata includes totalLines when known. Lines refer to extracted text, not document pages.
Search with grep first, then read relevant ranges with read_lines.`,
  handleAttachment = async ({
    attachment
  }) => {
    if (!attachment.sync?.blobID || !attachment.sync?.url) throw new h(`The attachment "${attachment.metadata?.name || attachment.id}" is not synced to cloud yet, so no URL is available. Ask the user to enable cloud sync for attachments and try again.`);
    return JSON.stringify({
      attachmentID: attachment.id,
      name: attachment.metadata?.name,
      type: attachment.metadata?.type,
      url: attachment.sync.url,
      note: "This URL is temporary and will expire."
    });
  },
  handleAttachmentModelInfo = async ({
    attachment,
    modelInfo
  }) => {
    let l = (({
      attachment: o,
      modelInfo: s
    }) => {
      let l = o.metadata?.name || o.id;
      return "tm_text_file" === o.type || Object.values(FileFormatAndMimeUtilitiesApi.M).includes((0, FileFormatAndMimeUtilitiesApi.d)(o)) ? null : "tm_image_file" === o.type ? s?.visionSupported && (0, ModelImageMimeSupportApi.U)({
        modelInfo: s,
        mimeType: o.metadata?.type
      }) ? null : `The current model cannot read the image "${l}" through a tool. Use the "${ApplicationConstantsApi.k.GET_URL}" command to get a download URL instead.` : `The file "${l}" (${o.metadata?.type || "unknown type"}) cannot be read by the current model. Use the "${ApplicationConstantsApi.k.GET_URL}" command to get a download URL instead.`;
    })({
      attachment,
      modelInfo
    });
    if (l) throw new h(l);
    return [{
      type: "text",
      text: (0, AttachmentPromptFormatterApi.s)(attachment)
    }, {
      ...(0, AttachmentReferenceResolverApi.L)(attachment),
      includeFullText: false
    }];
  },
  handleAttachmentParams = async ({
    attachment,
    params,
    cacheController,
    blobStorageController
  }) => {
    let m = params.command === ApplicationConstantsApi.k.GREP,
      {
        startLine = m ? 1 : void 0,
        endLine,
        startColumn = 1,
        pattern,
        includeLineNumbers = false
      } = (m ? params.grepParams : params.readLinesParams) || {};
    if (!Number.isSafeInteger(startLine) || startLine < 1 || !Number.isSafeInteger(startColumn) || startColumn < 1) throw new h("startLine and startColumn must be positive integers.");
    if ((!m || void 0 !== endLine) && (!Number.isSafeInteger(endLine) || endLine < startLine)) throw new h("endLine must be an integer greater than or equal to startLine.");
    if (m && ("string" != typeof pattern || !pattern.length || pattern.length > 1e3 || /[\r\n]/.test(pattern))) throw new h("pattern must be a non-empty single-line string of at most 1000 characters.");
    if ("boolean" != typeof includeLineNumbers) throw new h("includeLineNumbers must be a boolean.");
    let {
      parseAttachmentTextWithCache
    } = await import("./AttachmentTextExtraction.jsx").then(m => m.AttachmentTextExtractionApi);
    try {
      let {
        rawText
      } = await parseAttachmentTextWithCache(attachment, {
        cacheController,
        blobStorageController
      });
      if ("string" != typeof rawText) throw Error("This file has no extractable text.");
      return (0, AttachmentTextExtractionSection1.f)(rawText, {
        ...attachment,
        includeFullText: false,
        command: params.command,
        includeLineNumbers,
        range: {
          startLine,
          endLine,
          startColumn,
          maxLines: m ? 50 : 1 / 0,
          ...(m ? {
            pattern
          } : {})
        }
      });
    } catch (error) {
      throw new h(error.message);
    }
  },
  S = {
    [ApplicationConstantsApi.k.GET_URL]: handleAttachment,
    [ApplicationConstantsApi.k.READ]: handleAttachmentModelInfo,
    [ApplicationConstantsApi.k.READ_LINES]: handleAttachmentParams,
    [ApplicationConstantsApi.k.GREP]: handleAttachmentParams
  },
  handleParamsGetAttachmentsByIDs = async ({
    params,
    getAttachmentsByIDs,
    modelInfo,
    cacheController,
    blobStorageController
  }) => {
    let p;
    try {
      p = "string" == typeof params ? JSON.parse(params) : params;
    } catch (error) {
      throw new h("Invalid attachment command JSON.");
    }
    if (!p || "object" != typeof p || Array.isArray(p)) throw new h("Attachment command parameters must be an object.");
    let {
      command,
      attachmentID
    } = p;
    if ("string" != typeof command) throw new h("command must be a string.");
    if (command === ApplicationConstantsApi.k.HELP) return y;
    let _ = Object.hasOwn(S, command) && S[command];
    if (!_) throw new h(`Unknown command "${command}". Supported commands: ${Object.values(ApplicationConstantsApi.k).join(", ")}.`);
    let b = command === ApplicationConstantsApi.k.READ_LINES ? "readLinesParams" : command === ApplicationConstantsApi.k.GREP ? "grepParams" : null;
    if (g({
      value: p,
      allowed: ["task_description", "command", "attachmentID", ...(b ? [b] : [])],
      name: `parameters for ${command}`
    }), b && g({
      value: p[b],
      allowed: "readLinesParams" === b ? ["startLine", "endLine", "startColumn", "includeLineNumbers"] : ["pattern", "startLine", "endLine", "includeLineNumbers"],
      name: b
    }), "string" != typeof attachmentID || !attachmentID.trim()) throw new h("attachmentID must be a non-empty string.");
    let [w] = (await getAttachmentsByIDs?.([attachmentID])) || [];
    if (!w) throw new h(`Attachment not found: ${attachmentID}. Use an id from the <CHAT_ATTACHMENTS> list.`);
    return await _({
      attachment: w,
      params: p,
      modelInfo,
      cacheController,
      blobStorageController
    });
  };
AttachmentCommandRuntimeApi = {
  v: h,
  g: ({
    args,
    attachmentRegistry
  }) => {
    let l;
    try {
      l = "string" == typeof args ? JSON.parse(args) : args;
    } catch (error) {
      return "";
    }
    return l ? [f[l.command] || l.command || "", attachmentRegistry?.[l.attachmentID]?.metadata?.name || l.attachmentID || ""].filter(Boolean).join(" · ") : "";
  },
  h: handleParamsGetAttachmentsByIDs
};
export { AttachmentCommandRuntimeApi };
