import "lodash";
import { md5Hash } from "../ChatUtilities.jsx";
import "../attachments/TextRangeExtractor.jsx";
import { captureException } from "@sentry/browser";
import {
  formatSearchLabel,
  formatReadPageLabel,
} from "../chat/WebSearchActionLabels.jsx";
import "../state/PublicNetworkAddressValidation.jsx";
import { convertAnthropicCodeExecutionContent } from "./ProviderToolMessageConversion.jsx";
import "../chat/ContextWindowTruncation.jsx";
import { ApplicationConstants } from "../state/ApplicationConstants.jsx";
import "../ProviderCatalog.jsx";
import "./OpenAIChatCompletionsAdapter.jsx";
import { v4 as uuidv4 } from "uuid";
import "../Toolbox.jsx";
import "../attachments/Base64DataUrlParser.jsx";
import "../attachments/PresignedResourceFetch.jsx";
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
import stableStringify from "fast-json-stable-stringify";
import "../agents/MemoryCommandRuntime.jsx";
const claudeNetworkErrorMessage =
  "Something went wrong. This could be a temporary network connection issue. Please try again or contact support. Opening the console might help clarifying the issue.";
const claudeParameterDefinitions = [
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
const buildAnthropicWebSearchCalls = (content) => {
  try {
    return (({ content }) => {
      if (!Array.isArray(content)) return null;
      const mapped = content
        .filter(
          (item) =>
            item?.type === "server_tool_use" &&
            (item?.name === "web_search" || item?.name === "web_fetch"),
        )
        .map((item, index) => {
          let formatSearchLabelResult;
          const id = typeof item?.id == "string" ? item.id : undefined;
          const name = item?.name;
          if (name === "web_search") {
            const query =
              typeof item?.input?.query == "string"
                ? item.input.query
                : undefined;
            formatSearchLabelResult = query
              ? formatSearchLabel(query)
              : undefined;
          } else if (name === "web_fetch") {
            const url =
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
      content,
    });
  } catch (error) {
    console.error("Failed to build webSearch (anthropic)", error);
    captureException(error);
    return null;
  }
};
const transformAnthropicCodeExecution = (content) => {
  try {
    return convertAnthropicCodeExecutionContent({
      content,
    });
  } catch (error) {
    console.error("Failed to transform codeExecution (anthropic)", error);
    captureException(error);
    return content;
  }
};
const mergeTextContentsWithCitations = (textContents) => {
  try {
    if (!Array.isArray(textContents)) return textContents;
    const items = [];
    let block = null;
    const flushTextBlock = () => {
      if (block && block.text) {
        items.push(block);
      }
      block = null;
    };
    for (const textContent of textContents) {
      if (textContent.type !== "text") {
        flushTextBlock();
        items.push(textContent);
        continue;
      }
      if (!block) {
        block = {
          type: "text",
          text: "",
        };
      }
      block.text += textContent.text || "";
      if (
        !Array.isArray(textContent.citations) ||
        !textContent.citations?.length
      )
        continue;
      block.textAnnotations = block.textAnnotations || [];
      const options = {
        type: "tm_web_search_source",
        apiType: "anthropic",
        startIndex:
          block.text.length - (textContent.text ? textContent.text.length : 0),
        endIndex: block.text.length,
        sources: [],
        originalAnnotation: textContent.citations,
      };
      for (const citation of textContent.citations)
        options.sources.push({
          title: citation.title,
          url: citation.url,
          snippet: citation.cited_text,
        });
      block.textAnnotations.push(options);
    }
    flushTextBlock();
    return items;
  } catch (error) {
    console.error("Failed to merge text contents with citations", error);
    captureException(error);
    return textContents;
  }
};
import { requestClaudeCompletion } from "./ClaudeRequestAdapterParts/requestClaudeCompletion.jsx";
const mediaMimePrefixes = ["image/", "audio/", "video/"];
const documentMimeTypes = new Set([
  "application/rtf",
  "application/msword",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.template",
  "application/vnd.oasis.opendocument.text",
  "application/vnd.oasis.opendocument.presentation",
  "application/vnd.oasis.opendocument.spreadsheet",
]);
const resolveMetaBlobText = async (
  text,
  items,
  { cacheController, blobStorageController },
) => {
  if (!text) return null;
  if (typeof text == "string") return text;
  if (typeof text != "object" || !text.metaBlobID) return null;
  const found = items?.find((item) => item.id === text.metaBlobID);
  if (!found) return null;
  const { rawText } = await parseAttachmentWithCache(found, {
    cacheController,
    blobStorageController,
  });
  return rawText;
};
const handleMessageCacheController = async ({
  message,
  cacheController,
  blobStorageController,
}) => {
  const items = message.reasoning_content?.trim()
    ? [
        {
          text: message.reasoning_content,
          thought: true,
        },
      ]
    : [];
  const filteredMessageContent = Array.isArray(message.content)
    ? message.content.filter(
        (item) => item.type === "text" && !item.text && item.thoughtSignature,
      )
    : [];
  return [
    ...items,
    ...(
      await Promise.all(
        filteredMessageContent.map(async (item) => ({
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
const cleanJsonSchema = (schema, parentKey) => {
  if (Array.isArray(schema)) {
    const mapped = schema.map((item) => cleanJsonSchema(item));
    return ["enum", "required", "type"].includes(parentKey) &&
      mapped.every(
        (item) =>
          item === null ||
          ["string", "number", "boolean"].includes(typeof item),
      )
      ? mapped.sort((left, right) => {
          const leftKey = stableStringify(left);
          const rightKey = stableStringify(right);
          return leftKey < rightKey ? -1 : +(leftKey > rightKey);
        })
      : mapped;
  }
  return schema && typeof schema == "object"
    ? Object.fromEntries(
        Object.keys(schema)
          .sort()
          .map((item) => [item, cleanJsonSchema(schema[item], item)]),
      )
    : schema;
};
const normalizeToolParametersSchema = (parameters) => {
  if (
    !parameters ||
    typeof parameters != "object" ||
    Array.isArray(parameters) ||
    (!parameters.type &&
      !parameters.anyOf &&
      !parameters.oneOf &&
      !parameters.allOf)
  )
    return null;
  const parameters2 = {};
  if (parameters.type) {
    if (
      ![
        "string",
        "number",
        "integer",
        "boolean",
        "array",
        "object",
        "null",
      ].includes(String(parameters.type).toLowerCase())
    )
      return null;
    parameters2.type = parameters.type;
  }
  if (typeof parameters.description == "string") {
    parameters2.description = parameters.description;
  }
  if (typeof parameters.title == "string") {
    parameters2.title = parameters.title;
  }
  if (
    parameters.enum !== undefined &&
    Array.isArray(parameters.enum) &&
    parameters.enum.every((item) => typeof item == "string")
  ) {
    parameters2.enum = parameters.enum;
  }
  if (typeof parameters.format == "string") {
    const lowerCased = parameters.format.toLowerCase();
    if (
      {
        number: ["float", "double"],
        integer: ["int32", "int64"],
        string: ["enum", "date-time"],
      }[parameters2.type]?.includes(lowerCased)
    ) {
      parameters2.format = lowerCased;
    }
  }
  if (typeof parameters.nullable == "boolean") {
    parameters2.nullable = parameters.nullable;
  }
  if (typeof parameters.nullable == "boolean") {
    parameters2.nullable = parameters.nullable;
  }
  if (parameters.default !== undefined) {
    parameters2.default = parameters.default;
  }
  if (parameters.example !== undefined) {
    parameters2.example = parameters.example;
  }
  if (
    parameters.minLength !== undefined &&
    typeof parameters.minLength == "string" &&
    /^\d+$/.test(parameters.minLength)
  ) {
    parameters2.minLength = parameters.minLength;
  }
  if (
    parameters.maxLength !== undefined &&
    typeof parameters.maxLength == "string" &&
    /^\d+$/.test(parameters.maxLength)
  ) {
    parameters2.maxLength = parameters.maxLength;
  }
  if (typeof parameters.pattern == "string") {
    parameters2.pattern = parameters.pattern;
  }
  if (typeof parameters.minimum == "number") {
    parameters2.minimum = parameters.minimum;
  }
  if (typeof parameters.maximum == "number") {
    parameters2.maximum = parameters.maximum;
  }
  ["anyOf", "oneOf", "allOf"].forEach((item) => {
    if (Array.isArray(parameters[item])) {
      const filtered = parameters[item]
        .map((parameters) => normalizeToolParametersSchema(parameters))
        .filter(Boolean);
      if (filtered.length > 0) {
        parameters2[item] = filtered;
      }
    }
  });
  if (parameters.type === "object") {
    if (
      typeof parameters.minProperties == "string" &&
      /^\d+$/.test(parameters.minProperties)
    ) {
      parameters2.minProperties = parameters.minProperties;
    }
    if (
      typeof parameters.maxProperties == "string" &&
      /^\d+$/.test(parameters.maxProperties)
    ) {
      parameters2.maxProperties = parameters.maxProperties;
    }
    if (
      Array.isArray(parameters.propertyOrdering) &&
      parameters.propertyOrdering.every((item) => typeof item == "string")
    ) {
      parameters2.propertyOrdering = parameters.propertyOrdering;
    }
    parameters2.properties = {};
    Object.keys(parameters.properties || {}).forEach((propertyKey) => {
      const toolParametersSchema = normalizeToolParametersSchema(
        parameters.properties[propertyKey],
      );
      if (toolParametersSchema) {
        parameters2.properties[propertyKey] = toolParametersSchema;
      }
    });
    if (
      Array.isArray(parameters.required) &&
      parameters.required.every((item) => typeof item == "string")
    ) {
      parameters2.required = parameters.required.filter(
        (item) => parameters2.properties[item],
      );
    }
  }
  if (parameters.type === "array") {
    if (
      typeof parameters.minItems == "string" &&
      /^\d+$/.test(parameters.minItems)
    ) {
      parameters2.minItems = parameters.minItems;
    }
    if (
      typeof parameters.maxItems == "string" &&
      /^\d+$/.test(parameters.maxItems)
    ) {
      parameters2.maxItems = parameters.maxItems;
    }
    parameters2.items = normalizeToolParametersSchema(parameters.items) || {};
  }
  return Object.keys(parameters2).length > 0 ? parameters2 : null;
};
const sortToolDefinitions = (functions) =>
  Array.isArray(functions)
    ? functions
        .filter(Boolean)
        .map((item) => JSON.parse(stableStringify(cleanJsonSchema(item))))
        .sort((left, right) => {
          const name = left?.name || left?.function?.name || "";
          const name2 = right?.name || right?.function?.name || "";
          if (name < name2) return -1;
          if (name > name2) return 1;
          const leftKey = stableStringify(left);
          const rightKey = stableStringify(right);
          return leftKey < rightKey ? -1 : +(leftKey > rightKey);
        })
    : [];
import { handleMessagesFunctions } from "./ClaudeRequestAdapterParts/handleMessagesFunctions.jsx";
const parseGeminiCandidates = (parsed) => {
  let finishReason;
  const items = [];
  const parts = parsed.candidates?.[0]?.content?.parts || [];
  const toolCalls = [];
  const otherGeminiOutputs = [];
  const geminiOutputOrder = [];
  const content = [];
  parts
    .filter((part) => !part.thought)
    .forEach((part, index) => {
      const id =
        part.functionCall?.id ||
        part.toolCall?.id ||
        part.toolResponse?.id ||
        (part.executableCode || part.codeExecutionResult
          ? parsed.responseId
          : uuidv4());
      geminiOutputOrder.push({
        index,
        id,
        type: part.functionCall
          ? "functionCall"
          : part.text
            ? "text"
            : part.inlineData
              ? "inlineData"
              : part.toolCall
                ? "toolCall"
                : part.toolResponse
                  ? "toolResponse"
                  : part.executableCode
                    ? "executableCode"
                    : part.codeExecutionResult
                      ? "codeExecutionResult"
                      : Object.keys(part).find(
                          (partKey) => partKey !== "thoughtSignature",
                        ) || "unknown",
      });
      if (part.functionCall) {
        const options = {
          id,
          type: "function",
          function: {
            name: part.functionCall.name,
            arguments: JSON.stringify(part.functionCall.args),
          },
          ...(part.thoughtSignature
            ? {
                thoughtSignature: part.thoughtSignature,
              }
            : {}),
        };
        toolCalls.push(options);
        return;
      }
      if (typeof part.text == "string") {
        content.push({
          id,
          type: "text",
          text: part.text,
          ...(part.thoughtSignature
            ? {
                thoughtSignature: part.thoughtSignature,
              }
            : {}),
        });
        return;
      }
      if (part.inlineData) {
        const text =
          `file-${Date.now()}` +
          (part.inlineData?.mimeType
            ? `.${getExtensionFromMimeType(part.inlineData?.mimeType)}`
            : "");
        if (part.inlineData.mimeType.startsWith("image/")) {
          content.push({
            id,
            type: "tm_image_file",
            metadata: {
              name: text,
              type: part.inlineData.mimeType,
              base64: `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`,
              ...(part.thoughtSignature
                ? {
                    thoughtSignature: part.thoughtSignature,
                  }
                : {}),
            },
          });
        } else {
          content.push({
            id,
            type: "tm_blob_file",
            metadata: {
              name: text,
              base64: `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`,
              ...(part.thoughtSignature
                ? {
                    thoughtSignature: part.thoughtSignature,
                  }
                : {}),
            },
          });
        }
        return;
      }
      if (part.executableCode || part.codeExecutionResult) {
        content.push(
          (({ part, id: callID }) => {
            if (!part) return null;
            if (part.executableCode)
              return {
                type: PROVIDER_TOOL_CALL_TYPE,
                id: callID,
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
              const matches = part.codeExecutionResult.outcome === "OUTCOME_OK";
              return {
                type: PROVIDER_TOOL_CALL_RESULT_TYPE,
                callID,
                name: PROVIDER_TOOL_IDS.GEMINI_CODE_EXECUTION,
                output: {
                  stdout: (matches && part.codeExecutionResult.output) || "",
                  stderr: matches ? "" : part.codeExecutionResult.output || "",
                },
                originalResult: part,
              };
            }
            return null;
          })({
            part,
            id,
          }),
        );
      } else {
        otherGeminiOutputs.push({
          id,
          ...part,
        });
      }
    });
  toolCalls.concat(otherGeminiOutputs).forEach((item) => {
    if (
      item.thoughtSignature &&
      item.thoughtSignature.length > ApplicationConstants
    ) {
      const uuidv4Result = uuidv4();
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
  content.forEach((item) => {
    if (
      item.metadata?.thoughtSignature &&
      item.metadata?.thoughtSignature.length > ApplicationConstants
    ) {
      const uuidv4Result = uuidv4();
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
  const joined = parts
    .filter((part) => part.thought && part.text)
    .map((part) => part.text)
    .join("\n\n");
  const groundingMetadata = parsed.candidates?.[0]?.groundingMetadata;
  const promptTokenCount = parsed.usageMetadata?.promptTokenCount || 0;
  const _ = parsed.usageMetadata?.candidatesTokenCount || 0;
  const cachedContentTokenCount =
    parsed.usageMetadata?.cachedContentTokenCount || 0;
  const tokenCount =
    parsed.usageMetadata?.candidatesTokensDetails?.find(
      (candidatesTokensDetail) => candidatesTokensDetail.modality === "IMAGE",
    )?.tokenCount || 0;
  return {
    content,
    ...(toolCalls.length > 0
      ? {
          tool_calls: toolCalls,
        }
      : {}),
    ...(otherGeminiOutputs.length > 0
      ? {
          otherGeminiOutputs,
        }
      : {}),
    ...(geminiOutputOrder.length > 0
      ? {
          geminiOutputOrder,
        }
      : {}),
    usage: parsed.usageMetadata
      ? {
          completion_tokens: _ - tokenCount,
          prompt_tokens: promptTokenCount - cachedContentTokenCount,
          total_tokens: parsed.usageMetadata?.totalTokenCount,
          cache_read_input_tokens: cachedContentTokenCount,
          thinking_tokens: parsed.usageMetadata?.thoughtsTokenCount || 0,
          image_completion_tokens: tokenCount,
        }
      : undefined,
    finish:
      (finishReason = parsed.candidates?.[0]?.finishReason) === "MAX_TOKENS"
        ? "length"
        : ["SAFETY", "PROHIBITED_CONTENT"].includes(finishReason)
          ? "incomplete"
          : finishReason,
    reasoning_content: joined,
    groundingMetadata,
    metaBlobs: items,
  };
};
export {
  claudeParameterDefinitions,
  claudeNetworkErrorMessage,
  buildAnthropicWebSearchCalls,
  mergeTextContentsWithCitations,
  transformAnthropicCodeExecution,
  resolveMetaBlobText,
  handleMessageCacheController,
  documentMimeTypes,
  mediaMimePrefixes,
  normalizeToolParametersSchema,
};
export { requestClaudeCompletion };
export { sortToolDefinitions };
export { handleMessagesFunctions, parseGeminiCandidates };
