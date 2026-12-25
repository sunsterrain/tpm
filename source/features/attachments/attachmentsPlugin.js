import { DOCUMENT_FILE_FORMAT } from "./FileFormatAndMimeUtilities.js";

export const ATTACHMENT_CMD_TYPE = "attachment_cmd";
export const ATTACHMENT_COMMANDS = {
  GET_URL: "get_url",
  READ: "read",
  READ_LINES: "read_lines",
  GREP: "grep",
  HELP: "help",
};

/** The built-in plugin that lets a model read the files attached to a chat. */
export const ATTACHMENTS_PLUGIN = {
  uuid: "5c1e2c8e-3d9a-4f4b-9b7e-2a6f0c1d8e21",
  id: ATTACHMENT_CMD_TYPE,
  title: "Attachments",
  userSettings: [],
  openaiSpec: {
    name: ATTACHMENT_CMD_TYPE,
    strict: false,
    parameters: {
      type: "object",
      required: ["task_description", "command"],
      properties: {
        task_description: {
          type: "string",
          description:
            'Describe what you are doing in 5 words or fewer, in the user\'s language, for the activity status. For example: "Finding the invoice total". Write this field first.',
        },
        command: {
          type: "string",
          enum: Object.values(ATTACHMENT_COMMANDS),
          description: `read, read_lines and grep work on ${Object.values(DOCUMENT_FILE_FORMAT).join("/")} files; read also works on images. Never call them on other files (e.g. zip archives, audio); to read those, use another available tool if there is one. get_url: download URL. read: preview or native media. Attachments are immutable: the same attachmentID always has the same content. Reuse an earlier read result for that attachmentID if it is still in context; only call read again if the earlier result is no longer available. read_lines: extracted text range. grep: literal text search. help: full usage of every command.`,
        },
        attachmentID: {
          type: "string",
          description:
            "The id of the attachment, from the <CHAT_ATTACHMENTS> list. Required for every command except help.",
        },
        readLinesParams: {
          type: "object",
          description: "Required only for read_lines. Omit for every other command.",
          required: ["startLine", "endLine"],
          properties: {
            includeLineNumbers: {
              type: "boolean",
              description: "Prefix each line with its line and column numbers. Defaults to false.",
            },
            startLine: {
              type: "integer",
              minimum: 1,
              description: "First line, 1-based and inclusive. Use nextStartLine to continue.",
            },
            endLine: {
              type: "integer",
              minimum: 1,
              description: "Last line, 1-based and inclusive.",
            },
            startColumn: {
              type: "integer",
              minimum: 1,
              description:
                "1-based UTF-16 offset within startLine, default 1. Use nextStartColumn to continue within a long line.",
            },
          },
        },
        grepParams: {
          type: "object",
          description: "Required only for grep. Omit for every other command.",
          required: ["pattern"],
          properties: {
            includeLineNumbers: {
              type: "boolean",
              description: "Prefix each line with its line and column numbers. Defaults to false.",
            },
            pattern: {
              type: "string",
              description:
                "Non-empty literal string (up to 1,000 characters), not a regular expression.",
            },
            startLine: {
              type: "integer",
              minimum: 1,
              description:
                "First line, 1-based and inclusive; defaults to 1. Use nextStartLine to continue.",
            },
            endLine: {
              type: "integer",
              minimum: 1,
              description: "Last line, 1-based and inclusive; defaults to the end of the file.",
            },
          },
        },
      },
    },
    description:
      "Read files by id from <CHAT_ATTACHMENTS>. Run the help command for the parameters, limits and result format of every command.",
  },
  implementationType: "tm_internal",
  outputType: "respond_to_ai",
  system: true,
  internalPlugin: true,
};
