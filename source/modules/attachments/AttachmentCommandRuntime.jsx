import { AttachmentTextExtractionView } from "./AttachmentTextExtraction.jsx";
import {
  MAX_TEXT_RANGE_LINES,
  MAX_TEXT_RANGE_CHARACTERS,
} from "./TextRangeExtractor.jsx";
import {
  DOCUMENT_FILE_FORMAT,
  getFileFormat,
} from "./FileFormatAndMimeUtilities.jsx";
import { formatAttachmentDescription } from "./AttachmentPromptFormatter.jsx";
import { ATTACHMENT_COMMANDS } from "../state/ApplicationConstants.jsx";
import { toAttachmentReference } from "../chat/AttachmentReferenceResolver.jsx";
import { isImageMimeTypeSupported } from "../providers/ModelImageMimeSupport.jsx";
class AttachmentCommandError extends Error {}
let callback = ({ value, allowed, name }) => {
    if (!value || typeof value != "object" || Array.isArray(value))
      throw new AttachmentCommandError(`${name} must be an object.`);
    let filtered = Object.keys(value).filter((item) => !allowed.includes(item));
    if (filtered.length)
      throw new AttachmentCommandError(
        `Unexpected ${name}: ${filtered.join(", ")}. Allowed: ${allowed.join(", ")}.`,
      );
  },
  options = {
    [ATTACHMENT_COMMANDS.GET_URL]: "Get download link",
    [ATTACHMENT_COMMANDS.READ]: "Read file",
    [ATTACHMENT_COMMANDS.READ_LINES]: "Read file lines",
    [ATTACHMENT_COMMANDS.GREP]: "Search file",
    [ATTACHMENT_COMMANDS.HELP]: "Help",
  },
  text = `Pass the file's id from <CHAT_ATTACHMENTS> as attachmentID (not needed for help).
- read: preview of the file. Text previews contain up to ${MAX_TEXT_RANGE_LINES} lines; images and PDFs may come as native media. Attachments are immutable: the same attachmentID always has the same content. Reuse an earlier read result for that attachmentID if it is still in context; only call read again if the earlier result is no longer available.
- read_lines: readLinesParams.startLine and endLine (1-based, inclusive) select any range of the extracted text. Optional startColumn (1-based UTF-16 offset within startLine) continues a long line.
- grep: grepParams.pattern is a case-sensitive literal string, not a regular expression (one line, up to 1,000 characters). Optional startLine and endLine limit the search. Returns up to 50 excerpts containing matches.
- get_url: temporary download URL for the user or another tool. It does not return the content.
- help: this text.
read, read_lines and grep work on ${Object.values(DOCUMENT_FILE_FORMAT).join("/")} files; read also works on images. Other files (e.g. zip archives, audio) cannot be read with these commands; use another available tool if there is one.
Results use FILE_CONTENT XML with the actual range in attributes (startLine, startColumn, endLine, exclusive endColumn), the text, and continuation coordinates. An empty result has lineCount="0". Set includeLineNumbers to true in readLinesParams or grepParams to prefix each line with line:column. Text output is capped at ${MAX_TEXT_RANGE_CHARACTERS} characters; if truncated, nextStartLine and nextStartColumn identify where the result stopped, and you may read any other range. Attachment metadata includes totalLines when known. Lines refer to extracted text, not document pages.
Search with grep first, then read relevant ranges with read_lines.`,
  handleAttachment = async ({ attachment }) => {
    if (!attachment.sync?.blobID || !attachment.sync?.url)
      throw new AttachmentCommandError(
        `The attachment "${attachment.metadata?.name || attachment.id}" is not synced to cloud yet, so no URL is available. Ask the user to enable cloud sync for attachments and try again.`,
      );
    return JSON.stringify({
      attachmentID: attachment.id,
      name: attachment.metadata?.name,
      type: attachment.metadata?.type,
      url: attachment.sync.url,
      note: "This URL is temporary and will expire.",
    });
  },
  handleAttachmentModelInfo = async ({ attachment, modelInfo }) => {
    let value = (({ attachment: attachment2, modelInfo: modelInfo2 }) => {
      let name = attachment2.metadata?.name || attachment2.id;
      return attachment2.type === "tm_text_file" ||
        Object.values(DOCUMENT_FILE_FORMAT).includes(getFileFormat(attachment2))
        ? null
        : attachment2.type === "tm_image_file"
          ? modelInfo2?.visionSupported &&
            isImageMimeTypeSupported({
              modelInfo: modelInfo2,
              mimeType: attachment2.metadata?.type,
            })
            ? null
            : `The current model cannot read the image "${name}" through a tool. Use the "${ATTACHMENT_COMMANDS.GET_URL}" command to get a download URL instead.`
          : `The file "${name}" (${attachment2.metadata?.type || "unknown type"}) cannot be read by the current model. Use the "${ATTACHMENT_COMMANDS.GET_URL}" command to get a download URL instead.`;
    })({
      attachment,
      modelInfo,
    });
    if (value) throw new AttachmentCommandError(value);
    return [
      {
        type: "text",
        text: formatAttachmentDescription(attachment),
      },
      {
        ...toAttachmentReference(attachment),
        includeFullText: false,
      },
    ];
  },
  handleAttachmentParams = async ({
    attachment,
    params,
    cacheController,
    blobStorageController,
  }) => {
    let matches = params.command === ATTACHMENT_COMMANDS.GREP,
      {
        startLine = matches ? 1 : undefined,
        endLine,
        startColumn = 1,
        pattern,
        includeLineNumbers = false,
      } = (matches ? params.grepParams : params.readLinesParams) || {};
    if (
      !Number.isSafeInteger(startLine) ||
      startLine < 1 ||
      !Number.isSafeInteger(startColumn) ||
      startColumn < 1
    )
      throw new AttachmentCommandError(
        "startLine and startColumn must be positive integers.",
      );
    if (
      (!matches || endLine !== undefined) &&
      (!Number.isSafeInteger(endLine) || endLine < startLine)
    )
      throw new AttachmentCommandError(
        "endLine must be an integer greater than or equal to startLine.",
      );
    if (
      matches &&
      (typeof pattern != "string" ||
        !pattern.length ||
        pattern.length > 1e3 ||
        /[\r\n]/.test(pattern))
    )
      throw new AttachmentCommandError(
        "pattern must be a non-empty single-line string of at most 1000 characters.",
      );
    if (typeof includeLineNumbers != "boolean")
      throw new AttachmentCommandError("includeLineNumbers must be a boolean.");
    let { parseAttachmentTextWithCache } = await import(
      "./AttachmentTextExtraction.jsx"
    ).then((result) => result.AttachmentTextExtractionApi);
    try {
      let { rawText } = await parseAttachmentTextWithCache(attachment, {
        cacheController,
        blobStorageController,
      });
      if (typeof rawText != "string")
        throw Error("This file has no extractable text.");
      return AttachmentTextExtractionView(rawText, {
        ...attachment,
        includeFullText: false,
        command: params.command,
        includeLineNumbers,
        range: {
          startLine,
          endLine,
          startColumn,
          maxLines: matches ? 50 : 1 / 0,
          ...(matches
            ? {
                pattern,
              }
            : {}),
        },
      });
    } catch (error) {
      throw new AttachmentCommandError(error.message);
    }
  },
  options2 = {
    [ATTACHMENT_COMMANDS.GET_URL]: handleAttachment,
    [ATTACHMENT_COMMANDS.READ]: handleAttachmentModelInfo,
    [ATTACHMENT_COMMANDS.READ_LINES]: handleAttachmentParams,
    [ATTACHMENT_COMMANDS.GREP]: handleAttachmentParams,
  },
  handleParamsGetAttachmentsByIDs = async ({
    params,
    getAttachmentsByIDs,
    modelInfo,
    cacheController,
    blobStorageController,
  }) => {
    let object;
    try {
      object = typeof params == "string" ? JSON.parse(params) : params;
    } catch (error) {
      throw new AttachmentCommandError("Invalid attachment command JSON.");
    }
    if (!object || typeof object != "object" || Array.isArray(object))
      throw new AttachmentCommandError(
        "Attachment command parameters must be an object.",
      );
    let { command, attachmentID } = object;
    if (typeof command != "string")
      throw new AttachmentCommandError("command must be a string.");
    if (command === ATTACHMENT_COMMANDS.HELP) return text;
    let _ = Object.hasOwn(options2, command) && options2[command];
    if (!_)
      throw new AttachmentCommandError(
        `Unknown command "${command}". Supported commands: ${Object.values(ATTACHMENT_COMMANDS).join(", ")}.`,
      );
    let text2 =
      command === ATTACHMENT_COMMANDS.READ_LINES
        ? "readLinesParams"
        : command === ATTACHMENT_COMMANDS.GREP
          ? "grepParams"
          : null;
    callback({
      value: object,
      allowed: [
        "task_description",
        "command",
        "attachmentID",
        ...(text2 ? [text2] : []),
      ],
      name: `parameters for ${command}`,
    });
    text2 &&
      callback({
        value: object[text2],
        allowed:
          text2 === "readLinesParams"
            ? ["startLine", "endLine", "startColumn", "includeLineNumbers"]
            : ["pattern", "startLine", "endLine", "includeLineNumbers"],
        name: text2,
      });
    if (typeof attachmentID != "string" || !attachmentID.trim())
      throw new AttachmentCommandError(
        "attachmentID must be a non-empty string.",
      );
    let [value] = (await getAttachmentsByIDs?.([attachmentID])) || [];
    if (!value)
      throw new AttachmentCommandError(
        `Attachment not found: ${attachmentID}. Use an id from the <CHAT_ATTACHMENTS> list.`,
      );
    return await _({
      attachment: value,
      params: object,
      modelInfo,
      cacheController,
      blobStorageController,
    });
  };
const describeAttachmentCommand = ({ args, attachmentRegistry }) => {
  let value;
  try {
    value = typeof args == "string" ? JSON.parse(args) : args;
  } catch (error) {
    return "";
  }
  return value
    ? [
        options[value.command] || value.command || "",
        attachmentRegistry?.[value.attachmentID]?.metadata?.name ||
          value.attachmentID ||
          "",
      ]
        .filter(Boolean)
        .join(" · ")
    : "";
};
export {
  describeAttachmentCommand,
  handleParamsGetAttachmentsByIDs,
  AttachmentCommandError,
};
