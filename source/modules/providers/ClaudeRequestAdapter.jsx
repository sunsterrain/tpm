import * as LodashPackage from "lodash";
const LodashImport = LodashPackage;
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { TextRangeExtractorSection1 as TextRangeExtractorSection1Import } from "../attachments/TextRangeExtractor.jsx";
import * as SentryBrowserPackage from "@sentry/browser";
const SentryBrowserImport = {
  y: SentryBrowserPackage["captureException"],
  T: SentryBrowserPackage["captureMessage"],
  N: SentryBrowserPackage["setUser"],
  K: SentryBrowserPackage["flush"]
};
import { ProviderToolMessageConversionApi as ProviderToolMessageConversionApiImport } from "./ProviderToolMessageConversion.jsx";
import { ProviderToolMessageConversionSection1 as ProviderToolMessageConversionSection1Import } from "./ProviderToolMessageConversion.jsx";
import { WebSearchActionLabelsApi as WebSearchActionLabelsApiImport } from "../chat/WebSearchActionLabels.jsx";
import { PublicNetworkAddressValidationApi as PublicNetworkAddressValidationApiImport } from "../state/PublicNetworkAddressValidation.jsx";
import { ProviderToolMessageConversionSection2 as ProviderToolMessageConversionSection2Import } from "./ProviderToolMessageConversion.jsx";
import { ContextWindowTruncationApi as ContextWindowTruncationApiImport } from "../chat/ContextWindowTruncation.jsx";
import { ApplicationConstantsApi as ApplicationConstantsApiImport } from "../state/ApplicationConstants.jsx";
import { ProviderCatalogApi as ProviderCatalogApiImport } from "../ProviderCatalog.jsx";
import { OpenAIChatCompletionsAdapterSection2 as OpenAIChatCompletionsAdapterSection2Import } from "./OpenAIChatCompletionsAdapter.jsx";
import { OpenAIChatCompletionsAdapterSection1 as OpenAIChatCompletionsAdapterSection1Import } from "./OpenAIChatCompletionsAdapter.jsx";
import { UuidUtilitiesApi as UuidUtilitiesApiImport } from "../state/UuidUtilities.jsx";
import { ToolboxSection6 as ToolboxSection6Import } from "../Toolbox.jsx";
import { Base64DataUrlParserApi as Base64DataUrlParserApiImport } from "../attachments/Base64DataUrlParser.jsx";
import { PresignedResourceFetchApi as PresignedResourceFetchApiImport } from "../attachments/PresignedResourceFetch.jsx";
import { AttachmentTextExtractionApi as AttachmentTextExtractionApiImport } from "../attachments/AttachmentTextExtraction.jsx";
import { AttachmentPromptFormatterApi as AttachmentPromptFormatterApiImport } from "../attachments/AttachmentPromptFormatter.jsx";
import { ProviderToolConstantsApi as ProviderToolConstantsApiImport } from "./ProviderToolConstants.jsx";
import { AttachmentContentBuildersApi as AttachmentContentBuildersApiImport } from "../attachments/AttachmentContentBuilders.jsx";
import * as FastJsonStableStringifyPackage from "fast-json-stable-stringify";
const FastJsonStableStringifyImport = FastJsonStableStringifyPackage;
import { MemoryCommandRuntimeSection5 as MemoryCommandRuntimeSection5Import } from "../agents/MemoryCommandRuntime.jsx";
let ClaudeRequestAdapterApi;
let ClaudeRequestAdapterSection2;
let ClaudeRequestAdapterSection1;
var Lodash = LodashImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
var TextRangeExtractorSection1 = TextRangeExtractorSection1Import;
var SentryBrowser = SentryBrowserImport;
var ProviderToolMessageConversionApi = ProviderToolMessageConversionApiImport;
var ProviderToolMessageConversionSection1 = ProviderToolMessageConversionSection1Import;
var WebSearchActionLabelsApi = WebSearchActionLabelsApiImport;
var PublicNetworkAddressValidationApi = PublicNetworkAddressValidationApiImport;
var ProviderToolMessageConversionSection2 = ProviderToolMessageConversionSection2Import;
var ContextWindowTruncationApi = ContextWindowTruncationApiImport;
var ApplicationConstantsApi = ApplicationConstantsApiImport;
var ProviderCatalogApi = ProviderCatalogApiImport;
var OpenAIChatCompletionsAdapterSection2 = OpenAIChatCompletionsAdapterSection2Import;
var OpenAIChatCompletionsAdapterSection1 = OpenAIChatCompletionsAdapterSection1Import;
let S = "Something went wrong. This could be a temporary network connection issue. Please try again or contact support. Opening the console might help clarifying the issue.";
let x = [{
  name: "temperature",
  keyName: "temperature",
  type: "number",
  min: 0,
  max: 1
}, {
  name: "topP",
  keyName: "top_p",
  type: "number"
}, {
  name: "topK",
  keyName: "top_k",
  type: "number"
}, {
  name: "maxTokens",
  keyName: "max_tokens",
  type: "number"
}, {
  name: "reasoningEffort",
  transformer: "claudeThinkingBudget"
}];
let v = o => {
  try {
    return (({
      content
    }) => {
      if (!Array.isArray(content)) return null;
      let s = content.filter(o => o?.type === "server_tool_use" && (o?.name === "web_search" || o?.name === "web_fetch")).map((o, s) => {
        let u,
          c = "string" == typeof o?.id ? o.id : void 0,
          d = o?.name;
        if ("web_search" === d) {
          let s = "string" == typeof o?.input?.query ? o.input.query : void 0;
          u = s ? (0, WebSearchActionLabelsApi.s)(s) : void 0;
        } else if ("web_fetch" === d) {
          let s = "string" == typeof o?.input?.url ? o.input.url : void 0;
          u = s ? (0, WebSearchActionLabelsApi.L)(s) : void 0;
        }
        return {
          id: `aws_call_${(0, ChatUtilitiesApi.md5Hash)(c || `${s}:${u || ""}`)}`,
          provider: "anthropic",
          toolName: d,
          ...(u ? {
            description: u
          } : {})
        };
      });
      return s.length > 0 ? {
        version: 1,
        calls: s
      } : null;
    })({
      content: o
    });
  } catch (error) {
    return console.error("Failed to build webSearch (anthropic)", error), SentryBrowser.y(error), null;
  }
};
let E = o => {
  try {
    return (0, ProviderToolMessageConversionSection2.Y)({
      content: o
    });
  } catch (error) {
    return console.error("Failed to transform codeExecution (anthropic)", error), SentryBrowser.y(error), o;
  }
};
let A = o => {
  try {
    if (!Array.isArray(o)) return o;
    let s = [],
      l = null,
      u = () => {
        l && l.text && s.push(l), l = null;
      };
    for (let c of o) {
      if ("text" !== c.type) {
        u(), s.push(c);
        continue;
      }
      if (l || (l = {
        type: "text",
        text: ""
      }), l.text += c.text || "", !Array.isArray(c.citations) || !c.citations?.length) continue;
      l.textAnnotations = l.textAnnotations || [];
      let o = {
        type: "tm_web_search_source",
        apiType: "anthropic",
        startIndex: l.text.length - (c.text ? c.text.length : 0),
        endIndex: l.text.length,
        sources: [],
        originalAnnotation: c.citations
      };
      for (let s of c.citations) o.sources.push({
        title: s.title,
        url: s.url,
        snippet: s.cited_text
      });
      l.textAnnotations.push(o);
    }
    return u(), s;
  } catch (error) {
    return console.error("Failed to merge text contents with citations", error), SentryBrowser.y(error), o;
  }
};
import { requestClaudeCompletion } from "./ClaudeRequestAdapterParts/requestClaudeCompletion.jsx";
ClaudeRequestAdapterApi = {
  f: requestClaudeCompletion
};
var UuidUtilitiesApi = UuidUtilitiesApiImport;
var ToolboxSection6 = ToolboxSection6Import;
var Base64DataUrlParserApi = Base64DataUrlParserApiImport;
var PresignedResourceFetchApi = PresignedResourceFetchApiImport;
var AttachmentTextExtractionApi = AttachmentTextExtractionApiImport;
var AttachmentPromptFormatterApi = AttachmentPromptFormatterApiImport;
var ProviderToolConstantsApi = ProviderToolConstantsApiImport;
let M = ["image/", "audio/", "video/"];
let U = new Set(["application/rtf", "application/msword", "application/vnd.ms-powerpoint", "application/vnd.openxmlformats-officedocument.wordprocessingml.template", "application/vnd.oasis.opendocument.text", "application/vnd.oasis.opendocument.presentation", "application/vnd.oasis.opendocument.spreadsheet"]);
let N = async (o, s, {
  cacheController,
  blobStorageController
}) => {
  if (!o) return null;
  if ("string" == typeof o) return o;
  if ("object" != typeof o || !o.metaBlobID) return null;
  let c = s?.find(s => s.id === o.metaBlobID);
  if (!c) return null;
  let {
    rawText
  } = await (0, AttachmentTextExtractionApi.parseAttachmentWithCache)(c, {
    cacheController,
    blobStorageController
  });
  return rawText;
};
let handleMessageCacheController = async ({
  message,
  cacheController,
  blobStorageController
}) => {
  let u = message.reasoning_content?.trim() ? [{
      text: message.reasoning_content,
      thought: true
    }] : [],
    c = Array.isArray(message.content) ? message.content.filter(o => "text" === o.type && !o.text && o.thoughtSignature) : [];
  return [...u, ...(await Promise.all(c.map(async u => ({
    text: "",
    thoughtSignature: await N(u.thoughtSignature, message.metaBlobs, {
      cacheController,
      blobStorageController
    })
  })))).filter(o => o.thoughtSignature)];
};
import { handleMessagesCacheController } from "./ClaudeRequestAdapterParts/handleMessagesCacheController.jsx";
var AttachmentContentBuildersApi = AttachmentContentBuildersApiImport;
var FastJsonStableStringify = FastJsonStableStringifyImport;
let F = (o, s) => {
  if (Array.isArray(o)) {
    let l = o.map(o => F(o));
    return ["enum", "required", "type"].includes(s) && l.every(o => null === o || ["string", "number", "boolean"].includes(typeof o)) ? l.sort((o, s) => {
      let l = (0, FastJsonStableStringify.default)(o),
        u = (0, FastJsonStableStringify.default)(s);
      return l < u ? -1 : +(l > u);
    }) : l;
  }
  return o && "object" == typeof o ? Object.fromEntries(Object.keys(o).sort().map(s => [s, F(o[s], s)])) : o;
};
let H = o => {
  if (!o || "object" != typeof o || Array.isArray(o) || !o.type && !o.anyOf && !o.oneOf && !o.allOf) return null;
  let s = {};
  if (o.type) {
    if (!["string", "number", "integer", "boolean", "array", "object", "null"].includes(String(o.type).toLowerCase())) return null;
    s.type = o.type;
  }
  if ("string" == typeof o.description && (s.description = o.description), "string" == typeof o.title && (s.title = o.title), void 0 !== o.enum && Array.isArray(o.enum) && o.enum.every(o => "string" == typeof o) && (s.enum = o.enum), "string" == typeof o.format) {
    let l = o.format.toLowerCase();
    ({
      number: ["float", "double"],
      integer: ["int32", "int64"],
      string: ["enum", "date-time"]
    })[s.type]?.includes(l) && (s.format = l);
  }
  return "boolean" == typeof o.nullable && (s.nullable = o.nullable), "boolean" == typeof o.nullable && (s.nullable = o.nullable), void 0 !== o.default && (s.default = o.default), void 0 !== o.example && (s.example = o.example), void 0 !== o.minLength && "string" == typeof o.minLength && /^\d+$/.test(o.minLength) && (s.minLength = o.minLength), void 0 !== o.maxLength && "string" == typeof o.maxLength && /^\d+$/.test(o.maxLength) && (s.maxLength = o.maxLength), "string" == typeof o.pattern && (s.pattern = o.pattern), "number" == typeof o.minimum && (s.minimum = o.minimum), "number" == typeof o.maximum && (s.maximum = o.maximum), ["anyOf", "oneOf", "allOf"].forEach(l => {
    if (Array.isArray(o[l])) {
      let u = o[l].map(o => H(o)).filter(Boolean);
      u.length > 0 && (s[l] = u);
    }
  }), "object" === o.type && ("string" == typeof o.minProperties && /^\d+$/.test(o.minProperties) && (s.minProperties = o.minProperties), "string" == typeof o.maxProperties && /^\d+$/.test(o.maxProperties) && (s.maxProperties = o.maxProperties), Array.isArray(o.propertyOrdering) && o.propertyOrdering.every(o => "string" == typeof o) && (s.propertyOrdering = o.propertyOrdering), s.properties = {}, Object.keys(o.properties || {}).forEach(l => {
    let u = H(o.properties[l]);
    u && (s.properties[l] = u);
  }), Array.isArray(o.required) && o.required.every(o => "string" == typeof o) && (s.required = o.required.filter(o => s.properties[o]))), "array" === o.type && ("string" == typeof o.minItems && /^\d+$/.test(o.minItems) && (s.minItems = o.minItems), "string" == typeof o.maxItems && /^\d+$/.test(o.maxItems) && (s.maxItems = o.maxItems), s.items = H(o.items) || {}), Object.keys(s).length > 0 ? s : null;
};
ClaudeRequestAdapterSection2 = {
  S: H,
  G: o => Array.isArray(o) ? o.filter(Boolean).map(o => JSON.parse((0, FastJsonStableStringify.default)(F(o)))).sort((o, s) => {
    let l = o?.name || o?.function?.name || "",
      u = s?.name || s?.function?.name || "";
    if (l < u) return -1;
    if (l > u) return 1;
    let c = (0, FastJsonStableStringify.default)(o),
      d = (0, FastJsonStableStringify.default)(s);
    return c < d ? -1 : +(c > d);
  }) : []
};
var MemoryCommandRuntimeSection5 = MemoryCommandRuntimeSection5Import;
import { handleMessagesFunctions } from "./ClaudeRequestAdapterParts/handleMessagesFunctions.jsx";
ClaudeRequestAdapterSection1 = {
  f: handleMessagesFunctions,
  Y: o => {
    var s;
    let l = [],
      u = o.candidates?.[0]?.content?.parts || [],
      c = [],
      d = [],
      p = [],
      m = [];
    u.filter(o => !o.thought).forEach((s, l) => {
      let u = s.functionCall?.id || s.toolCall?.id || s.toolResponse?.id || (s.executableCode || s.codeExecutionResult ? o.responseId : (0, UuidUtilitiesApi.f)());
      if (p.push({
        index: l,
        id: u,
        type: s.functionCall ? "functionCall" : s.text ? "text" : s.inlineData ? "inlineData" : s.toolCall ? "toolCall" : s.toolResponse ? "toolResponse" : s.executableCode ? "executableCode" : s.codeExecutionResult ? "codeExecutionResult" : Object.keys(s).find(o => "thoughtSignature" !== o) || "unknown"
      }), s.functionCall) {
        let o = {
          id: u,
          type: "function",
          function: {
            name: s.functionCall.name,
            arguments: JSON.stringify(s.functionCall.args)
          },
          ...(s.thoughtSignature ? {
            thoughtSignature: s.thoughtSignature
          } : {})
        };
        c.push(o);
        return;
      }
      if ("string" == typeof s.text) return void m.push({
        id: u,
        type: "text",
        text: s.text,
        ...(s.thoughtSignature ? {
          thoughtSignature: s.thoughtSignature
        } : {})
      });
      if (s.inlineData) {
        let o = `file-${Date.now()}` + (s.inlineData?.mimeType ? `.${(0, AttachmentContentBuildersApi.U)(s.inlineData?.mimeType)}` : "");
        s.inlineData.mimeType.startsWith("image/") ? m.push({
          id: u,
          type: "tm_image_file",
          metadata: {
            name: o,
            type: s.inlineData.mimeType,
            base64: `data:${s.inlineData.mimeType};base64,${s.inlineData.data}`,
            ...(s.thoughtSignature ? {
              thoughtSignature: s.thoughtSignature
            } : {})
          }
        }) : m.push({
          id: u,
          type: "tm_blob_file",
          metadata: {
            name: o,
            base64: `data:${s.inlineData.mimeType};base64,${s.inlineData.data}`,
            ...(s.thoughtSignature ? {
              thoughtSignature: s.thoughtSignature
            } : {})
          }
        });
        return;
      }
      s.executableCode || s.codeExecutionResult ? m.push((({
        part,
        id: s
      }) => {
        if (!part) return null;
        if (part.executableCode) return {
          type: ProviderToolConstantsApi.m,
          id: s,
          name: ProviderToolConstantsApi.$.GEMINI_CODE_EXECUTION,
          input: {
            code: part.executableCode.code || ""
          },
          originalCall: part,
          ...(part.thoughtSignature ? {
            thoughtSignature: part.thoughtSignature
          } : {})
        };
        if (part.codeExecutionResult) {
          let l = "OUTCOME_OK" === part.codeExecutionResult.outcome;
          return {
            type: ProviderToolConstantsApi.e,
            callID: s,
            name: ProviderToolConstantsApi.$.GEMINI_CODE_EXECUTION,
            output: {
              stdout: l && part.codeExecutionResult.output || "",
              stderr: l ? "" : part.codeExecutionResult.output || ""
            },
            originalResult: part
          };
        }
        return null;
      })({
        part: s,
        id: u
      })) : d.push({
        id: u,
        ...s
      });
    }), c.concat(d).forEach(o => {
      if (o.thoughtSignature && o.thoughtSignature.length > ApplicationConstantsApi.f) {
        let s = (0, UuidUtilitiesApi.f)();
        l.push({
          id: s,
          type: "tm_blob_file",
          internalBlob: true,
          text: "[Gemini thought signature]",
          metadata: {
            name: `thought-signature-${o.id}.txt`,
            base64: (0, AttachmentContentBuildersApi.e)(o.thoughtSignature),
            fileFormat: "text",
            size: o.thoughtSignature.length
          }
        }), o.thoughtSignature = {
          metaBlobID: s
        };
      }
    }), m.forEach(o => {
      if (o.metadata?.thoughtSignature && o.metadata?.thoughtSignature.length > ApplicationConstantsApi.f) {
        let s = (0, UuidUtilitiesApi.f)();
        l.push({
          id: s,
          type: "tm_blob_file",
          text: "[Gemini thought signature]",
          internalBlob: true,
          metadata: {
            name: `thought-signature-${o.id}.txt`,
            base64: (0, AttachmentContentBuildersApi.e)(o.metadata.thoughtSignature),
            fileFormat: "text",
            size: o.metadata?.thoughtSignature.length
          }
        }), o.metadata.thoughtSignature = {
          metaBlobID: s
        };
      }
    });
    let h = u.filter(o => o.thought && o.text).map(o => o.text).join("\n\n"),
      g = o.candidates?.[0]?.groundingMetadata,
      f = o.usageMetadata?.promptTokenCount || 0,
      _ = o.usageMetadata?.candidatesTokenCount || 0,
      b = o.usageMetadata?.cachedContentTokenCount || 0,
      w = o.usageMetadata?.candidatesTokensDetails?.find(o => "IMAGE" === o.modality)?.tokenCount || 0;
    return {
      content: m,
      ...(c.length > 0 ? {
        tool_calls: c
      } : {}),
      ...(d.length > 0 ? {
        otherGeminiOutputs: d
      } : {}),
      ...(p.length > 0 ? {
        geminiOutputOrder: p
      } : {}),
      usage: o.usageMetadata ? {
        completion_tokens: _ - w,
        prompt_tokens: f - b,
        total_tokens: o.usageMetadata?.totalTokenCount,
        cache_read_input_tokens: b,
        thinking_tokens: o.usageMetadata?.thoughtsTokenCount || 0,
        image_completion_tokens: w
      } : void 0,
      finish: "MAX_TOKENS" === (s = o.candidates?.[0]?.finishReason) ? "length" : ["SAFETY", "PROHIBITED_CONTENT"].includes(s) ? "incomplete" : s,
      reasoning_content: h,
      groundingMetadata: g,
      metaBlobs: l
    };
  }
};
export { ClaudeRequestAdapterSection1, ClaudeRequestAdapterSection2, ClaudeRequestAdapterApi };
export { ContextWindowTruncationApi, TextRangeExtractorSection1, ChatUtilitiesApi, ProviderToolMessageConversionApi, ProviderCatalogApi, ApplicationConstantsApi, OpenAIChatCompletionsAdapterSection1, OpenAIChatCompletionsAdapterSection2, x, PublicNetworkAddressValidationApi, S, v, A, E, ProviderToolMessageConversionSection1, ProviderToolMessageConversionSection2, Base64DataUrlParserApi, AttachmentTextExtractionApi, N, ProviderToolConstantsApi, handleMessageCacheController, PresignedResourceFetchApi, U, M, AttachmentPromptFormatterApi, ToolboxSection6, MemoryCommandRuntimeSection5, H };
