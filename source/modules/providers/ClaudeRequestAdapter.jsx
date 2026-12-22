import "lodash";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { md5Hash } from "../ChatUtilities.jsx";
import "../attachments/TextRangeExtractor.jsx";
import { captureException } from "@sentry/browser";
import {
  formatSearchLabel,
  formatReadPageLabel,
} from "../chat/WebSearchActionLabels.jsx";
import { PublicNetworkAddressValidationApi as PublicNetworkAddressValidationApiImport } from "../state/PublicNetworkAddressValidation.jsx";
import { convertAnthropicCodeExecutionContent } from "./ProviderToolMessageConversion.jsx";
import "../chat/ContextWindowTruncation.jsx";
import { ApplicationConstants } from "../state/ApplicationConstants.jsx";
import { ProviderCatalogApi as ProviderCatalogApiImport } from "../ProviderCatalog.jsx";
import "./OpenAIChatCompletionsAdapter.jsx";
import { uuidv4 } from "../state/UuidUtilities.jsx";
import { ToolboxSection6 as ToolboxSection6Import } from "../Toolbox.jsx";
import "../attachments/Base64DataUrlParser.jsx";
import { PresignedResourceFetchApi as PresignedResourceFetchApiImport } from "../attachments/PresignedResourceFetch.jsx";
import { AttachmentTextExtractionApi as AttachmentTextExtractionApiImport } from "../attachments/AttachmentTextExtraction.jsx";
import { parseAttachmentWithCache } from "../attachments/AttachmentTextExtraction.jsx";
import "../attachments/AttachmentPromptFormatter.jsx";
import {
  PROVIDER_TOOL_CALL_TYPE,
  PROVIDER_TOOL_IDS,
  PROVIDER_TOOL_CALL_RESULT_TYPE,
} from "./ProviderToolConstants.jsx";
import {
  getExtensionFromMimeType,
  textToBase64,
} from "../attachments/AttachmentContentBuilders.jsx";
import * as FastJsonStableStringify from "fast-json-stable-stringify";
import "../agents/MemoryCommandRuntime.jsx";
var ChatUtilitiesApi = ChatUtilitiesApiImport;
var PublicNetworkAddressValidationApi = PublicNetworkAddressValidationApiImport;
var ProviderCatalogApi = ProviderCatalogApiImport;
let claudeNetworkErrorMessage =
  "Something went wrong. This could be a temporary network connection issue. Please try again or contact support. Opening the console might help clarifying the issue.";
let claudeParameterDefinitions = [
  {
    name: "temperature",
    keyName: "temperature",
    type: "number",
    min: 0,
    max: 1,
  },
  {
    name: "topP",
    keyName: "top_p",
    type: "number",
  },
  {
    name: "topK",
    keyName: "top_k",
    type: "number",
  },
  {
    name: "maxTokens",
    keyName: "max_tokens",
    type: "number",
  },
  {
    name: "reasoningEffort",
    transformer: "claudeThinkingBudget",
  },
];
let buildAnthropicWebSearchCalls = (value) => {
  try {
    return (({ content }) => {
      if (!Array.isArray(content)) return null;
      let mapped = content
        .filter(
          (item) =>
            item?.type === "server_tool_use" &&
            (item?.name === "web_search" || item?.name === "web_fetch"),
        )
        .map((item, index) => {
          let formatSearchLabelResult,
            id = typeof item?.id == "string" ? item.id : undefined,
            name = item?.name;
          if (name === "web_search") {
            let query =
              typeof item?.input?.query == "string"
                ? item.input.query
                : undefined;
            formatSearchLabelResult = query
              ? formatSearchLabel(query)
              : undefined;
          } else if (name === "web_fetch") {
            let url =
              typeof item?.input?.url == "string" ? item.input.url : undefined;
            formatSearchLabelResult = url
              ? formatReadPageLabel(url)
              : undefined;
          }
          return {
            id: `aws_call_${md5Hash(id || `${index}:${formatSearchLabelResult || ""}`)}`,
            provider: "anthropic",
            toolName: name,
            ...(formatSearchLabelResult
              ? {
                  description: formatSearchLabelResult,
                }
              : {}),
          };
        });
      return mapped.length > 0
        ? {
            version: 1,
            calls: mapped,
          }
        : null;
    })({
      content: value,
    });
  } catch (error) {
    console.error("Failed to build webSearch (anthropic)", error);
    captureException(error);
    return null;
  }
};
let transformAnthropicCodeExecution = (value) => {
  try {
    return convertAnthropicCodeExecutionContent({
      content: value,
    });
  } catch (error) {
    console.error("Failed to transform codeExecution (anthropic)", error);
    captureException(error);
    return value;
  }
};
let mergeTextContentsWithCitations = (value) => {
  try {
    if (!Array.isArray(value)) return value;
    let items = [],
      value2 = null,
      callback = () => {
        value2 && value2.text && items.push(value2);
        value2 = null;
      };
    for (let item of value) {
      if (item.type !== "text") {
        callback();
        items.push(item);
        continue;
      }
      value2 ||
        (value2 = {
          type: "text",
          text: "",
        });
      value2.text += item.text || "";
      if (!Array.isArray(item.citations) || !item.citations?.length) continue;
      value2.textAnnotations = value2.textAnnotations || [];
      let options = {
        type: "tm_web_search_source",
        apiType: "anthropic",
        startIndex: value2.text.length - (item.text ? item.text.length : 0),
        endIndex: value2.text.length,
        sources: [],
        originalAnnotation: item.citations,
      };
      for (let item2 of item.citations)
        options.sources.push({
          title: item2.title,
          url: item2.url,
          snippet: item2.cited_text,
        });
      value2.textAnnotations.push(options);
    }
    callback();
    return items;
  } catch (error) {
    console.error("Failed to merge text contents with citations", error);
    captureException(error);
    return value;
  }
};
import { requestClaudeCompletion } from "./ClaudeRequestAdapterParts/requestClaudeCompletion.jsx";
var ToolboxSection6 = ToolboxSection6Import;
var PresignedResourceFetchApi = PresignedResourceFetchApiImport;
var AttachmentTextExtractionApi = AttachmentTextExtractionApiImport;
let mediaMimePrefixes = ["image/", "audio/", "video/"];
let documentMimeTypes = new Set([
  "application/rtf",
  "application/msword",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.template",
  "application/vnd.oasis.opendocument.text",
  "application/vnd.oasis.opendocument.presentation",
  "application/vnd.oasis.opendocument.spreadsheet",
]);
let resolveMetaBlobText = async (
  text,
  items,
  { cacheController, blobStorageController },
) => {
  if (!text) return null;
  if (typeof text == "string") return text;
  if (typeof text != "object" || !text.metaBlobID) return null;
  let found = items?.find((item) => item.id === text.metaBlobID);
  if (!found) return null;
  let { rawText } = await parseAttachmentWithCache(found, {
    cacheController,
    blobStorageController,
  });
  return rawText;
};
let handleMessageCacheController = async ({
  message,
  cacheController,
  blobStorageController,
}) => {
  let items = message.reasoning_content?.trim()
      ? [
          {
            text: message.reasoning_content,
            thought: true,
          },
        ]
      : [],
    items2 = Array.isArray(message.content)
      ? message.content.filter(
          (item) => item.type === "text" && !item.text && item.thoughtSignature,
        )
      : [];
  return [
    ...items,
    ...(
      await Promise.all(
        items2.map(async (item) => ({
          text: "",
          thoughtSignature: await resolveMetaBlobText(
            item.thoughtSignature,
            message.metaBlobs,
            {
              cacheController,
              blobStorageController,
            },
          ),
        })),
      )
    ).filter((item) => item.thoughtSignature),
  ];
};
import "./ClaudeRequestAdapterParts/handleMessagesCacheController.jsx";
let callback2 = (value, value2) => {
  if (Array.isArray(value)) {
    let mapped = value.map((item) => callback2(item));
    return ["enum", "required", "type"].includes(value2) &&
      mapped.every(
        (item) =>
          item === null ||
          ["string", "number", "boolean"].includes(typeof item),
      )
      ? mapped.sort((left, right) => {
          let value3 = (0, FastJsonStableStringify.default)(left),
            value4 = (0, FastJsonStableStringify.default)(right);
          return value3 < value4 ? -1 : +(value3 > value4);
        })
      : mapped;
  }
  return value && typeof value == "object"
    ? Object.fromEntries(
        Object.keys(value)
          .sort()
          .map((item) => [item, callback2(value[item], item)]),
      )
    : value;
};
let normalizeToolParametersSchema = (object) => {
  if (
    !object ||
    typeof object != "object" ||
    Array.isArray(object) ||
    (!object.type && !object.anyOf && !object.oneOf && !object.allOf)
  )
    return null;
  let record = {};
  if (object.type) {
    if (
      ![
        "string",
        "number",
        "integer",
        "boolean",
        "array",
        "object",
        "null",
      ].includes(String(object.type).toLowerCase())
    )
      return null;
    record.type = object.type;
  }
  typeof object.description == "string" &&
    (record.description = object.description);
  typeof object.title == "string" && (record.title = object.title);
  object.enum !== undefined &&
    Array.isArray(object.enum) &&
    object.enum.every((item) => typeof item == "string") &&
    (record.enum = object.enum);
  if (typeof object.format == "string") {
    let lowerCased = object.format.toLowerCase();
    ({
      number: ["float", "double"],
      integer: ["int32", "int64"],
      string: ["enum", "date-time"],
    })[record.type]?.includes(lowerCased) && (record.format = lowerCased);
  }
  typeof object.nullable == "boolean" && (record.nullable = object.nullable);
  typeof object.nullable == "boolean" && (record.nullable = object.nullable);
  object.default !== undefined && (record.default = object.default);
  object.example !== undefined && (record.example = object.example);
  object.minLength !== undefined &&
    typeof object.minLength == "string" &&
    /^\d+$/.test(object.minLength) &&
    (record.minLength = object.minLength);
  object.maxLength !== undefined &&
    typeof object.maxLength == "string" &&
    /^\d+$/.test(object.maxLength) &&
    (record.maxLength = object.maxLength);
  typeof object.pattern == "string" && (record.pattern = object.pattern);
  typeof object.minimum == "number" && (record.minimum = object.minimum);
  typeof object.maximum == "number" && (record.maximum = object.maximum);
  ["anyOf", "oneOf", "allOf"].forEach((item) => {
    if (Array.isArray(object[item])) {
      let filtered = object[item]
        .map((item2) => normalizeToolParametersSchema(item2))
        .filter(Boolean);
      filtered.length > 0 && (record[item] = filtered);
    }
  });
  if (object.type === "object") {
    typeof object.minProperties == "string" &&
      /^\d+$/.test(object.minProperties) &&
      (record.minProperties = object.minProperties);
    typeof object.maxProperties == "string" &&
      /^\d+$/.test(object.maxProperties) &&
      (record.maxProperties = object.maxProperties);
    Array.isArray(object.propertyOrdering) &&
      object.propertyOrdering.every((item) => typeof item == "string") &&
      (record.propertyOrdering = object.propertyOrdering);
    record.properties = {};
    Object.keys(object.properties || {}).forEach((item) => {
      let toolParametersSchema = normalizeToolParametersSchema(
        object.properties[item],
      );
      toolParametersSchema && (record.properties[item] = toolParametersSchema);
    });
    Array.isArray(object.required) &&
      object.required.every((item) => typeof item == "string") &&
      (record.required = object.required.filter(
        (item) => record.properties[item],
      ));
  }
  if (object.type === "array") {
    typeof object.minItems == "string" &&
      /^\d+$/.test(object.minItems) &&
      (record.minItems = object.minItems);
    typeof object.maxItems == "string" &&
      /^\d+$/.test(object.maxItems) &&
      (record.maxItems = object.maxItems);
    record.items = normalizeToolParametersSchema(object.items) || {};
  }
  return Object.keys(record).length > 0 ? record : null;
};
const sortToolDefinitions = (value) =>
  Array.isArray(value)
    ? value
        .filter(Boolean)
        .map((item) =>
          JSON.parse((0, FastJsonStableStringify.default)(callback2(item))),
        )
        .sort((left, right) => {
          let name = left?.name || left?.function?.name || "",
            name2 = right?.name || right?.function?.name || "";
          if (name < name2) return -1;
          if (name > name2) return 1;
          let value2 = (0, FastJsonStableStringify.default)(left),
            value3 = (0, FastJsonStableStringify.default)(right);
          return value2 < value3 ? -1 : +(value2 > value3);
        })
    : [];
import { handleMessagesFunctions } from "./ClaudeRequestAdapterParts/handleMessagesFunctions.jsx";
const parseGeminiCandidates = (value) => {
  var finishReason;
  let items = [],
    parts = value.candidates?.[0]?.content?.parts || [],
    items2 = [],
    items3 = [],
    items4 = [],
    items5 = [];
  parts
    .filter((part) => !part.thought)
    .forEach((item, index) => {
      let id =
        item.functionCall?.id ||
        item.toolCall?.id ||
        item.toolResponse?.id ||
        (item.executableCode || item.codeExecutionResult
          ? value.responseId
          : uuidv4());
      items4.push({
        index: index,
        id: id,
        type: item.functionCall
          ? "functionCall"
          : item.text
            ? "text"
            : item.inlineData
              ? "inlineData"
              : item.toolCall
                ? "toolCall"
                : item.toolResponse
                  ? "toolResponse"
                  : item.executableCode
                    ? "executableCode"
                    : item.codeExecutionResult
                      ? "codeExecutionResult"
                      : Object.keys(item).find(
                          (item2) => item2 !== "thoughtSignature",
                        ) || "unknown",
      });
      if (item.functionCall) {
        let options = {
          id: id,
          type: "function",
          function: {
            name: item.functionCall.name,
            arguments: JSON.stringify(item.functionCall.args),
          },
          ...(item.thoughtSignature
            ? {
                thoughtSignature: item.thoughtSignature,
              }
            : {}),
        };
        items2.push(options);
        return;
      }
      if (typeof item.text == "string")
        return void items5.push({
          id: id,
          type: "text",
          text: item.text,
          ...(item.thoughtSignature
            ? {
                thoughtSignature: item.thoughtSignature,
              }
            : {}),
        });
      if (item.inlineData) {
        let text =
          `file-${Date.now()}` +
          (item.inlineData?.mimeType
            ? `.${getExtensionFromMimeType(item.inlineData?.mimeType)}`
            : "");
        item.inlineData.mimeType.startsWith("image/")
          ? items5.push({
              id: id,
              type: "tm_image_file",
              metadata: {
                name: text,
                type: item.inlineData.mimeType,
                base64: `data:${item.inlineData.mimeType};base64,${item.inlineData.data}`,
                ...(item.thoughtSignature
                  ? {
                      thoughtSignature: item.thoughtSignature,
                    }
                  : {}),
              },
            })
          : items5.push({
              id: id,
              type: "tm_blob_file",
              metadata: {
                name: text,
                base64: `data:${item.inlineData.mimeType};base64,${item.inlineData.data}`,
                ...(item.thoughtSignature
                  ? {
                      thoughtSignature: item.thoughtSignature,
                    }
                  : {}),
              },
            });
        return;
      }
      item.executableCode || item.codeExecutionResult
        ? items5.push(
            (({ part, id: id2 }) => {
              if (!part) return null;
              if (part.executableCode)
                return {
                  type: PROVIDER_TOOL_CALL_TYPE,
                  id: id2,
                  name: PROVIDER_TOOL_IDS.GEMINI_CODE_EXECUTION,
                  input: {
                    code: part.executableCode.code || "",
                  },
                  originalCall: part,
                  ...(part.thoughtSignature
                    ? {
                        thoughtSignature: part.thoughtSignature,
                      }
                    : {}),
                };
              if (part.codeExecutionResult) {
                let matches = part.codeExecutionResult.outcome === "OUTCOME_OK";
                return {
                  type: PROVIDER_TOOL_CALL_RESULT_TYPE,
                  callID: id2,
                  name: PROVIDER_TOOL_IDS.GEMINI_CODE_EXECUTION,
                  output: {
                    stdout: (matches && part.codeExecutionResult.output) || "",
                    stderr: matches
                      ? ""
                      : part.codeExecutionResult.output || "",
                  },
                  originalResult: part,
                };
              }
              return null;
            })({
              part: item,
              id: id,
            }),
          )
        : items3.push({
            id: id,
            ...item,
          });
    });
  items2.concat(items3).forEach((item) => {
    if (
      item.thoughtSignature &&
      item.thoughtSignature.length > ApplicationConstants
    ) {
      let uuidv4Result = uuidv4();
      items.push({
        id: uuidv4Result,
        type: "tm_blob_file",
        internalBlob: true,
        text: "[Gemini thought signature]",
        metadata: {
          name: `thought-signature-${item.id}.txt`,
          base64: textToBase64(item.thoughtSignature),
          fileFormat: "text",
          size: item.thoughtSignature.length,
        },
      });
      item.thoughtSignature = {
        metaBlobID: uuidv4Result,
      };
    }
  });
  items5.forEach((item) => {
    if (
      item.metadata?.thoughtSignature &&
      item.metadata?.thoughtSignature.length > ApplicationConstants
    ) {
      let uuidv4Result = uuidv4();
      items.push({
        id: uuidv4Result,
        type: "tm_blob_file",
        text: "[Gemini thought signature]",
        internalBlob: true,
        metadata: {
          name: `thought-signature-${item.id}.txt`,
          base64: textToBase64(item.metadata.thoughtSignature),
          fileFormat: "text",
          size: item.metadata?.thoughtSignature.length,
        },
      });
      item.metadata.thoughtSignature = {
        metaBlobID: uuidv4Result,
      };
    }
  });
  let joined = parts
      .filter((part) => part.thought && part.text)
      .map((item) => item.text)
      .join("\n\n"),
    groundingMetadata = value.candidates?.[0]?.groundingMetadata,
    promptTokenCount = value.usageMetadata?.promptTokenCount || 0,
    _ = value.usageMetadata?.candidatesTokenCount || 0,
    cachedContentTokenCount = value.usageMetadata?.cachedContentTokenCount || 0,
    tokenCount =
      value.usageMetadata?.candidatesTokensDetails?.find(
        (item) => item.modality === "IMAGE",
      )?.tokenCount || 0;
  return {
    content: items5,
    ...(items2.length > 0
      ? {
          tool_calls: items2,
        }
      : {}),
    ...(items3.length > 0
      ? {
          otherGeminiOutputs: items3,
        }
      : {}),
    ...(items4.length > 0
      ? {
          geminiOutputOrder: items4,
        }
      : {}),
    usage: value.usageMetadata
      ? {
          completion_tokens: _ - tokenCount,
          prompt_tokens: promptTokenCount - cachedContentTokenCount,
          total_tokens: value.usageMetadata?.totalTokenCount,
          cache_read_input_tokens: cachedContentTokenCount,
          thinking_tokens: value.usageMetadata?.thoughtsTokenCount || 0,
          image_completion_tokens: tokenCount,
        }
      : undefined,
    finish:
      (finishReason = value.candidates?.[0]?.finishReason) === "MAX_TOKENS"
        ? "length"
        : ["SAFETY", "PROHIBITED_CONTENT"].includes(finishReason)
          ? "incomplete"
          : finishReason,
    reasoning_content: joined,
    groundingMetadata: groundingMetadata,
    metaBlobs: items,
  };
};
export {
  ChatUtilitiesApi,
  ProviderCatalogApi,
  claudeParameterDefinitions,
  PublicNetworkAddressValidationApi,
  claudeNetworkErrorMessage,
  buildAnthropicWebSearchCalls,
  mergeTextContentsWithCitations,
  transformAnthropicCodeExecution,
  AttachmentTextExtractionApi,
  resolveMetaBlobText,
  handleMessageCacheController,
  PresignedResourceFetchApi,
  documentMimeTypes,
  mediaMimePrefixes,
  ToolboxSection6,
  normalizeToolParametersSchema,
};
export { requestClaudeCompletion };
export { sortToolDefinitions };
export { handleMessagesFunctions, parseGeminiCandidates };
