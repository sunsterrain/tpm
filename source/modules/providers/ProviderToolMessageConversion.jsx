import * as Lodash from "lodash";
import "../attachments/Base64DataUrlParser.jsx";
import "../chat/ContextWindowTruncation.jsx";
import "../attachments/AttachmentPromptFormatter.jsx";
import "../attachments/AttachmentTextExtraction.jsx";
import "../attachments/PresignedResourceFetch.jsx";
import { resolveApiOrigin } from "../ChatUtilities.jsx";
import "../state/PublicNetworkAddressValidation.jsx";
import "../attachments/AttachmentContentBuilders.jsx";
import {
  PROVIDER_TOOL_CALL_TYPE,
  PROVIDER_TOOL_IDS,
  PROVIDER_TOOL_CALL_RESULT_TYPE,
} from "./ProviderToolConstants.jsx";
const _ = ["bash_code_execution", "text_editor_code_execution"];
const items = [
  "bash_code_execution_tool_result",
  "text_editor_code_execution_tool_result",
];
const getAnthropicCodeExecutionOriginalCall = ({ block }) =>
  block
    ? block.type === PROVIDER_TOOL_CALL_TYPE &&
      block.name === PROVIDER_TOOL_IDS.ANTHROPIC_CODE_EXECUTION
      ? block.originalCall
      : block.type === PROVIDER_TOOL_CALL_RESULT_TYPE &&
          block.name === PROVIDER_TOOL_IDS.ANTHROPIC_CODE_EXECUTION
        ? block.originalResult
        : block
    : block;
const buildClaudeFileContentUrl = ({ endpoint, fileID }) => {
  const replaced =
    endpoint?.replace(/\/messages$/, "") || "https://api.anthropic.com/v1";
  const text = `${replaced}/files/${fileID}/content`;
  return text.startsWith("https://api.anthropic.com/")
    ? resolveApiOrigin() + `/api/claude/v1/files/${fileID}/content`
    : text;
};
import { handleContentEndpoint } from "./ProviderToolMessageConversionParts/handleContentEndpoint.jsx";
const convertAnthropicCodeExecutionContent = ({ content }) =>
  Array.isArray(content)
    ? content.map((item) => {
        if (item?.type === "server_tool_use" && _.includes(item?.name))
          return {
            type: PROVIDER_TOOL_CALL_TYPE,
            id: item.id,
            name: PROVIDER_TOOL_IDS.ANTHROPIC_CODE_EXECUTION,
            input: {
              code: ((toolCallBlock) => {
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
              })(item),
            },
            originalCall: item,
          };
        if (items.includes(item?.type)) {
          const options = {
            stdout: item.content?.stdout || "",
            stderr: item.content?.stderr || "",
          };
          return {
            type: PROVIDER_TOOL_CALL_RESULT_TYPE,
            callID: item.tool_use_id,
            name: PROVIDER_TOOL_IDS.ANTHROPIC_CODE_EXECUTION,
            output: options,
            originalResult: item,
          };
        }
        return item;
      })
    : content;
const claudeMessageFields = {
  user: ["role", "content"],
  assistant: ["role", "content"],
  system: ["role", "content"],
};
const CONTENT_BLOCK_KEYS = {
  text: ["type", "text", "cache_control", "citations"],
  image: ["type", "source", "cache_control"],
  document: [
    "type",
    "source",
    "cache_control",
    "citations",
    "context",
    "title",
  ],
  search_result: [
    "type",
    "content",
    "source",
    "title",
    "cache_control",
    "citations",
  ],
  thinking: ["type", "thinking", "signature"],
  redacted_thinking: ["type", "data"],
  tool_use: ["type", "id", "name", "input", "cache_control", "caller"],
  tool_result: ["type", "tool_use_id", "content", "cache_control", "is_error"],
  server_tool_use: ["type", "id", "name", "input", "cache_control", "caller"],
  web_search_tool_result: [
    "type",
    "tool_use_id",
    "content",
    "cache_control",
    "caller",
  ],
  web_fetch_tool_result: [
    "type",
    "tool_use_id",
    "content",
    "cache_control",
    "caller",
  ],
  code_execution_tool_result: [
    "type",
    "tool_use_id",
    "content",
    "cache_control",
  ],
  bash_code_execution_tool_result: [
    "type",
    "tool_use_id",
    "content",
    "cache_control",
  ],
  text_editor_code_execution_tool_result: [
    "type",
    "tool_use_id",
    "content",
    "cache_control",
  ],
  tool_search_tool_result: ["type", "tool_use_id", "content", "cache_control"],
  container_upload: ["type", "file_id", "cache_control"],
  mid_conv_system: ["type", "content", "cache_control"],
  tool_reference: ["type", "tool_name", "cache_control"],
};
const SOURCE_KEYS = {
  base64: ["type", "media_type", "data"],
  url: ["type", "url"],
  text: ["type", "media_type", "data"],
  content: ["type", "content"],
};
const CALLER_KEYS = {
  direct: ["type"],
  code_execution_20250825: ["type", "tool_id"],
  code_execution_20260120: ["type", "tool_id"],
};
const sanitizeClaudeContentBlocks = (content = [], { role } = {}) =>
  content
    .map((item) =>
      (({ block, role }) => {
        let cache_control;
        let caller;
        if (
          (role === "assistant" && block?.type === "image") ||
          (block?.type === "text" &&
            typeof block.text == "string" &&
            !block.text.trim())
        )
          return null;
        const contentBlockKey = CONTENT_BLOCK_KEYS[block?.type];
        if (!contentBlockKey) return null;
        const pickedBlock = Lodash.default.pickBy(
          Lodash.default.pick(block, contentBlockKey),
          (fieldValue) => fieldValue != null,
        );
        if (pickedBlock.cache_control) {
          pickedBlock.cache_control = (cache_control =
            pickedBlock.cache_control)
            ? Lodash.default.pickBy(
                Lodash.default.pick(cache_control, ["type", "ttl"]),
                (fieldValue) => fieldValue != null,
              )
            : cache_control;
        }
        if (pickedBlock.source) {
          pickedBlock.source = ((blockSource) => {
            if (!blockSource || typeof blockSource != "object")
              return blockSource;
            const message = Lodash.default.pickBy(
              Lodash.default.pick(
                blockSource,
                SOURCE_KEYS[blockSource.type] || [],
              ),
              (fieldValue) => fieldValue != null,
            );
            if (Array.isArray(message.content)) {
              message.content = sanitizeClaudeContentBlocks(message.content);
            }
            return message;
          })(pickedBlock.source);
        }
        if (pickedBlock.caller) {
          pickedBlock.caller =
            (caller = pickedBlock.caller) && typeof caller == "object"
              ? Lodash.default.pickBy(
                  Lodash.default.pick(caller, CALLER_KEYS[caller.type] || []),
                  (fieldValue) => fieldValue != null,
                )
              : caller;
        }
        if (
          Array.isArray(pickedBlock.content) &&
          block.type !== "web_search_tool_result"
        ) {
          pickedBlock.content = sanitizeClaudeContentBlocks(
            pickedBlock.content,
          );
        }
        return pickedBlock;
      })({
        block: item,
        role,
      }),
    )
    .filter(Boolean);
import "./ProviderToolMessageConversionParts/handleBlockCacheController.jsx";
import { handleMessagesCacheController } from "./ProviderToolMessageConversionParts/handleMessagesCacheController.jsx";
const IGNORED_STREAM_LINES = [": OPENROUTER PROCESSING"];
const ProviderToolMessageConversion = (
  props,
  message2,
  json,
  onUpdate,
  onError,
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
      if (props === "message_start") {
        const message = error.message;
        for (const key in message) message2[key] = message[key];
      } else if (props === "message_delta") {
        const delta = error?.delta;
        for (const key in delta) message2[key] = delta[key];
        for (const key in error.usage) {
          message2.usage = message2.usage || {};
          message2.usage[key] = error.usage[key];
        }
      } else if (props === "content_block_delta") {
        const delta = error?.delta;
        if (delta?.type === "text_delta") {
          if (typeof message2.content == "string")
            message2.content += delta.text;
          else {
            const lastBlock = message2.content[message2.content.length - 1];
            lastBlock.text += delta.text;
          }
        } else if (delta?.type === "citations_delta") {
          if (typeof message2.content == "string");
          else {
            const lastBlock = message2.content[message2.content.length - 1];
            if (!Array.isArray(lastBlock.citations)) {
              lastBlock.citations = [];
            }
            if (delta.citation) {
              lastBlock.citations.push(delta.citation);
            }
          }
        } else if (delta?.type === "input_json_delta") {
          const lastBlock = message2.content[message2.content.length - 1];
          lastBlock.input_json_string = lastBlock.input_json_string || "";
          lastBlock.input_json_string += delta.partial_json;
        } else if (delta?.type === "thinking_delta") {
          const lastBlock = message2.content[message2.content.length - 1];
          lastBlock.thinking += delta.thinking || "";
          if (!lastBlock._reasoning_start) {
            lastBlock._reasoning_start = Date.now();
          }
        } else if (delta?.type === "signature_delta") {
          const lastBlock = message2.content[message2.content.length - 1];
          lastBlock.signature += delta.signature || "";
        }
      } else if (props === "content_block_start") {
        const content_block = error.content_block;
        message2.content = message2.content || [];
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
        message2.content.push(content_block);
      } else if (props === "content_block_stop") {
        const message = message2.content[message2.content.length - 1];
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
      onUpdate(message2);
      return message2?.stop_reason;
    } catch (error) {
      console.error("stream error", error);
    }
  }
};
export {
  buildClaudeFileContentUrl,
  getAnthropicCodeExecutionOriginalCall,
  claudeMessageFields,
  sanitizeClaudeContentBlocks,
};
export { convertAnthropicCodeExecutionContent, handleContentEndpoint };
export { handleMessagesCacheController };
export { ProviderToolMessageConversion };
