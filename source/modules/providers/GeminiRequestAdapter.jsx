import { OpenAIChatCompletionsAdapterApi as OpenAIChatCompletionsAdapterApiImport } from "./OpenAIChatCompletionsAdapter.jsx";
import { ClaudeRequestAdapterApi as ClaudeRequestAdapterApiImport } from "./ClaudeRequestAdapter.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { TextRangeExtractorSection1 as TextRangeExtractorSection1Import } from "../attachments/TextRangeExtractor.jsx";
import * as SentryBrowserPackage from "@sentry/browser";
const SentryBrowserImport = {
  y: SentryBrowserPackage["captureException"],
  T: SentryBrowserPackage["captureMessage"],
  N: SentryBrowserPackage["setUser"],
  K: SentryBrowserPackage["flush"]
};
import { ContextWindowTruncationApi as ContextWindowTruncationApiImport } from "../chat/ContextWindowTruncation.jsx";
import * as LodashPackage from "lodash";
const LodashImport = LodashPackage;
import { PublicNetworkAddressValidationApi as PublicNetworkAddressValidationApiImport } from "../state/PublicNetworkAddressValidation.jsx";
import { ClaudeRequestAdapterSection1 as ClaudeRequestAdapterSection1Import } from "./ClaudeRequestAdapter.jsx";
import { ModelImageMimeSupportApi as ModelImageMimeSupportApiImport } from "./ModelImageMimeSupport.jsx";
import { ContextWindowTruncationSection1 as ContextWindowTruncationSection1Import } from "../chat/ContextWindowTruncation.jsx";
import { WebSearchActionLabelsApi as WebSearchActionLabelsApiImport } from "../chat/WebSearchActionLabels.jsx";
import { ApplicationConstantsApi as ApplicationConstantsApiImport } from "../state/ApplicationConstants.jsx";
import { OpenAIChatCompletionsAdapterSection2 as OpenAIChatCompletionsAdapterSection2Import } from "./OpenAIChatCompletionsAdapter.jsx";
import { UuidUtilitiesApi as UuidUtilitiesApiImport } from "../state/UuidUtilities.jsx";
import { AttachmentContentBuildersApi as AttachmentContentBuildersApiImport } from "../attachments/AttachmentContentBuilders.jsx";
import { AttachmentPromptFormatterApi as AttachmentPromptFormatterApiImport } from "../attachments/AttachmentPromptFormatter.jsx";
import { OpenAIChatCompletionsAdapterSection3 as OpenAIChatCompletionsAdapterSection3Import } from "./OpenAIChatCompletionsAdapter.jsx";
import { AttachmentTextExtractionApi as AttachmentTextExtractionApiImport } from "../attachments/AttachmentTextExtraction.jsx";
import { ProviderToolConstantsApi as ProviderToolConstantsApiImport } from "./ProviderToolConstants.jsx";
import * as SentryBrowserPackage2 from "@sentry/browser";
const SentryBrowserImport2 = {
  f: SentryBrowserPackage2["metrics"]
};
import { OpenAIChatCompletionsAdapterSection1 as OpenAIChatCompletionsAdapterSection1Import } from "./OpenAIChatCompletionsAdapter.jsx";
import { ProviderCatalogApi as ProviderCatalogApiImport } from "../ProviderCatalog.jsx";
import { ClaudeRequestAdapterSection2 as ClaudeRequestAdapterSection2Import } from "./ClaudeRequestAdapter.jsx";
import { RuntimeEnvironmentApi as RuntimeEnvironmentApiImport } from "../state/RuntimeEnvironment.jsx";
let GeminiRequestAdapterSection2;
let GeminiRequestAdapterApi;
let GeminiRequestAdapterSection1;
var OpenAIChatCompletionsAdapterApi = OpenAIChatCompletionsAdapterApiImport;
var ClaudeRequestAdapterApi = ClaudeRequestAdapterApiImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
var TextRangeExtractorSection1 = TextRangeExtractorSection1Import;
var SentryBrowser = SentryBrowserImport;
var ContextWindowTruncationApi = ContextWindowTruncationApiImport;
var Lodash = LodashImport;
var PublicNetworkAddressValidationApi = PublicNetworkAddressValidationApiImport;
var ClaudeRequestAdapterSection1 = ClaudeRequestAdapterSection1Import;
var ModelImageMimeSupportApi = ModelImageMimeSupportApiImport;
var ContextWindowTruncationSection1 = ContextWindowTruncationSection1Import;
var WebSearchActionLabelsApi = WebSearchActionLabelsApiImport;
import { handleGroundingMetadataTextContent } from "./GeminiRequestAdapterParts/handleGroundingMetadataTextContent.jsx";
var ApplicationConstantsApi = ApplicationConstantsApiImport;
var OpenAIChatCompletionsAdapterSection2 = OpenAIChatCompletionsAdapterSection2Import;
let x = "Something went wrong. This could be a temporary network connection issue. Please try again or contact support. Opening the console might help clarifying the issue.";
let v = /^data\: (.*)(?:\n\n|\r\r|\r\n\r\n)/;
let E = o => {
  try {
    if (!o || "object" != typeof o) return null;
    let s = (Array.isArray(o.webSearchQueries) ? o.webSearchQueries : []).map((o, s) => {
      let l = `gws_call_${(0, ChatUtilitiesApi.md5Hash)(`gemini:${s}:${o}`)}`,
        c = o ? (0, WebSearchActionLabelsApi.s)(o) : void 0;
      return {
        id: l,
        provider: "gemini",
        toolName: "web_search",
        ...(c ? {
          description: c
        } : {})
      };
    });
    return s.length > 0 ? {
      version: 1,
      calls: s
    } : null;
  } catch (error) {
    return console.error("Failed to build webSearch (gemini)", error), SentryBrowser.y(error), null;
  }
};
let A = [{
  name: "temperature",
  keyName: "generationConfig.temperature",
  type: "number"
}, {
  name: "topP",
  keyName: "generationConfig.topP",
  type: "number"
}, {
  name: "topK",
  keyName: "generationConfig.topK",
  type: "number"
}, {
  name: "maxTokens",
  keyName: "generationConfig.maxOutputTokens",
  type: "number"
}, {
  name: "reasoningEffort",
  keyName: "generationConfig.thinkingConfig.thinkingLevel",
  type: "enum",
  options: ["low", "high"]
}, {
  name: "imageSize",
  keyName: "generationConfig.imageConfig.imageSize",
  type: "enum",
  options: ["1K", "2K", "4K"]
}];
async function k({
  endpoint = "https://generativelanguage.googleapis.com/v1beta/models",
  model: model2,
  modelInfo,
  temperature,
  reasoningEffort,
  topP,
  topK,
  maxTokens,
  imageSize,
  parameterDefinitions = [],
  extraModelParamsEnabled,
  extraModelParamsJSON,
  safetySettings,
  contextLimit = 0,
  contextLengthOverride,
  signal,
  stream,
  messages,
  functions,
  providerTools,
  providerToolDefinitions = [],
  extras = {},
  headers = {},
  proxyEnabled = false,
  onStreamStarted = () => {},
  onStreamTextChunk = o => {},
  onContextSkipped = () => {},
  onAborted = () => {},
  onStreamError = () => {},
  promptCachingEnabled,
  onRequestPrepared,
  cacheController,
  blobStorageController,
  thinkingOptions
} = {}) {
  let et,
    contents,
    tools,
    systemInstruction,
    ei = ["system", "user", "assistant", "function", "tool"],
    {
      contextMessages,
      skipped
    } = (0, ContextWindowTruncationApi.o)({
      model: model2,
      messages: messages.filter(o => ei.includes(o.role)),
      contextLimit,
      allowedContextLength: (0, ContextWindowTruncationApi.x)(contextLengthOverride || modelInfo?.contextLength),
      dependencies: {
        getEstimatedTokens: TextRangeExtractorSection1.v,
        getUncachedEstimatedTokens: TextRangeExtractorSection1.R,
        getTextContent: ChatUtilitiesApi.getMessageText
      }
    });
  onContextSkipped?.(skipped);
  try {
    ({
      contents,
      tools,
      systemInstruction
    } = await (0, ClaudeRequestAdapterSection1.f)({
      messages: contextMessages,
      functions,
      providerTools,
      providerToolDefinitions,
      cacheController,
      blobStorageController,
      pdfSupported: modelInfo?.pdfSupported,
      multimodalFunctionResponseSupported: (0, ModelImageMimeSupportApi.u)(modelInfo),
      mixedToolsSupported: modelInfo?.mixedToolsSupported
    }));
  } catch (error) {
    return console.error("failed to process request data", error), {
      error: error.message || x
    };
  }
  let el = "gemini-pro" !== modelInfo.modelID;
  !el && systemInstruction && contents.unshift({
    role: "user",
    parts: systemInstruction.parts
  }, {
    role: "model",
    parts: [{
      text: "Understood"
    }]
  });
  let eu = el ? systemInstruction : void 0,
    ec = extraModelParamsEnabled && (0, ChatUtilitiesApi.tryParseJson)(extraModelParamsJSON) || {},
    ed = {
      system_instruction: false !== modelInfo.systemMessageSupported ? eu : void 0,
      contents,
      tools,
      toolConfig: tools?.length && modelInfo?.mixedToolsSupported ? {
        includeServerSideToolInvocations: true
      } : void 0,
      generationConfig: {
        ...(modelInfo.responseModalitiesSupported ? {
          responseModalities: ["Text", "Image"]
        } : {}),
        ...(modelInfo.thinkingSupported ? {
          thinkingConfig: {
            includeThoughts: !!thinkingOptions?.enabled
          }
        } : {})
      },
      safetySettings: safetySettings ? Object.entries(safetySettings).map(([o, s]) => ({
        category: o,
        threshold: s
      })) : void 0,
      ...ec,
      ...extras
    };
  (0, OpenAIChatCompletionsAdapterSection2.c)({
    body: ed,
    modelParameters: {
      temperature,
      topP,
      topK,
      maxTokens,
      reasoningEffort,
      imageSize
    },
    parameterDefinitions: (0, OpenAIChatCompletionsAdapterSection2.W)(A, parameterDefinitions),
    parameterTransformers: {
      geminiThinkingBugdet: ({
        parameterDefinition
      }) => {
        let s = (() => {
          let o = reasoningEffort ? ApplicationConstantsApi.l[reasoningEffort] : 0;
          if (0 === o) return 0;
          let s = parseInt(maxTokens) || modelInfo.maxOutputTokens;
          return s && o ? Math.max(Math.min(parseInt(o * s), ApplicationConstantsApi.Q), ApplicationConstantsApi.E) : null;
        })();
        return "number" == typeof s ? {
          keyName: parameterDefinition.keyName || "generationConfig.thinkingConfig.thinkingBudgetTokens",
          value: s
        } : null;
      }
    }
  });
  try {
    let {
        apiKey,
        ...u
      } = headers,
      c = `${modelInfo.modelID}:${stream ? "streamGenerateContent?alt=sse" : "generateContent"}`,
      d = {
        "Content-Type": "application/json",
        ...u,
        ...(apiKey ? {
          "x-goog-api-key": apiKey
        } : {})
      },
      p = endpoint;
    proxyEnabled && d["x-target-endpoint"] ? d["x-target-endpoint"] = d["x-target-endpoint"].endsWith("/") ? d["x-target-endpoint"] + c : d["x-target-endpoint"] + "/" + c : p = p.endsWith("/") ? p + c : p + "/" + c, onRequestPrepared && onRequestPrepared({
      endpoint: p,
      headers: d,
      body: ed
    }), performance.now();
    try {
      et = await (0, PublicNetworkAddressValidationApi.C)(p, {
        method: "POST",
        signal,
        body: JSON.stringify(ed),
        headers: d
      });
    } catch (error) {
      if (error instanceof TypeError) return {
        code: "client_fetch_error",
        error: "Could not connect to the API. Please check your network connection and try again (code: 4)."
      };
      throw error;
    }
  } catch (error) {
    if ("AbortError" === error.name) return void onAborted();
    throw error;
  }
  if (500 === et.status) return {
    status: et.status,
    error: "Could not connect to API server. Usually this is a temporary problem. Please try again. If the problem persist, please contact support."
  };
  if (et.status >= 400) {
    let o;
    try {
      o = (await et.clone().json()) || {};
    } catch {
      return console.error("Could not parse JSON response from Gemini API, status", et.status), {
        status: et.status,
        error: "Sorry, this model is currently experiencing a problem from the server side. Please try again later or select another model."
      };
    }
    if (o.userMessage) return {
      status: et.status,
      error: o.userMessage
    };
    if ("tm_not_authorized" === o.code) return {
      status: et.status,
      error: "Your session has expired. Please reload the app and try again."
    };
    let s = o.error?.message || o[0]?.error?.message;
    return "string" == typeof s && s.includes("not supported for StreamGenerateContent") ? {
      status: et.status,
      error: `Sorry, your API Key does not have access to the model ${modelInfo.title} (${modelInfo.id}). Please select another model.`
    } : {
      status: et.status,
      error: `Sorry, the provider of this model has rejected your request (Message: ${s || "(Unknown)"}). Please try again or contact support.`
    };
  }
  if (!et.ok) return {
    status: et.status,
    error: x
  };
  let ep = null,
    em = false;
  if (stream) {
    let o = et.body.pipeThrough(new TextDecoderStream("utf8", {
      fatal: true
    })).getReader();
    onStreamStarted();
    try {
      let s = "";
      for (;;) {
        let {
          value,
          done
        } = await o.read();
        if (done) break;
        let d = (s += value).match(v);
        for (; d;) {
          let o;
          try {
            o = JSON.parse(d[1]);
          } catch (error) {
            throw console.log(error.message), error;
          }
          let {
              content,
              tool_calls,
              usage,
              reasoning_content,
              finish,
              metaBlobs,
              groundingMetadata,
              otherGeminiOutputs,
              geminiOutputOrder
            } = (0, ClaudeRequestAdapterSection1.Y)(o),
            x = groundingMetadata || ep?.groundingMetadata,
            A = handleGroundingMetadataTextContent({
              groundingMetadata,
              textContent: (0, ChatUtilitiesApi.getMessageText)(content)
            }),
            k = (0, ContextWindowTruncationSection1.N)((ep?.content || []).concat(content || []), "").map(o => "text" === o.type && A?.length ? {
              ...o,
              textAnnotations: A
            } : o),
            I = E(x);
          ep = {
            ...ep,
            finish,
            usage,
            role: "assistant",
            content: k,
            reasoning_content: (ep?.reasoning_content || "") + (reasoning_content || ""),
            ...(tool_calls ? {
              tool_calls: (ep?.tool_calls || []).concat(tool_calls)
            } : {}),
            ...(otherGeminiOutputs?.length ? {
              otherGeminiOutputs: (ep?.otherGeminiOutputs || []).concat(otherGeminiOutputs)
            } : {}),
            ...(geminiOutputOrder?.length ? {
              geminiOutputOrder: (ep?.geminiOutputOrder || []).concat(geminiOutputOrder.map(o => ({
                ...o,
                index: (ep?.geminiOutputOrder?.length || 0) + o.index
              })))
            } : {}),
            ...(metaBlobs?.length ? {
              metaBlobs: (ep?.metaBlobs || []).concat(metaBlobs)
            } : {}),
            ...(x ? {
              groundingMetadata: x
            } : {}),
            ...(I ? {
              webSearch: I
            } : {})
          }, reasoning_content && !ep._reasoning_start && (ep._reasoning_start = Date.now()), !ep._reasoning_start || reasoning_content || ep._reasoning_finish || (ep._reasoning_finish = Date.now()), onStreamTextChunk(ep), d = (s = s.substring(d[0].length)).match(v);
        }
      }
    } catch (error) {
      "AbortError" === error.name ? (o.releaseLock(), em = true) : (console.error("Stream processing error", error), onStreamError(error));
    } finally {
      if (ep?.geminiOutputOrder?.length) {
        let o = new Set([].concat(ep.content || [], ep.tool_calls || [], ep.otherGeminiOutputs || []).map(o => o?.id).filter(Boolean)),
          s = ep.geminiOutputOrder.filter(s => s?.id && o.has(s.id));
        s.length ? ep.geminiOutputOrder = s : delete ep.geminiOutputOrder;
      }
    }
  } else {
    let o = await et.json();
    ep = {
      role: "assistant",
      ...(0, ClaudeRequestAdapterSection1.Y)(o)
    };
  }
  let eh = handleGroundingMetadataTextContent({
    groundingMetadata: ep.groundingMetadata,
    textContent: (0, ChatUtilitiesApi.getMessageText)(ep.content)
  });
  Array.isArray(ep?.content) && (ep.content = ep.content.map(o => "text" === o.type && eh?.length ? {
    ...o,
    textAnnotations: eh
  } : o));
  let eg = E(ep?.groundingMetadata);
  eg && (ep.webSearch = eg);
  let ef = ep?.usage;
  if (!ef) {
    let o = (0, TextRangeExtractorSection1.v)(ep?.content),
      s = (0, TextRangeExtractorSection1.v)(messages.map(o => o.content).join("\n"));
    ef = {
      completion_tokens: o,
      prompt_tokens: s,
      total_tokens: o + s
    };
  }
  return {
    response: {
      ...ep,
      ...(em ? {
        tmMetadata: {
          incomplete: true
        }
      } : {}),
      model: model2,
      usage: ef,
      finish: ep?.finish,
      ...(ep?.reasoning_content ? {
        _reasoning_finish: ep._reasoning_finish || Date.now()
      } : {})
    }
  };
}
var UuidUtilitiesApi = UuidUtilitiesApiImport;
var AttachmentContentBuildersApi = AttachmentContentBuildersApiImport;
var AttachmentPromptFormatterApi = AttachmentPromptFormatterApiImport;
var OpenAIChatCompletionsAdapterSection3 = OpenAIChatCompletionsAdapterSection3Import;
var AttachmentTextExtractionApi = AttachmentTextExtractionApiImport;
var ProviderToolConstantsApi = ProviderToolConstantsApiImport;
var SentryBrowser2 = SentryBrowserImport2;
let M = {
  message: ["id", "type", "role", "content", "status"],
  function_call: ["id", "type", "call_id", "name", "arguments", "status", "namespace"],
  function_call_output: ["id", "type", "call_id", "output", "status"],
  reasoning: ["id", "type", "summary", "encrypted_content", "status"],
  code_interpreter_call: ["id", "type", "code", "container_id", "outputs", "status"],
  web_search_call: ["id", "type", "action", "status"],
  file_search_call: ["id", "type", "queries", "results", "status"]
};
let U = ["type", "role", "content", "status", "phase"];
let N = {
  system: ["input_text"],
  user: ["input_text", "input_image", "input_file"],
  assistant: ["output_text", "refusal"],
  tool: ["input_text", "input_image", "input_file"]
};
let $ = {
  input_text: ["type", "text"],
  input_image: ["type", "image_url", "file_id", "detail"],
  input_file: ["type", "file_id", "filename", "file_url", "file_data", "detail"],
  output_text: ["type", "text", "annotations", "logprobs"],
  refusal: ["type", "refusal"]
};
let B = ({
  content,
  role
}) => {
  if (!Array.isArray(content)) return content;
  let l = N[role] || [];
  return content.filter(o => l.includes(o?.type)).map(o => Lodash.default.pickBy(Lodash.default.pick(o, $[o.type]), o => null != o));
};
let L = o => {
  let s = Array.isArray(o?.content) ? o.content : null;
  return o?.output_item_id || o?.id || s?.find(o => o.output_item_id)?.output_item_id || s?.find(o => o.id)?.id;
};
import { handleMessagesCacheController } from "./GeminiRequestAdapterParts/handleMessagesCacheController.jsx";
let F = o => {
  var s;
  if (!Array.isArray(o?.output)) return console.warn("Invalid OpenAI response format:", o), {
    content: [],
    tool_calls: []
  };
  let l = (o => {
      if (!Array.isArray(o)) return [];
      let s = -1;
      return (o.forEach((o, l) => {
        o?.type === "message" && o?.role === "user" && (s = l);
      }), -1 === s) ? o : o.slice(s + 1);
    })(o.output),
    c = l.flatMap(o => {
      if ("message" === o.type) return (o.content || []).map(s => ({
        id: o.id,
        output_item_id: o.id,
        type: "refusal" === s.type ? "refusal" : "text",
        text: s.text || s.refusal || "",
        ...(Array.isArray(s.annotations) && s.annotations.length ? {
          textAnnotations: s.annotations.map(o => "url_citation" === o.type ? {
            apiType: "openai",
            startIndex: o.start_index,
            endIndex: o.end_index,
            sources: [{
              url: o.url,
              title: o.title
            }],
            type: "tm_web_search_source",
            originalAnnotation: o
          } : "container_file_citation" === o.type ? {
            apiType: "openai",
            startIndex: o.start_index,
            endIndex: o.end_index,
            fileID: o.file_id,
            fileName: o.filename,
            type: "tm_file_attachment",
            originalAnnotation: o
          } : {
            type: "tm_unsupported_annotation",
            apiType: "openai",
            originalAnnotation: o
          })
        } : {})
      }));
      if ("code_interpreter_call" === o.type) {
        if (!o || "code_interpreter_call" !== o.type) return [];
        let s = [];
        if (s.push({
          type: ProviderToolConstantsApi.m,
          id: o.id,
          name: ProviderToolConstantsApi.$.OPENAI_CODE_EXECUTION,
          input: {
            code: o.code || ""
          },
          originalCall: o
        }), o.status && "in_progress" !== o.status) {
          let l = "completed" === o.status;
          s.push({
            type: ProviderToolConstantsApi.e,
            callID: o.id,
            name: ProviderToolConstantsApi.$.OPENAI_CODE_EXECUTION,
            output: {
              stdout: "",
              stderr: l ? "" : "Code execution failed"
            },
            originalResult: o
          });
        }
        return s;
      }
      return [];
    }),
    d = l.filter(o => "reasoning" === o.type),
    p = d.flatMap(o => (o.summary || []).map(o => o.text || "")).join("\n\n"),
    h = l.filter(o => "function_call" === o.type).map(o => ({
      id: o.call_id,
      output_item_id: o.id,
      call_id: o.call_id,
      type: "function",
      function: {
        name: o.name,
        arguments: o.arguments
      }
    })),
    g = o.usage?.input_tokens_details?.cached_tokens,
    f = g ? o.usage?.input_tokens - g : o.usage?.input_tokens,
    y = {
      completion_tokens: o.usage?.output_tokens,
      prompt_tokens: f,
      total_tokens: o.usage?.total_tokens,
      ...(g ? {
        cache_read_input_tokens: g
      } : {})
    },
    b = "max_output_tokens" === (s = o.incomplete_details?.reason) ? "length" : s,
    w = {
      content: c,
      tool_calls: h,
      otherOutputs: l.filter(o => "message" !== o.type && "function_call" !== o.type && "reasoning" !== o.type && "code_interpreter_call" !== o.type),
      outputOrder: l.map((o, s) => Lodash.default.pickBy({
        index: s,
        type: o?.type,
        id: o?.id,
        call_id: o?.call_id
      }, o => void 0 !== o)),
      usage: y,
      finish: b,
      reasoning_summary: d,
      reasoning_content: p,
      _reasoning_start: o._reasoning_start,
      _reasoning_finish: o._reasoning_finish
    },
    S = null;
  try {
    S = (({
      processedResponse
    }) => {
      if (!processedResponse || "object" != typeof processedResponse) return null;
      let s = (Array.isArray(processedResponse.otherOutputs) ? processedResponse.otherOutputs : []).filter(o => o?.type === "web_search_call").map((o, s) => {
        let l,
          c = "string" == typeof o?.id ? o.id : void 0,
          d = o?.action?.type,
          p = o?.action?.query,
          m = o?.action?.url,
          h = o?.action?.pattern;
        return "search" === d && p ? l = (0, WebSearchActionLabelsApi.s)(p) : "open_page" === d && m ? l = (0, WebSearchActionLabelsApi.w)(m) : "find_in_page" === d && h && m && (l = (0, WebSearchActionLabelsApi.X)({
          pattern: h,
          url: m
        })), {
          id: `ows_call_${(0, ChatUtilitiesApi.md5Hash)(c || `${s}:${p || m || ""}`)}`,
          provider: "openai",
          toolName: "web_search",
          ...(l ? {
            description: l
          } : {})
        };
      });
      return s.length > 0 ? {
        version: 1,
        calls: s
      } : null;
    })({
      processedResponse: w
    });
  } catch (error) {
    console.error("Failed to build webSearch", error);
  }
  return {
    ...w,
    ...(S ? {
      webSearch: S
    } : {})
  };
};
import { handleDataBuffer } from "./GeminiRequestAdapterParts/handleDataBuffer.jsx";
import { handleContentEndpoint } from "./GeminiRequestAdapterParts/handleContentEndpoint.jsx";
var OpenAIChatCompletionsAdapterSection1 = OpenAIChatCompletionsAdapterSection1Import;
let G = "Something went wrong. This could be a temporary network connection issue. Please try again or contact support. Opening the console might help clarifying the issue.";
let W = /(?:^|\r?\n)data:\s*(.*)(?:\n\n|\r\r|\r\n\r\n)/;
let z = [{
  name: "temperature",
  keyName: "temperature",
  type: "number"
}, {
  name: "presencePenalty",
  keyName: "presence_penalty",
  type: "number"
}, {
  name: "frequencyPenalty",
  keyName: "frequency_penalty",
  type: "number"
}, {
  name: "topP",
  keyName: "top_p",
  type: "number"
}, {
  name: "maxTokens",
  keyName: "max_output_tokens",
  type: "number"
}, {
  name: "reasoningEffort",
  keyName: "reasoning.effort",
  type: "enum",
  options: ["low", "medium", "high"]
}];
async function K({
  endpoint = "https://api.openai.com/v1/responses",
  model: model2,
  modelInfo,
  temperature,
  reasoningEffort,
  presencePenalty,
  frequencyPenalty,
  extraModelParamsEnabled,
  extraModelParamsJSON,
  topP,
  maxTokens,
  parameterDefinitions = [],
  contextLimit = 0,
  contextLengthOverride,
  signal,
  stream,
  messages,
  functions,
  providerTools,
  providerToolDefinitions = [],
  extras = {},
  headers = {},
  onStreamStarted = () => {},
  onStreamTextChunk = o => {},
  onModelUnavailable = () => {},
  onContextSkipped = () => {},
  onFreeMessagesCountChanged = () => {},
  onAborted = () => {},
  onStreamError = () => {},
  onRequestPrepared = () => {},
  cacheController,
  blobStorageController,
  promptCachingEnabled,
  thinkingOptions,
  runInBackground = false
} = {}) {
  let en,
    ea,
    ei = ["text", "image_url", "input_audio", "refusal", "audio", "file", ...ApplicationConstantsApi.p],
    eo = ["system", "user", "assistant", "function", "tool"],
    {
      contextMessages,
      skipped
    } = (0, ContextWindowTruncationApi.o)({
      messages: messages.filter(o => eo.includes(o.role)).map(o => ({
        ...o,
        type: void 0
      })).map(o => o.tool_calls ? {
        ...o,
        tool_calls: o.tool_calls.map(o => Lodash.default.omit(o, ["index", "pluginUUID", "pluginFunctionID", "thoughtSignature"]))
      } : o).map(o => {
        if (Array.isArray(o.content)) {
          let s = o.content.filter(o => ei.includes(o.type));
          return s.length !== o.content.length && console.warn(`Some content in the message is not supported: ${o.content.filter(o => !ei.includes(o.type)).map(o => o.type).join(", ")}`), {
            ...o,
            content: s
          };
        }
        return o;
      }).map(o => "system" === o.role && false === modelInfo.systemMessageSupported ? {
        ...o,
        role: "user"
      } : o),
      contextLimit,
      allowedContextLength: (0, ContextWindowTruncationApi.x)(contextLengthOverride || modelInfo?.contextLength),
      dependencies: {
        getEstimatedTokens: TextRangeExtractorSection1.v,
        getUncachedEstimatedTokens: TextRangeExtractorSection1.R,
        getTextContent: ChatUtilitiesApi.getMessageText
      }
    });
  onContextSkipped?.(skipped);
  let eu = stream && !runInBackground;
  if (modelInfo?.streamOutputSupported === false && eu) return {
    error: `The model you are using (${modelInfo.title}) doesn't support streaming output. Please disable output streaming and try again.`
  };
  let ec = extraModelParamsEnabled && (0, ChatUtilitiesApi.tryParseJson)(extraModelParamsJSON) || {};
  try {
    ea = await handleMessagesCacheController({
      messages: contextMessages,
      cacheController,
      blobStorageController,
      reasoningSupported: modelInfo?.reasoningSupported || modelInfo?.thinkingSupported,
      pdfSupported: modelInfo?.pdfSupported,
      pdfDetail: modelInfo?.providerID === "openai" ? "low" : void 0,
      externalImageURLSupported: modelInfo?.externalImageURLSupported
    });
  } catch (error) {
    return console.error(error), {
      error: error.message
    };
  }
  let ed = runInBackground && ["o3", "o4-mini"].includes(model2),
    ep = runInBackground || providerTools?.includes("PROVIDER_CODE_EXECUTION"),
    em = "gpt-5-chat-latest" !== model2;
  try {
    let u = {
        "Content-Type": "application/json",
        ...headers
      },
      c = {
        model: model2,
        ...(modelInfo?.reasoningSupported || modelInfo?.thinkingSupported ? {
          reasoning: {
            summary: thinkingOptions ? "auto" : void 0
          },
          include: em ? ["reasoning.encrypted_content"] : []
        } : {}),
        stream: eu,
        input: ea,
        store: !!ep || void 0,
        background: !!runInBackground || void 0,
        service_tier: ed ? "flex" : void 0,
        ...(functions?.length || providerTools?.length ? {
          tools: [...(0, OpenAIChatCompletionsAdapterSection1.v)({
            providerTools,
            providerToolDefinitions,
            apiType: "openai-response-api"
          }), ...(functions || []).map(o => {
            let s = o.type || "function";
            return "function" !== s ? {
              ...o,
              type: s
            } : {
              ...o,
              type: s,
              strict: o.strict ?? false
            };
          })],
          tool_choice: "auto"
        } : {})
      };
    (0, OpenAIChatCompletionsAdapterSection2.c)({
      body: c,
      modelParameters: {
        temperature,
        presencePenalty,
        frequencyPenalty,
        topP,
        maxTokens: parseInt(maxTokens),
        reasoningEffort
      },
      parameterDefinitions: (0, OpenAIChatCompletionsAdapterSection2.W)(z, parameterDefinitions)
    }), c = {
      ...c,
      ...ec,
      ...extras,
      reasoning: ec.reasoning || extras.reasoning ? {
        ...c.reasoning,
        ...ec.reasoning,
        ...extras.reasoning
      } : c.reasoning
    }, false === promptCachingEnabled ? c.prompt_cache_options = {
      mode: "explicit"
    } : "extended" === promptCachingEnabled && (c.prompt_cache_options = {
      ...c.prompt_cache_options,
      ttl: "12h"
    }), onRequestPrepared?.({
      endpoint,
      headers: u,
      body: c
    });
    try {
      en = await (0, PublicNetworkAddressValidationApi.C)(endpoint, {
        method: "POST",
        signal,
        headers: u,
        body: JSON.stringify(c)
      });
    } catch (error) {
      if (error instanceof TypeError) return {
        code: "client_fetch_error",
        error: "Could not connect to the API. Please check your network connection and try again (code: 2)."
      };
      throw error;
    }
  } catch (error) {
    if ("AbortError" === error.name) return void onAborted();
    throw error;
  }
  if (500 === en.status) return {
    status: en.status,
    error: "Could not connect to OpenAI API. Please try again later. This could be because OpenAI's server is experiencing high demand and rejected your request. Go to https://status.openai.com/ to check their status."
  };
  if (en.status >= 400) {
    let o;
    try {
      o = await en.clone().json();
    } catch (error) {
      return console.error("Could not parse JSON response from OpenAI API", error), console.error("Original error message:", await en.clone().text()), {
        status: en.status,
        error: "Sorry, this model is currently experiencing a problem from the server side. Please try again later or select another model. Open the console log to see the original error message."
      };
    }
    if ("access_denied" === o.error) return {
      status: en.status,
      error: "Access denied. Please try to reopen the app. If the issue persists, please contact support."
    };
    if (o.error?.code === "setapp_refresh_token_failed") return window.webkit?.messageHandlers?.TypingMindMacApp?.postMessage("SETAPP_REFRESH_TOKEN_FAILED"), {
      status: en.status,
      error: "Your login session has expired. Please close the app and reopen again."
    };
    if (o.error?.type === "insufficient_quota") return {
      status: en.status,
      error: "Your OpenAI API key has run out of quota. Please go to your OpenAI Dashboard to fix this: https://platform.openai.com/account/billing/overview"
    };
    if (429 === en.status) {
      if (o.userMessage) return {
        status: en.status,
        error: o.userMessage
      };
      let u = modelInfo?.source || model2;
      return {
        status: en.status,
        error: `${u} has rejected your request with error code 429. Here are the possible reasons: 1. You are sending requests too quickly; 2. You have hit your maximum monthly spend (hard limit); 3. The model is currently overloaded. Here is the error message from ${u}: ` + (o.error?.message || "")
      };
    }
    if (o.error && "invalid_api_key" === o.error.code) {
      let o = headers?.Authorization || headers?.authorization;
      return o && o.includes("encrypted-") ? {
        status: en.status,
        error: "API Key is locked, please unlock it first."
      } : {
        status: en.status,
        error: "Invalid API key or the API key has been revoked."
      };
    }
    if (o.error && "context_length_exceeded" === o.error.code) return {
      status: en.status,
      code: "context_length_exceeded",
      error: o.error?.message
    };
    if (o.error?.code === "model_not_found" && modelInfo.availableSoon) return {
      status: en.status,
      code: "model_available_soon",
      error: `${modelInfo?.source} has not released the ${modelInfo.modelID} model for API use yet. Please try again later or check the latest announcement from ${modelInfo?.source}.`
    };
    if (o.error && o.error.message) {
      let message = o.error.message;
      message.match(/The model: `(.*)` does not exist/) && (message += `. You are using ${model2} model. Please change the model in the setting and try again.`), onModelUnavailable();
      let c = modelInfo?.source || model2;
      return {
        status: en.status,
        error: `Sorry, ${c} has rejected your request. Here is the error message from ${c}: ` + message
      };
    }
    return o.userMessage ? {
      status: en.status,
      error: o.userMessage
    } : "tm_not_authorized" === o.code ? {
      status: en.status,
      error: "Your session has expired. Please reload the app and try again."
    } : {
      status: en.status,
      error: G + " Technical details: " + JSON.stringify(o),
      serverError: o
    };
  }
  if (!en.ok) return {
    status: en.status,
    error: G + " Technical details: Not OK."
  };
  let eh = en.headers.get("x-remaining-free-messages");
  eh && onFreeMessagesCountChanged(Number(eh));
  let eg = null,
    ef = null,
    ey = false;
  if (eu) {
    if ("u" < typeof TextDecoderStream) return {
      error: "Your browser doesn't support streaming response. Please upgrade your browser to the latest version or turn off streaming."
    };
    let o = en.body.pipeThrough(new TextDecoderStream("utf8", {
      fatal: true
    })).getReader();
    onStreamStarted();
    let s = {};
    try {
      let l = "";
      for (;;) {
        let {
          value,
          done
        } = await o.read();
        if (done) break;
        let d = (l += value).match(W);
        for (; d && "[DONE]" !== d[1].trim();) {
          let o = JSON.parse(d[1]);
          s = handleDataBuffer({
            data: o,
            buffer: s
          });
          let {
            content,
            tool_calls,
            reasoning_content,
            _reasoning_start,
            _reasoning_finish,
            webSearch
          } = F(s);
          (content.length || tool_calls?.length || webSearch?.calls?.length || reasoning_content) && onStreamTextChunk({
            content,
            tool_calls: tool_calls?.length ? tool_calls : void 0,
            reasoning_content,
            _reasoning_start,
            _reasoning_finish,
            ...(webSearch ? {
              webSearch
            } : {})
          }), d = (l = l.slice(d.index + d[0].length)).match(W);
        }
      }
    } catch (error) {
      console.error("Error while reading streaming response:", error), "AbortError" === error.name ? (o.releaseLock(), ey = true) : onStreamError(error);
    }
    let l = F(s);
    if (eg = {
      role: "assistant",
      ...l,
      ...(ey ? {
        tmMetadata: {
          incomplete: true
        }
      } : {})
    }, l.usage) ef = l.usage;else {
      let o = (0, TextRangeExtractorSection1.v)(l.content),
        s = (0, TextRangeExtractorSection1.v)(contextMessages.map(o => (0, ChatUtilitiesApi.getMessageText)(o.content)).join("\n"));
      ef = {
        completion_tokens: o,
        prompt_tokens: s,
        total_tokens: o + s
      };
    }
  } else {
    let o = await en.json();
    if (runInBackground) return {
      backgroundRequestID: o.id
    };
    let s = F(o);
    eg = {
      role: "assistant",
      ...s
    }, ef = s.usage;
  }
  if (eg?.tool_calls && 0 === eg.tool_calls.length && eg.content && delete eg.tool_calls, providerTools?.includes("PROVIDER_CODE_EXECUTION")) {
    let s = await handleContentEndpoint({
      content: eg.content,
      endpoint,
      headers
    });
    s?.length && (eg.content = [...eg.content, ...s]);
  }
  return {
    response: {
      ...eg,
      usage: ef
    }
  };
}
import { handleEndpointRequestID } from "./GeminiRequestAdapterParts/handleEndpointRequestID.jsx";
GeminiRequestAdapterSection2 = {
  U: K,
  Y: handleEndpointRequestID
};
var ProviderCatalogApi = ProviderCatalogApiImport;
let X = ["encrypted_content", "reasoning_content", "reasoning_details", "reasoning", "reasoning_summary", "_reasoning_start", "_reasoning_finish"];
let Q = ["signature", "thoughtSignature", "_reasoning_start", "_reasoning_finish"];
let Z = (o, s) => Array.isArray(o) ? o.map(o => Z(o, s)) : o && "object" == typeof o ? Object.fromEntries(Object.entries(o).filter(([o]) => !s.includes(o)).map(([o, l]) => [o, Z(l, s)])) : o;
var ClaudeRequestAdapterSection2 = ClaudeRequestAdapterSection2Import;
let et = (0, RuntimeEnvironmentApiImport.Z)();
let er = {
  openai: "reasoning_effort",
  "openai-response-api": "reasoning.effort"
};
let en = ["none", "minimal", "low", "medium", "high", "xhigh", "max"];
import { readOVERRIDEHOSTEDCOMPLETIONENDPOINT } from "./GeminiRequestAdapterParts/readOVERRIDEHOSTEDCOMPLETIONENDPOINT.jsx";
GeminiRequestAdapterApi = {
  f: readOVERRIDEHOSTEDCOMPLETIONENDPOINT
}, GeminiRequestAdapterSection1 = {
  f: () => {
    let o,
      s = "";
    return {
      trackStream(l) {
        let c = Date.now(),
          d = (0, ChatUtilitiesApi.getMessageText)(l.content);
        !o && (0, ProviderToolConstantsApi.o)(l) && (o = {
          startedAt: c
        });
        let p = !!d.trim() && d !== s;
        return o && null == o.finishedAt && p && (o = {
          ...o,
          finishedAt: c
        }), s = d, o;
      },
      finish() {
        if (o) return {
          ...o,
          finishedAt: o.finishedAt ?? Date.now()
        };
      }
    };
  }
};
export { GeminiRequestAdapterSection1, GeminiRequestAdapterApi, GeminiRequestAdapterSection2 };
export { ChatUtilitiesApi, M, U, B, OpenAIChatCompletionsAdapterSection3, AttachmentTextExtractionApi, AttachmentPromptFormatterApi, ContextWindowTruncationSection1, ApplicationConstantsApi, ProviderToolConstantsApi, N, L, SentryBrowser2, PublicNetworkAddressValidationApi, AttachmentContentBuildersApi, UuidUtilitiesApi, SentryBrowser, G, F, ProviderCatalogApi, ClaudeRequestAdapterApi, k, OpenAIChatCompletionsAdapterApi, K, et, OpenAIChatCompletionsAdapterSection2, ClaudeRequestAdapterSection2, X, Z, Q, er, en };
