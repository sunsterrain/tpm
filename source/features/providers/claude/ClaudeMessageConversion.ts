import * as Lodash from "lodash";
import { resolveApiOrigin } from "../../../services/api/appUrls.ts";
import {
  PROVIDER_TOOL_CALL_TYPE,
  PROVIDER_TOOL_IDS,
  PROVIDER_TOOL_CALL_RESULT_TYPE,
} from "../ProviderToolConstants.ts";
import type { Attachment, ContentPart, Message } from "../../../shared/types";

const CODE_EXECUTION_TOOL_NAMES = ["bash_code_execution", "text_editor_code_execution"];
const CODE_EXECUTION_RESULT_TYPES = [
  "bash_code_execution_tool_result",
  "text_editor_code_execution_tool_result",
];

export const getAnthropicCodeExecutionOriginalCall = ({ block }: { block: Attachment }) =>
  block
    ? block.type === PROVIDER_TOOL_CALL_TYPE &&
      block.name === PROVIDER_TOOL_IDS.ANTHROPIC_CODE_EXECUTION
      ? block.originalCall
      : block.type === PROVIDER_TOOL_CALL_RESULT_TYPE &&
          block.name === PROVIDER_TOOL_IDS.ANTHROPIC_CODE_EXECUTION
        ? block.originalResult
        : block
    : block;

export const buildClaudeFileContentUrl = ({
  endpoint,
  fileID,
}: {
  endpoint: string | null | undefined;
  fileID: string;
}) => {
  const baseURL = endpoint?.replace(/\/messages$/, "") || "https://api.anthropic.com/v1";
  const fileURL = `${baseURL}/files/${fileID}/content`;
  return fileURL.startsWith("https://api.anthropic.com/")
    ? resolveApiOrigin() + `/api/claude/v1/files/${fileID}/content`
    : fileURL;
};

function getCodeFromToolCall(toolCallBlock: ContentPart) {
  const name = toolCallBlock?.name;
  const input = toolCallBlock?.input;
  if (name === "bash_code_execution") return input?.command || "";
  if (name === "text_editor_code_execution") {
    if (input?.file_text) return input.file_text;
    const command = input?.command || "";
    const path = input?.path || "";
    return `${command} ${path}`.trim();
  }
  return "";
}

export const convertAnthropicCodeExecutionContent = ({
  content,
}: {
  content: string | ContentPart[] | null | undefined;
}) =>
  Array.isArray(content)
    ? content.map((originalCall) => {
        if (
          originalCall?.type === "server_tool_use" &&
          CODE_EXECUTION_TOOL_NAMES.includes(originalCall?.name!)
        )
          return {
            type: PROVIDER_TOOL_CALL_TYPE,
            id: originalCall.id,
            name: PROVIDER_TOOL_IDS.ANTHROPIC_CODE_EXECUTION,
            input: {
              code: getCodeFromToolCall(originalCall),
            },
            originalCall,
          };
        if (CODE_EXECUTION_RESULT_TYPES.includes(originalCall?.type)) {
          const executionResult = {
            stdout: originalCall.content?.stdout || "",
            stderr: originalCall.content?.stderr || "",
          };
          return {
            type: PROVIDER_TOOL_CALL_RESULT_TYPE,
            callID: originalCall.tool_use_id,
            name: PROVIDER_TOOL_IDS.ANTHROPIC_CODE_EXECUTION,
            output: executionResult,
            originalResult: originalCall,
          };
        }
        return originalCall;
      })
    : content;

export const claudeMessageFields: Record<string, any> = {
  user: ["role", "content"],
  assistant: ["role", "content"],
  system: ["role", "content"],
};

const CONTENT_BLOCK_KEYS: Record<string, any> = {
  text: ["type", "text", "cache_control", "citations"],
  image: ["type", "source", "cache_control"],
  document: ["type", "source", "cache_control", "citations", "context", "title"],
  search_result: ["type", "content", "source", "title", "cache_control", "citations"],
  thinking: ["type", "thinking", "signature"],
  redacted_thinking: ["type", "data"],
  tool_use: ["type", "id", "name", "input", "cache_control", "caller"],
  tool_result: ["type", "tool_use_id", "content", "cache_control", "is_error"],
  server_tool_use: ["type", "id", "name", "input", "cache_control", "caller"],
  web_search_tool_result: ["type", "tool_use_id", "content", "cache_control", "caller"],
  web_fetch_tool_result: ["type", "tool_use_id", "content", "cache_control", "caller"],
  code_execution_tool_result: ["type", "tool_use_id", "content", "cache_control"],
  bash_code_execution_tool_result: ["type", "tool_use_id", "content", "cache_control"],
  text_editor_code_execution_tool_result: ["type", "tool_use_id", "content", "cache_control"],
  tool_search_tool_result: ["type", "tool_use_id", "content", "cache_control"],
  container_upload: ["type", "file_id", "cache_control"],
  mid_conv_system: ["type", "content", "cache_control"],
  tool_reference: ["type", "tool_name", "cache_control"],
};

const SOURCE_KEYS: Record<string, any> = {
  base64: ["type", "media_type", "data"],
  url: ["type", "url"],
  text: ["type", "media_type", "data"],
  content: ["type", "content"],
};

const CALLER_KEYS: Record<string, any> = {
  direct: ["type"],
  code_execution_20250825: ["type", "tool_id"],
  code_execution_20260120: ["type", "tool_id"],
};

function sanitizeBlockSource(blockSource: ContentPart) {
  if (!blockSource || typeof blockSource != "object") return blockSource;
  const message = Lodash.default.pickBy(
    Lodash.default.pick(blockSource, SOURCE_KEYS[blockSource.type] || []),
    (fieldValue: any) => fieldValue != null,
  );
  if (Array.isArray(message.content)) {
    message.content = sanitizeClaudeContentBlocks(message.content);
  }
  return message;
}

function pickClaudeContentBlock({ block, role }: { block: ContentPart; role: any }) {
  let cache_control;
  let caller;
  if (
    (role === "assistant" && block?.type === "image") ||
    (block?.type === "text" && typeof block.text == "string" && !block.text.trim())
  )
    return null;
  const contentBlockKey = CONTENT_BLOCK_KEYS[block?.type];
  if (!contentBlockKey) return null;
  const pickedBlock = Lodash.default.pickBy(
    Lodash.default.pick(block, contentBlockKey),
    (fieldValue: any) => fieldValue != null,
  );
  if (pickedBlock.cache_control) {
    cache_control = pickedBlock.cache_control;
    pickedBlock.cache_control = cache_control
      ? Lodash.default.pickBy(
          Lodash.default.pick(cache_control, ["type", "ttl"]),
          (fieldValue: any) => fieldValue != null,
        )
      : cache_control;
  }
  if (pickedBlock.source) {
    pickedBlock.source = sanitizeBlockSource(pickedBlock.source);
  }
  if (pickedBlock.caller) {
    caller = pickedBlock.caller;
    pickedBlock.caller =
      caller && typeof caller == "object"
        ? Lodash.default.pickBy(
            Lodash.default.pick(caller, CALLER_KEYS[caller.type] || []),
            (fieldValue: any) => fieldValue != null,
          )
        : caller;
  }
  if (Array.isArray(pickedBlock.content) && block.type !== "web_search_tool_result") {
    pickedBlock.content = sanitizeClaudeContentBlocks(pickedBlock.content);
  }
  return pickedBlock;
}

export const sanitizeClaudeContentBlocks = (content: any[] = [], { role }: { role?: any } = {}) =>
  content
    .map((block) =>
      pickClaudeContentBlock({
        block,
        role,
      }),
    )
    .filter(Boolean);

const IGNORED_STREAM_LINES = [": OPENROUTER PROCESSING"];
/** The answer being built up while Claude's stream comes in. */
export interface StreamedMessage {
  content: string | Record<string, any>[];
  [field: string]: any;
}

const getLastBlock = ({ content }: StreamedMessage) =>
  content[content.length - 1] as Record<string, any>;

export const applyClaudeStreamEvent = (
  eventType: string,
  streamedMessage: StreamedMessage,
  json: string,
  onUpdate: (message: Message) => void,
  onError: (...args: any[]) => any,
) => {
  let error;
  if (json.trim()) {
    try {
      if (IGNORED_STREAM_LINES.includes(json.trim())) return;
      error = JSON.parse(json);
      if (error.error) {
        let text = "";
        text =
          error.error.type === "server_error"
            ? "Claude is currently experiencing a server error. This could be a temporary issue caused by high demand. Please try again. Original error message: " +
              error.error.message
            : "Claude is currently experiencing a problem. This could be a temporary issue caused by high demand. Please try again. Original error message: " +
              error.error.message;
        onError(Error(text));
        return;
      }
      if (eventType === "message_start") {
        const message = error.message;
        for (const key in message) streamedMessage[key] = message[key];
      } else if (eventType === "message_delta") {
        const delta = error?.delta;
        for (const key in delta) streamedMessage[key] = delta[key];
        for (const key in error.usage) {
          streamedMessage.usage = streamedMessage.usage || {};
          streamedMessage.usage[key] = error.usage[key];
        }
      } else if (eventType === "content_block_delta") {
        const delta = error?.delta;
        if (delta?.type === "text_delta") {
          if (typeof streamedMessage.content == "string") streamedMessage.content += delta.text;
          else {
            const lastBlock = getLastBlock(streamedMessage);
            lastBlock.text += delta.text;
          }
        } else if (delta?.type === "citations_delta") {
          if (typeof streamedMessage.content != "string") {
            const lastBlock = getLastBlock(streamedMessage);
            if (!Array.isArray(lastBlock.citations)) {
              lastBlock.citations = [];
            }
            if (delta.citation) {
              lastBlock.citations.push(delta.citation);
            }
          }
        } else if (delta?.type === "input_json_delta") {
          const lastBlock = getLastBlock(streamedMessage);
          lastBlock.input_json_string = lastBlock.input_json_string || "";
          lastBlock.input_json_string += delta.partial_json;
        } else if (delta?.type === "thinking_delta") {
          const lastBlock = getLastBlock(streamedMessage);
          lastBlock.thinking += delta.thinking || "";
          if (!lastBlock._reasoning_start) {
            lastBlock._reasoning_start = Date.now();
          }
        } else if (delta?.type === "signature_delta") {
          const lastBlock = getLastBlock(streamedMessage);
          lastBlock.signature += delta.signature || "";
        }
      } else if (eventType === "content_block_start") {
        const content_block = error.content_block;
        streamedMessage.content = streamedMessage.content || [];
        if (content_block?.type === "thinking") {
          content_block._reasoning_start = Date.now();
        }
        if (
          content_block &&
          content_block.type === "text" &&
          !Array.isArray(content_block.citations)
        ) {
          content_block.citations = [];
        }
        (streamedMessage.content as Record<string, any>[]).push(content_block);
      } else if (eventType === "content_block_stop") {
        const message = getLastBlock(streamedMessage);
        if (typeof message.input_json_string == "string") {
          try {
            if (message.input_json_string) {
              message.input = JSON.parse(message.input_json_string);
            }
            delete message.input_json_string;
          } catch (error) {
            console.error("error parsing input_json_string", error);
          }
        }
        if (message._reasoning_start && !message._reasoning_finish) {
          message._reasoning_finish = Date.now();
        }
      }
      onUpdate(streamedMessage as unknown as Message);
      return streamedMessage?.stop_reason;
    } catch (error) {
      console.error("stream error", error);
    }
  }
};
