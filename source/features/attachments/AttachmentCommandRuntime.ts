import type { Attachment, Model } from "../../shared/types";
import { AttachmentTextExtractionView } from "./AttachmentTextExtraction.ts";
import { MAX_TEXT_RANGE_LINES, MAX_TEXT_RANGE_CHARACTERS } from "./TextRangeExtractor.ts";
import { DOCUMENT_FILE_FORMAT, getFileFormat } from "./FileFormatAndMimeUtilities.ts";
import { formatAttachmentDescription } from "./AttachmentPromptFormatter.ts";
import { ATTACHMENT_COMMANDS } from "./attachmentsPlugin.ts";
import { toAttachmentReference } from "./AttachmentReferenceResolver.ts";
import { isImageMimeTypeSupported } from "../models/ModelImageMimeSupport.ts";

export class AttachmentCommandError extends Error {}

const paramsGetAttachmentsByIDs = ({
  parsedParams,
  allowed,
  name,
}: {
  parsedParams: any;
  allowed: string[];
  name: string;
}) => {
  if (!parsedParams || typeof parsedParams != "object" || Array.isArray(parsedParams))
    throw new AttachmentCommandError(`${name} must be an object.`);
  const unknownParams = Object.keys(parsedParams).filter(
    (parsedParamKey) => !allowed.includes(parsedParamKey),
  );
  if (unknownParams.length)
    throw new AttachmentCommandError(
      `Unexpected ${name}: ${unknownParams.join(", ")}. Allowed: ${allowed.join(", ")}.`,
    );
};

const COMMAND_LABELS = {
  [ATTACHMENT_COMMANDS.GET_URL]: "Get download link",
  [ATTACHMENT_COMMANDS.READ]: "Read file",
  [ATTACHMENT_COMMANDS.READ_LINES]: "Read file lines",
  [ATTACHMENT_COMMANDS.GREP]: "Search file",
  [ATTACHMENT_COMMANDS.HELP]: "Help",
};

const COMMAND_HELP = `Pass the file's id from <CHAT_ATTACHMENTS> as attachmentID (not needed for help).
- read: preview of the file. Text previews contain up to ${MAX_TEXT_RANGE_LINES} lines; images and PDFs may come as native media. Attachments are immutable: the same attachmentID always has the same content. Reuse an earlier read result for that attachmentID if it is still in context; only call read again if the earlier result is no longer available.
- read_lines: readLinesParams.startLine and endLine (1-based, inclusive) select any range of the extracted text. Optional startColumn (1-based UTF-16 offset within startLine) continues a long line.
- grep: grepParams.pattern is a case-sensitive literal string, not a regular expression (one line, up to 1,000 characters). Optional startLine and endLine limit the search. Returns up to 50 excerpts containing matches.
- get_url: temporary download URL for the user or another tool. It does not return the content.
- help: this text.
read, read_lines and grep work on ${Object.values(DOCUMENT_FILE_FORMAT).join("/")} files; read also works on images. Other files (e.g. zip archives, audio) cannot be read with these commands; use another available tool if there is one.
Results use FILE_CONTENT XML with the actual range in attributes (startLine, startColumn, endLine, exclusive endColumn), the text, and continuation coordinates. An empty result has lineCount="0". Set includeLineNumbers to true in readLinesParams or grepParams to prefix each line with line:column. Text output is capped at ${MAX_TEXT_RANGE_CHARACTERS} characters; if truncated, nextStartLine and nextStartColumn identify where the result stopped, and you may read any other range. Attachment metadata includes totalLines when known. Lines refer to extracted text, not document pages.
Search with grep first, then read relevant ranges with read_lines.`;

const getAttachmentURLResult = async ({ attachment }: { attachment: Attachment }) => {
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
};

function getUnsupportedReason({
  attachment,
  modelInfo,
}: {
  attachment: Attachment;
  modelInfo: Model;
}) {
  const name = attachment.metadata?.name || attachment.id;
  if (
    attachment.type === "tm_text_file" ||
    Object.values(DOCUMENT_FILE_FORMAT).includes(getFileFormat(attachment))
  )
    return null;
  if (attachment.type !== "tm_image_file") {
    return `The file "${name}" (${attachment.metadata?.type || "unknown type"}) cannot be read by the current model. Use the "${ATTACHMENT_COMMANDS.GET_URL}" command to get a download URL instead.`;
  }
  if (
    modelInfo?.visionSupported &&
    isImageMimeTypeSupported({
      modelInfo,
      mimeType: attachment.metadata?.type,
    })
  )
    return null;
  return `The current model cannot read the image "${name}" through a tool. Use the "${ATTACHMENT_COMMANDS.GET_URL}" command to get a download URL instead.`;
}

const viewAttachment = async ({
  attachment,
  modelInfo,
}: {
  attachment: Attachment;
  modelInfo: Model;
}) => {
  const unsupportedReason = getUnsupportedReason({
    attachment,
    modelInfo,
  });
  if (unsupportedReason) throw new AttachmentCommandError(unsupportedReason);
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
};

const readAttachmentLines = async ({
  attachment,
  params,
  cacheController,
  blobStorageController,
}: {
  attachment: Attachment;
  params: Record<string, any>;
  cacheController: (value: {
    cacheKey: string;
    cacheGroup: string;
    fn: () => Promise<Record<any, any>>;
    expireInSeconds: number;
  }) => void;
  blobStorageController: any;
}) => {
  const isGrepCommand = params.command === ATTACHMENT_COMMANDS.GREP;
  const {
    startLine = isGrepCommand ? 1 : undefined,
    endLine,
    startColumn = 1,
    pattern,
    includeLineNumbers = false,
  } = (isGrepCommand ? params.grepParams : params.readLinesParams) || {};
  if (
    !Number.isSafeInteger(startLine) ||
    startLine < 1 ||
    !Number.isSafeInteger(startColumn) ||
    startColumn < 1
  )
    throw new AttachmentCommandError("startLine and startColumn must be positive integers.");
  if (
    (!isGrepCommand || endLine !== undefined) &&
    (!Number.isSafeInteger(endLine) || endLine < startLine)
  )
    throw new AttachmentCommandError(
      "endLine must be an integer greater than or equal to startLine.",
    );
  if (
    isGrepCommand &&
    (typeof pattern != "string" ||
      !pattern.length ||
      pattern.length > 1000 ||
      /[\r\n]/.test(pattern))
  )
    throw new AttachmentCommandError(
      "pattern must be a non-empty single-line string of at most 1000 characters.",
    );
  if (typeof includeLineNumbers != "boolean")
    throw new AttachmentCommandError("includeLineNumbers must be a boolean.");
  const { parseAttachmentTextWithCache }: any = await import("./AttachmentTextExtraction.ts").then(
    (module) => module.AttachmentTextExtractionApi,
  );
  try {
    const { rawText } = await parseAttachmentTextWithCache(attachment, {
      cacheController,
      blobStorageController,
    });
    if (typeof rawText != "string") throw Error("This file has no extractable text.");
    return AttachmentTextExtractionView(rawText, {
      ...attachment,
      includeFullText: false,
      command: params.command,
      includeLineNumbers,
      range: {
        startLine,
        endLine,
        startColumn,
        maxLines: isGrepCommand ? 50 : Infinity,
        ...(isGrepCommand
          ? {
              pattern,
            }
          : {}),
      },
    });
  } catch (error: any) {
    throw new AttachmentCommandError(error.message);
  }
};

const ATTACHMENT_COMMAND_HANDLERS = {
  [ATTACHMENT_COMMANDS.GET_URL]: getAttachmentURLResult,
  [ATTACHMENT_COMMANDS.READ]: viewAttachment,
  [ATTACHMENT_COMMANDS.READ_LINES]: readAttachmentLines,
  [ATTACHMENT_COMMANDS.GREP]: readAttachmentLines,
};

export const runAttachmentCommand = async ({
  params,
  getAttachmentsByIDs,
  modelInfo,
  cacheController,
  blobStorageController,
}: {
  params: Record<string, any>;
  getAttachmentsByIDs: (attachmentIDs: string[]) => Promise<any>;
  modelInfo: Model;
  cacheController: (value: {
    cacheKey: string;
    cacheGroup: string;
    fn: () => Promise<Record<any, any>>;
    expireInSeconds: number;
  }) => void;
  blobStorageController: any;
}) => {
  let parsedParams;
  try {
    parsedParams = typeof params == "string" ? JSON.parse(params) : params;
  } catch (error: any) {
    throw new AttachmentCommandError("Invalid attachment command JSON.");
  }
  if (!parsedParams || typeof parsedParams != "object" || Array.isArray(parsedParams))
    throw new AttachmentCommandError("Attachment command parameters must be an object.");
  const { command, attachmentID } = parsedParams;
  if (typeof command != "string") throw new AttachmentCommandError("command must be a string.");
  if (command === ATTACHMENT_COMMANDS.HELP) return COMMAND_HELP;
  const commandHandler =
    Object.hasOwn(ATTACHMENT_COMMAND_HANDLERS, command) && ATTACHMENT_COMMAND_HANDLERS[command];
  if (!commandHandler)
    throw new AttachmentCommandError(
      `Unknown command "${command}". Supported commands: ${Object.values(ATTACHMENT_COMMANDS).join(", ")}.`,
    );
  const name =
    command === ATTACHMENT_COMMANDS.READ_LINES
      ? "readLinesParams"
      : command === ATTACHMENT_COMMANDS.GREP
        ? "grepParams"
        : null;
  paramsGetAttachmentsByIDs({
    parsedParams,
    allowed: ["task_description", "command", "attachmentID", ...(name ? [name] : [])],
    name: `parameters for ${command}`,
  });
  if (name) {
    paramsGetAttachmentsByIDs({
      parsedParams: parsedParams[name],
      allowed:
        name === "readLinesParams"
          ? ["startLine", "endLine", "startColumn", "includeLineNumbers"]
          : ["pattern", "startLine", "endLine", "includeLineNumbers"],
      name,
    });
  }
  if (typeof attachmentID != "string" || !attachmentID.trim())
    throw new AttachmentCommandError("attachmentID must be a non-empty string.");
  const [attachment] = (await getAttachmentsByIDs?.([attachmentID])) || [];
  if (!attachment)
    throw new AttachmentCommandError(
      `Attachment not found: ${attachmentID}. Use an id from the <CHAT_ATTACHMENTS> list.`,
    );
  return await commandHandler({
    attachment,
    params: parsedParams,
    modelInfo,
    cacheController,
    blobStorageController,
  });
};

export const describeAttachmentCommand = ({
  args,
  attachmentRegistry,
}: {
  args: string;
  attachmentRegistry: Record<string, Attachment>;
}) => {
  let parsedArgs;
  try {
    parsedArgs = typeof args == "string" ? JSON.parse(args) : args;
  } catch (error: any) {
    return "";
  }
  return parsedArgs
    ? [
        COMMAND_LABELS[parsedArgs.command] || parsedArgs.command || "",
        attachmentRegistry?.[parsedArgs.attachmentID]?.metadata?.name ||
          parsedArgs.attachmentID ||
          "",
      ]
        .filter(Boolean)
        .join(" · ")
    : "";
};
