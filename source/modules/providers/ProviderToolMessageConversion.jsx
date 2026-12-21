import * as Lodash from "lodash";
import "../attachments/Base64DataUrlParser.jsx";
import "../chat/ContextWindowTruncation.jsx";
import "../attachments/AttachmentPromptFormatter.jsx";
import { AttachmentTextExtractionApi as AttachmentTextExtractionApiImport } from "../attachments/AttachmentTextExtraction.jsx";
import { PresignedResourceFetchApi as PresignedResourceFetchApiImport } from "../attachments/PresignedResourceFetch.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { resolveApiOrigin } from "../ChatUtilities.jsx";
import { UuidUtilitiesApi as UuidUtilitiesApiImport } from "../state/UuidUtilities.jsx";
import { PublicNetworkAddressValidationApi as PublicNetworkAddressValidationApiImport } from "../state/PublicNetworkAddressValidation.jsx";
import { AttachmentContentBuildersApi as AttachmentContentBuildersApiImport } from "../attachments/AttachmentContentBuilders.jsx";
import {
  PROVIDER_TOOL_CALL_TYPE,
  PROVIDER_TOOL_IDS,
  PROVIDER_TOOL_CALL_RESULT_TYPE,
} from "./ProviderToolConstants.jsx";
var AttachmentTextExtractionApi = AttachmentTextExtractionApiImport;
var PresignedResourceFetchApi = PresignedResourceFetchApiImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
var UuidUtilitiesApi = UuidUtilitiesApiImport;
var PublicNetworkAddressValidationApi = PublicNetworkAddressValidationApiImport;
var AttachmentContentBuildersApi = AttachmentContentBuildersApiImport;
let _ = ["bash_code_execution", "text_editor_code_execution"];
let items = [
  "bash_code_execution_tool_result",
  "text_editor_code_execution_tool_result",
];
let getAnthropicCodeExecutionOriginalCall = ({ block }) =>
  block
    ? block.type === PROVIDER_TOOL_CALL_TYPE &&
      block.name === PROVIDER_TOOL_IDS.ANTHROPIC_CODE_EXECUTION
      ? block.originalCall
      : block.type === PROVIDER_TOOL_CALL_RESULT_TYPE &&
          block.name === PROVIDER_TOOL_IDS.ANTHROPIC_CODE_EXECUTION
        ? block.originalResult
        : block
    : block;
let buildClaudeFileContentUrl = ({ endpoint, fileID }) => {
  let replaced =
      endpoint?.replace(/\/messages$/, "") || "https://api.anthropic.com/v1",
    text = `${replaced}/files/${fileID}/content`;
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
              code: ((value) => {
                let name = value?.name,
                  input = value?.input;
                if ("bash_code_execution" === name) return input?.command || "";
                if ("text_editor_code_execution" === name) {
                  if (input?.file_text) return input.file_text;
                  let command = input?.command || "",
                    path = input?.path || "";
                  return `${command} ${path}`.trim();
                }
                return "";
              })(item),
            },
            originalCall: item,
          };
        if (items.includes(item?.type)) {
          let options = {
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
let claudeMessageFields = {
  user: ["role", "content"],
  assistant: ["role", "content"],
  system: ["role", "content"],
};
let options2 = {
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
let options3 = {
  base64: ["type", "media_type", "data"],
  url: ["type", "url"],
  text: ["type", "media_type", "data"],
  content: ["type", "content"],
};
let options4 = {
  direct: ["type"],
  code_execution_20250825: ["type", "tool_id"],
  code_execution_20260120: ["type", "tool_id"],
};
let sanitizeClaudeContentBlocks = (items2 = [], { role } = {}) =>
  items2
    .map((item) =>
      (({ block, role: role2 }) => {
        var cache_control, object;
        if (
          ("assistant" === role2 && block?.type === "image") ||
          (block?.type === "text" &&
            "string" == typeof block.text &&
            !block.text.trim())
        )
          return null;
        let options2Entry = options2[block?.type];
        if (!options2Entry) return null;
        let value = Lodash.default.pickBy(
          Lodash.default.pick(block, options2Entry),
          (value2) => null != value2,
        );
        value.cache_control &&
          (value.cache_control = (cache_control = value.cache_control)
            ? Lodash.default.pickBy(
                Lodash.default.pick(cache_control, ["type", "ttl"]),
                (value2) => null != value2,
              )
            : cache_control);
        value.source &&
          (value.source = ((object2) => {
            if (!object2 || "object" != typeof object2) return object2;
            let value2 = Lodash.default.pickBy(
              Lodash.default.pick(object2, options3[object2.type] || []),
              (value3) => null != value3,
            );
            Array.isArray(value2.content) &&
              (value2.content = sanitizeClaudeContentBlocks(value2.content));
            return value2;
          })(value.source));
        value.caller &&
          (value.caller =
            (object = value.caller) && "object" == typeof object
              ? Lodash.default.pickBy(
                  Lodash.default.pick(object, options4[object.type] || []),
                  (value2) => null != value2,
                )
              : object);
        Array.isArray(value.content) &&
          "web_search_tool_result" !== block.type &&
          (value.content = sanitizeClaudeContentBlocks(value.content));
        return value;
      })({
        block: item,
        role,
      }),
    )
    .filter(Boolean);
import "./ProviderToolMessageConversionParts/handleBlockCacheController.jsx";
import { handleMessagesCacheController } from "./ProviderToolMessageConversionParts/handleMessagesCacheController.jsx";
let items3 = [": OPENROUTER PROCESSING"];
const ProviderToolMessageConversion = (
  props,
  value,
  json,
  callback,
  callback2,
) => {
  let value2;
  if (json.trim())
    try {
      if (items3.includes(json.trim())) return;
      if ((value2 = JSON.parse(json)).error) {
        let text = "";
        text =
          "server_error" === value2.error.type
            ? "Claude is currently experiencing a server error. This could be a temporary issue caused by high demand. Please try again. Original error message: " +
              value2.error.message
            : "Claude is currently experiencing a problem. This could be a temporary issue caused by high demand. Please try again. Original error message: " +
              value2.error.message;
        callback2(Error(text));
        return;
      }
      if ("message_start" === props) {
        let message = value2.message;
        for (let key in message) value[key] = message[key];
      } else if ("message_delta" === props) {
        let delta = value2?.delta;
        for (let key in delta) value[key] = delta[key];
        for (let key in value2.usage) {
          value.usage = value.usage || {};
          value.usage[key] = value2.usage[key];
        }
      } else if ("content_block_delta" === props) {
        let delta = value2?.delta;
        if (delta?.type === "text_delta") {
          if ("string" == typeof value.content) value.content += delta.text;
          else {
            let value3 = value.content[value.content.length - 1];
            value3.text += delta.text;
          }
        } else if (delta?.type === "citations_delta") {
          if ("string" == typeof value.content);
          else {
            let value3 = value.content[value.content.length - 1];
            Array.isArray(value3.citations) || (value3.citations = []);
            delta.citation && value3.citations.push(delta.citation);
          }
        } else if (delta?.type === "input_json_delta") {
          let value3 = value.content[value.content.length - 1];
          value3.input_json_string = value3.input_json_string || "";
          value3.input_json_string += delta.partial_json;
        } else if (delta?.type === "thinking_delta") {
          let value3 = value.content[value.content.length - 1];
          value3.thinking += delta.thinking || "";
          value3._reasoning_start || (value3._reasoning_start = Date.now());
        } else if (delta?.type === "signature_delta") {
          let value3 = value.content[value.content.length - 1];
          value3.signature += delta.signature || "";
        }
      } else if ("content_block_start" === props) {
        let content_block = value2.content_block;
        value.content = value.content || [];
        content_block?.type === "thinking" &&
          (content_block._reasoning_start = Date.now());
        content_block &&
          "text" === content_block.type &&
          !Array.isArray(content_block.citations) &&
          (content_block.citations = []);
        value.content.push(content_block);
      } else if ("content_block_stop" === props) {
        let value3 = value.content[value.content.length - 1];
        if ("string" == typeof value3.input_json_string)
          try {
            value3.input_json_string &&
              (value3.input = JSON.parse(value3.input_json_string));
            delete value3.input_json_string;
          } catch (error) {
            console.error("error parsing input_json_string", error);
          }
        value3._reasoning_start &&
          !value3._reasoning_finish &&
          (value3._reasoning_finish = Date.now());
      }
      callback(value);
      return value?.stop_reason;
    } catch (error) {
      console.error("stream error", error);
    }
};
export {
  buildClaudeFileContentUrl,
  PublicNetworkAddressValidationApi,
  AttachmentContentBuildersApi,
  UuidUtilitiesApi,
  PresignedResourceFetchApi,
  AttachmentTextExtractionApi,
  getAnthropicCodeExecutionOriginalCall,
  ChatUtilitiesApi,
  claudeMessageFields,
  sanitizeClaudeContentBlocks,
};
export { convertAnthropicCodeExecutionContent, handleContentEndpoint };
export { handleMessagesCacheController };
export { ProviderToolMessageConversion };
