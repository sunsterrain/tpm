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
let v = (o) => {
  try {
    return (({ content }) => {
      if (!Array.isArray(content)) return null;
      let s = content
        .filter(
          (o) =>
            o?.type === "server_tool_use" &&
            (o?.name === "web_search" || o?.name === "web_fetch"),
        )
        .map((o, s) => {
          let u,
            c = "string" == typeof o?.id ? o.id : void 0,
            d = o?.name;
          if ("web_search" === d) {
            let s = "string" == typeof o?.input?.query ? o.input.query : void 0;
            u = s ? formatSearchLabel(s) : void 0;
          } else if ("web_fetch" === d) {
            let s = "string" == typeof o?.input?.url ? o.input.url : void 0;
            u = s ? formatReadPageLabel(s) : void 0;
          }
          return {
            id: `aws_call_${md5Hash(c || `${s}:${u || ""}`)}`,
            provider: "anthropic",
            toolName: d,
            ...(u
              ? {
                  description: u,
                }
              : {}),
          };
        });
      return s.length > 0
        ? {
            version: 1,
            calls: s,
          }
        : null;
    })({
      content: o,
    });
  } catch (error) {
    console.error("Failed to build webSearch (anthropic)", error);
    captureException(error);
    return null;
  }
};
let transformAnthropicCodeExecution = (o) => {
  try {
    return convertAnthropicCodeExecutionContent({
      content: o,
    });
  } catch (error) {
    console.error("Failed to transform codeExecution (anthropic)", error);
    captureException(error);
    return o;
  }
};
let A = (o) => {
  try {
    if (!Array.isArray(o)) return o;
    let s = [],
      l = null,
      u = () => {
        l && l.text && s.push(l);
        l = null;
      };
    for (let c of o) {
      if ("text" !== c.type) {
        u();
        s.push(c);
        continue;
      }
      l ||
        (l = {
          type: "text",
          text: "",
        });
      l.text += c.text || "";
      if (!Array.isArray(c.citations) || !c.citations?.length) continue;
      l.textAnnotations = l.textAnnotations || [];
      let o = {
        type: "tm_web_search_source",
        apiType: "anthropic",
        startIndex: l.text.length - (c.text ? c.text.length : 0),
        endIndex: l.text.length,
        sources: [],
        originalAnnotation: c.citations,
      };
      for (let s of c.citations)
        o.sources.push({
          title: s.title,
          url: s.url,
          snippet: s.cited_text,
        });
      l.textAnnotations.push(o);
    }
    u();
    return s;
  } catch (error) {
    console.error("Failed to merge text contents with citations", error);
    captureException(error);
    return o;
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
  o,
  s,
  { cacheController, blobStorageController },
) => {
  if (!o) return null;
  if ("string" == typeof o) return o;
  if ("object" != typeof o || !o.metaBlobID) return null;
  let c = s?.find((s) => s.id === o.metaBlobID);
  if (!c) return null;
  let { rawText } = await parseAttachmentWithCache(c, {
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
  let u = message.reasoning_content?.trim()
      ? [
          {
            text: message.reasoning_content,
            thought: true,
          },
        ]
      : [],
    c = Array.isArray(message.content)
      ? message.content.filter(
          (o) => "text" === o.type && !o.text && o.thoughtSignature,
        )
      : [];
  return [
    ...u,
    ...(
      await Promise.all(
        c.map(async (u) => ({
          text: "",
          thoughtSignature: await resolveMetaBlobText(
            u.thoughtSignature,
            message.metaBlobs,
            {
              cacheController,
              blobStorageController,
            },
          ),
        })),
      )
    ).filter((o) => o.thoughtSignature),
  ];
};
import "./ClaudeRequestAdapterParts/handleMessagesCacheController.jsx";
let F = (o, s) => {
  if (Array.isArray(o)) {
    let l = o.map((o) => F(o));
    return ["enum", "required", "type"].includes(s) &&
      l.every(
        (o) => null === o || ["string", "number", "boolean"].includes(typeof o),
      )
      ? l.sort((o, s) => {
          let l = (0, FastJsonStableStringify.default)(o),
            u = (0, FastJsonStableStringify.default)(s);
          return l < u ? -1 : +(l > u);
        })
      : l;
  }
  return o && "object" == typeof o
    ? Object.fromEntries(
        Object.keys(o)
          .sort()
          .map((s) => [s, F(o[s], s)]),
      )
    : o;
};
let normalizeToolParametersSchema = (o) => {
  if (
    !o ||
    "object" != typeof o ||
    Array.isArray(o) ||
    (!o.type && !o.anyOf && !o.oneOf && !o.allOf)
  )
    return null;
  let s = {};
  if (o.type) {
    if (
      ![
        "string",
        "number",
        "integer",
        "boolean",
        "array",
        "object",
        "null",
      ].includes(String(o.type).toLowerCase())
    )
      return null;
    s.type = o.type;
  }
  "string" == typeof o.description && (s.description = o.description);
  "string" == typeof o.title && (s.title = o.title);
  void 0 !== o.enum &&
    Array.isArray(o.enum) &&
    o.enum.every((o) => "string" == typeof o) &&
    (s.enum = o.enum);
  if ("string" == typeof o.format) {
    let l = o.format.toLowerCase();
    ({
      number: ["float", "double"],
      integer: ["int32", "int64"],
      string: ["enum", "date-time"],
    })[s.type]?.includes(l) && (s.format = l);
  }
  "boolean" == typeof o.nullable && (s.nullable = o.nullable);
  "boolean" == typeof o.nullable && (s.nullable = o.nullable);
  void 0 !== o.default && (s.default = o.default);
  void 0 !== o.example && (s.example = o.example);
  void 0 !== o.minLength &&
    "string" == typeof o.minLength &&
    /^\d+$/.test(o.minLength) &&
    (s.minLength = o.minLength);
  void 0 !== o.maxLength &&
    "string" == typeof o.maxLength &&
    /^\d+$/.test(o.maxLength) &&
    (s.maxLength = o.maxLength);
  "string" == typeof o.pattern && (s.pattern = o.pattern);
  "number" == typeof o.minimum && (s.minimum = o.minimum);
  "number" == typeof o.maximum && (s.maximum = o.maximum);
  ["anyOf", "oneOf", "allOf"].forEach((l) => {
    if (Array.isArray(o[l])) {
      let u = o[l].map((o) => normalizeToolParametersSchema(o)).filter(Boolean);
      u.length > 0 && (s[l] = u);
    }
  });
  if ("object" === o.type) {
    "string" == typeof o.minProperties &&
      /^\d+$/.test(o.minProperties) &&
      (s.minProperties = o.minProperties);
    "string" == typeof o.maxProperties &&
      /^\d+$/.test(o.maxProperties) &&
      (s.maxProperties = o.maxProperties);
    Array.isArray(o.propertyOrdering) &&
      o.propertyOrdering.every((o) => "string" == typeof o) &&
      (s.propertyOrdering = o.propertyOrdering);
    s.properties = {};
    Object.keys(o.properties || {}).forEach((l) => {
      let u = normalizeToolParametersSchema(o.properties[l]);
      u && (s.properties[l] = u);
    });
    Array.isArray(o.required) &&
      o.required.every((o) => "string" == typeof o) &&
      (s.required = o.required.filter((o) => s.properties[o]));
  }
  if ("array" === o.type) {
    "string" == typeof o.minItems &&
      /^\d+$/.test(o.minItems) &&
      (s.minItems = o.minItems);
    "string" == typeof o.maxItems &&
      /^\d+$/.test(o.maxItems) &&
      (s.maxItems = o.maxItems);
    s.items = normalizeToolParametersSchema(o.items) || {};
  }
  return Object.keys(s).length > 0 ? s : null;
};
const sortToolDefinitions = (o) =>
  Array.isArray(o)
    ? o
        .filter(Boolean)
        .map((o) => JSON.parse((0, FastJsonStableStringify.default)(F(o))))
        .sort((o, s) => {
          let l = o?.name || o?.function?.name || "",
            u = s?.name || s?.function?.name || "";
          if (l < u) return -1;
          if (l > u) return 1;
          let c = (0, FastJsonStableStringify.default)(o),
            d = (0, FastJsonStableStringify.default)(s);
          return c < d ? -1 : +(c > d);
        })
    : [];
import { handleMessagesFunctions } from "./ClaudeRequestAdapterParts/handleMessagesFunctions.jsx";
const parseGeminiCandidates = (o) => {
  var s;
  let l = [],
    u = o.candidates?.[0]?.content?.parts || [],
    c = [],
    d = [],
    p = [],
    m = [];
  u.filter((o) => !o.thought).forEach((s, l) => {
    let u =
      s.functionCall?.id ||
      s.toolCall?.id ||
      s.toolResponse?.id ||
      (s.executableCode || s.codeExecutionResult ? o.responseId : uuidv4());
    p.push({
      index: l,
      id: u,
      type: s.functionCall
        ? "functionCall"
        : s.text
          ? "text"
          : s.inlineData
            ? "inlineData"
            : s.toolCall
              ? "toolCall"
              : s.toolResponse
                ? "toolResponse"
                : s.executableCode
                  ? "executableCode"
                  : s.codeExecutionResult
                    ? "codeExecutionResult"
                    : Object.keys(s).find((o) => "thoughtSignature" !== o) ||
                      "unknown",
    });
    if (s.functionCall) {
      let o = {
        id: u,
        type: "function",
        function: {
          name: s.functionCall.name,
          arguments: JSON.stringify(s.functionCall.args),
        },
        ...(s.thoughtSignature
          ? {
              thoughtSignature: s.thoughtSignature,
            }
          : {}),
      };
      c.push(o);
      return;
    }
    if ("string" == typeof s.text)
      return void m.push({
        id: u,
        type: "text",
        text: s.text,
        ...(s.thoughtSignature
          ? {
              thoughtSignature: s.thoughtSignature,
            }
          : {}),
      });
    if (s.inlineData) {
      let o =
        `file-${Date.now()}` +
        (s.inlineData?.mimeType
          ? `.${getExtensionFromMimeType(s.inlineData?.mimeType)}`
          : "");
      s.inlineData.mimeType.startsWith("image/")
        ? m.push({
            id: u,
            type: "tm_image_file",
            metadata: {
              name: o,
              type: s.inlineData.mimeType,
              base64: `data:${s.inlineData.mimeType};base64,${s.inlineData.data}`,
              ...(s.thoughtSignature
                ? {
                    thoughtSignature: s.thoughtSignature,
                  }
                : {}),
            },
          })
        : m.push({
            id: u,
            type: "tm_blob_file",
            metadata: {
              name: o,
              base64: `data:${s.inlineData.mimeType};base64,${s.inlineData.data}`,
              ...(s.thoughtSignature
                ? {
                    thoughtSignature: s.thoughtSignature,
                  }
                : {}),
            },
          });
      return;
    }
    s.executableCode || s.codeExecutionResult
      ? m.push(
          (({ part, id: s }) => {
            if (!part) return null;
            if (part.executableCode)
              return {
                type: PROVIDER_TOOL_CALL_TYPE,
                id: s,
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
              let l = "OUTCOME_OK" === part.codeExecutionResult.outcome;
              return {
                type: PROVIDER_TOOL_CALL_RESULT_TYPE,
                callID: s,
                name: PROVIDER_TOOL_IDS.GEMINI_CODE_EXECUTION,
                output: {
                  stdout: (l && part.codeExecutionResult.output) || "",
                  stderr: l ? "" : part.codeExecutionResult.output || "",
                },
                originalResult: part,
              };
            }
            return null;
          })({
            part: s,
            id: u,
          }),
        )
      : d.push({
          id: u,
          ...s,
        });
  });
  c.concat(d).forEach((o) => {
    if (
      o.thoughtSignature &&
      o.thoughtSignature.length > ApplicationConstants
    ) {
      let s = uuidv4();
      l.push({
        id: s,
        type: "tm_blob_file",
        internalBlob: true,
        text: "[Gemini thought signature]",
        metadata: {
          name: `thought-signature-${o.id}.txt`,
          base64: textToBase64(o.thoughtSignature),
          fileFormat: "text",
          size: o.thoughtSignature.length,
        },
      });
      o.thoughtSignature = {
        metaBlobID: s,
      };
    }
  });
  m.forEach((o) => {
    if (
      o.metadata?.thoughtSignature &&
      o.metadata?.thoughtSignature.length > ApplicationConstants
    ) {
      let s = uuidv4();
      l.push({
        id: s,
        type: "tm_blob_file",
        text: "[Gemini thought signature]",
        internalBlob: true,
        metadata: {
          name: `thought-signature-${o.id}.txt`,
          base64: textToBase64(o.metadata.thoughtSignature),
          fileFormat: "text",
          size: o.metadata?.thoughtSignature.length,
        },
      });
      o.metadata.thoughtSignature = {
        metaBlobID: s,
      };
    }
  });
  let h = u
      .filter((o) => o.thought && o.text)
      .map((o) => o.text)
      .join("\n\n"),
    g = o.candidates?.[0]?.groundingMetadata,
    f = o.usageMetadata?.promptTokenCount || 0,
    _ = o.usageMetadata?.candidatesTokenCount || 0,
    b = o.usageMetadata?.cachedContentTokenCount || 0,
    w =
      o.usageMetadata?.candidatesTokensDetails?.find(
        (o) => "IMAGE" === o.modality,
      )?.tokenCount || 0;
  return {
    content: m,
    ...(c.length > 0
      ? {
          tool_calls: c,
        }
      : {}),
    ...(d.length > 0
      ? {
          otherGeminiOutputs: d,
        }
      : {}),
    ...(p.length > 0
      ? {
          geminiOutputOrder: p,
        }
      : {}),
    usage: o.usageMetadata
      ? {
          completion_tokens: _ - w,
          prompt_tokens: f - b,
          total_tokens: o.usageMetadata?.totalTokenCount,
          cache_read_input_tokens: b,
          thinking_tokens: o.usageMetadata?.thoughtsTokenCount || 0,
          image_completion_tokens: w,
        }
      : void 0,
    finish:
      "MAX_TOKENS" === (s = o.candidates?.[0]?.finishReason)
        ? "length"
        : ["SAFETY", "PROHIBITED_CONTENT"].includes(s)
          ? "incomplete"
          : s,
    reasoning_content: h,
    groundingMetadata: g,
    metaBlobs: l,
  };
};
export {
  ChatUtilitiesApi,
  ProviderCatalogApi,
  claudeParameterDefinitions,
  PublicNetworkAddressValidationApi,
  claudeNetworkErrorMessage,
  v,
  A,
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
