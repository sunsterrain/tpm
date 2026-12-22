import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { md5Hash, getMessageText, tryParseJson } from "../ChatUtilities.jsx";
import {
  estimateTokenCountMemoized,
  estimateTokenCount,
} from "../attachments/TextRangeExtractor.jsx";
import "@sentry/browser";
import {
  truncateMessagesToContext,
  reserveContextHeadroom,
} from "../chat/ContextWindowTruncation.jsx";
import * as Lodash from "lodash";
import { PublicNetworkAddressValidationApi as PublicNetworkAddressValidationApiImport } from "../state/PublicNetworkAddressValidation.jsx";
import { fetchUrl } from "../state/PublicNetworkAddressValidation.jsx";
import "./ClaudeRequestAdapter.jsx";
import "./ModelImageMimeSupport.jsx";
import "../chat/ContextWindowTruncation.jsx";
import {
  formatSearchLabel,
  formatOpenLabel,
  formatFindInPageLabel,
} from "../chat/WebSearchActionLabels.jsx";
import { SYNCABLE_BLOCK_TYPES } from "../state/ApplicationConstants.jsx";
import {
  handleBodyModelParameters,
  mergeByName,
} from "./OpenAIChatCompletionsAdapter.jsx";
import { UuidUtilitiesApi as UuidUtilitiesApiImport } from "../state/UuidUtilities.jsx";
import { AttachmentContentBuildersApi as AttachmentContentBuildersApiImport } from "../attachments/AttachmentContentBuilders.jsx";
import "../attachments/AttachmentPromptFormatter.jsx";
import { AttachmentTextExtractionApi as AttachmentTextExtractionApiImport } from "../attachments/AttachmentTextExtraction.jsx";
import {
  PROVIDER_TOOL_CALL_TYPE,
  PROVIDER_TOOL_IDS,
  PROVIDER_TOOL_CALL_RESULT_TYPE,
} from "./ProviderToolConstants.jsx";
import { resolveProviderTools } from "./OpenAIChatCompletionsAdapter.jsx";
import { ProviderCatalogApi as ProviderCatalogApiImport } from "../ProviderCatalog.jsx";
import { getCorsProxyPath } from "../state/RuntimeEnvironment.jsx";
var ChatUtilitiesApi = ChatUtilitiesApiImport;
var PublicNetworkAddressValidationApi = PublicNetworkAddressValidationApiImport;
import "./GeminiRequestAdapterParts/handleGroundingMetadataTextContent.jsx";
var UuidUtilitiesApi = UuidUtilitiesApiImport;
var AttachmentContentBuildersApi = AttachmentContentBuildersApiImport;
var AttachmentTextExtractionApi = AttachmentTextExtractionApiImport;
import { handleMessagesCacheController } from "./GeminiRequestAdapterParts/handleMessagesCacheController.jsx";
let parseResponsesApiOutput = (value) => {
  var reason;
  if (!Array.isArray(value?.output)) {
    console.warn("Invalid OpenAI response format:", value);
    return {
      content: [],
      tool_calls: [],
    };
  }
  let items2 = ((value3) => {
      if (!Array.isArray(value3)) return [];
      let value4 = -1;
      return (value3.forEach((item, index) => {
        item?.type === "message" && item?.role === "user" && (value4 = index);
      }),
      -1 === value4)
        ? value3
        : value3.slice(value4 + 1);
    })(value.output),
    value5 = items2.flatMap((item) => {
      if (item.type === "message")
        return (item.content || []).map((item2) => ({
          id: item.id,
          output_item_id: item.id,
          type: item2.type === "refusal" ? "refusal" : "text",
          text: item2.text || item2.refusal || "",
          ...(Array.isArray(item2.annotations) && item2.annotations.length
            ? {
                textAnnotations: item2.annotations.map((annotation) =>
                  annotation.type === "url_citation"
                    ? {
                        apiType: "openai",
                        startIndex: annotation.start_index,
                        endIndex: annotation.end_index,
                        sources: [
                          {
                            url: annotation.url,
                            title: annotation.title,
                          },
                        ],
                        type: "tm_web_search_source",
                        originalAnnotation: annotation,
                      }
                    : annotation.type === "container_file_citation"
                      ? {
                          apiType: "openai",
                          startIndex: annotation.start_index,
                          endIndex: annotation.end_index,
                          fileID: annotation.file_id,
                          fileName: annotation.filename,
                          type: "tm_file_attachment",
                          originalAnnotation: annotation,
                        }
                      : {
                          type: "tm_unsupported_annotation",
                          apiType: "openai",
                          originalAnnotation: annotation,
                        },
                ),
              }
            : {}),
        }));
      if (item.type === "code_interpreter_call") {
        if (!item || item.type !== "code_interpreter_call") return [];
        let items3 = [];
        items3.push({
          type: PROVIDER_TOOL_CALL_TYPE,
          id: item.id,
          name: PROVIDER_TOOL_IDS.OPENAI_CODE_EXECUTION,
          input: {
            code: item.code || "",
          },
          originalCall: item,
        });
        if (item.status && item.status !== "in_progress") {
          let matches = item.status === "completed";
          items3.push({
            type: PROVIDER_TOOL_CALL_RESULT_TYPE,
            callID: item.id,
            name: PROVIDER_TOOL_IDS.OPENAI_CODE_EXECUTION,
            output: {
              stdout: "",
              stderr: matches ? "" : "Code execution failed",
            },
            originalResult: item,
          });
        }
        return items3;
      }
      return [];
    }),
    filtered = items2.filter((item) => item.type === "reasoning"),
    joined = filtered
      .flatMap((item) => (item.summary || []).map((item2) => item2.text || ""))
      .join("\n\n"),
    mapped = items2
      .filter((item) => item.type === "function_call")
      .map((item) => ({
        id: item.call_id,
        output_item_id: item.id,
        call_id: item.call_id,
        type: "function",
        function: {
          name: item.name,
          arguments: item.arguments,
        },
      })),
    cached_tokens = value.usage?.input_tokens_details?.cached_tokens,
    amount = cached_tokens
      ? value.usage?.input_tokens - cached_tokens
      : value.usage?.input_tokens,
    options = {
      completion_tokens: value.usage?.output_tokens,
      prompt_tokens: amount,
      total_tokens: value.usage?.total_tokens,
      ...(cached_tokens
        ? {
            cache_read_input_tokens: cached_tokens,
          }
        : {}),
    },
    text2 =
      (reason = value.incomplete_details?.reason) === "max_output_tokens"
        ? "length"
        : reason,
    options3 = {
      content: value5,
      tool_calls: mapped,
      otherOutputs: items2.filter(
        (item) =>
          item.type !== "message" &&
          item.type !== "function_call" &&
          item.type !== "reasoning" &&
          item.type !== "code_interpreter_call",
      ),
      outputOrder: items2.map((item, index) =>
        Lodash.default.pickBy(
          {
            index: index,
            type: item?.type,
            id: item?.id,
            call_id: item?.call_id,
          },
          (value3) => value3 !== undefined,
        ),
      ),
      usage: options,
      finish: text2,
      reasoning_summary: filtered,
      reasoning_content: joined,
      _reasoning_start: value._reasoning_start,
      _reasoning_finish: value._reasoning_finish,
    },
    value6 = null;
  try {
    value6 = (({ processedResponse }) => {
      if (!processedResponse || typeof processedResponse != "object")
        return null;
      let mapped2 = (
        Array.isArray(processedResponse.otherOutputs)
          ? processedResponse.otherOutputs
          : []
      )
        .filter((item) => item?.type === "web_search_call")
        .map((item, index) => {
          let formatSearchLabelResult,
            id = typeof item?.id == "string" ? item.id : undefined,
            type = item?.action?.type,
            query = item?.action?.query,
            url = item?.action?.url,
            pattern = item?.action?.pattern;
          type === "search" && query
            ? (formatSearchLabelResult = formatSearchLabel(query))
            : type === "open_page" && url
              ? (formatSearchLabelResult = formatOpenLabel(url))
              : type === "find_in_page" &&
                pattern &&
                url &&
                (formatSearchLabelResult = formatFindInPageLabel({
                  pattern: pattern,
                  url: url,
                }));
          return {
            id: `ows_call_${md5Hash(id || `${index}:${query || url || ""}`)}`,
            provider: "openai",
            toolName: "web_search",
            ...(formatSearchLabelResult
              ? {
                  description: formatSearchLabelResult,
                }
              : {}),
          };
        });
      return mapped2.length > 0
        ? {
            version: 1,
            calls: mapped2,
          }
        : null;
    })({
      processedResponse: options3,
    });
  } catch (error) {
    console.error("Failed to build webSearch", error);
  }
  return {
    ...options3,
    ...(value6
      ? {
          webSearch: value6,
        }
      : {}),
  };
};
import { handleDataBuffer } from "./GeminiRequestAdapterParts/handleDataBuffer.jsx";
import { handleContentEndpoint } from "./GeminiRequestAdapterParts/handleContentEndpoint.jsx";
let geminiNetworkErrorMessage =
  "Something went wrong. This could be a temporary network connection issue. Please try again or contact support. Opening the console might help clarifying the issue.";
let value8 = /(?:^|\r?\n)data:\s*(.*)(?:\n\n|\r\r|\r\n\r\n)/;
let items4 = [
  {
    name: "temperature",
    keyName: "temperature",
    type: "number",
  },
  {
    name: "presencePenalty",
    keyName: "presence_penalty",
    type: "number",
  },
  {
    name: "frequencyPenalty",
    keyName: "frequency_penalty",
    type: "number",
  },
  {
    name: "topP",
    keyName: "top_p",
    type: "number",
  },
  {
    name: "maxTokens",
    keyName: "max_output_tokens",
    type: "number",
  },
  {
    name: "reasoningEffort",
    keyName: "reasoning.effort",
    type: "enum",
    options: ["low", "medium", "high"],
  },
];
async function requestOpenAIResponsesCompletion({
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
  onStreamTextChunk = (value) => {},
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
  runInBackground = false,
} = {}) {
  let value3,
    handleMessagesCacheControllerResult,
    items2 = [
      "text",
      "image_url",
      "input_audio",
      "refusal",
      "audio",
      "file",
      ...SYNCABLE_BLOCK_TYPES,
    ],
    items3 = ["system", "user", "assistant", "function", "tool"],
    { contextMessages, skipped } = truncateMessagesToContext({
      messages: messages
        .filter((message) => items3.includes(message.role))
        .map((item) => ({
          ...item,
          type: undefined,
        }))
        .map((item) =>
          item.tool_calls
            ? {
                ...item,
                tool_calls: item.tool_calls.map((tool_call) =>
                  Lodash.default.omit(tool_call, [
                    "index",
                    "pluginUUID",
                    "pluginFunctionID",
                    "thoughtSignature",
                  ]),
                ),
              }
            : item,
        )
        .map((item) => {
          if (Array.isArray(item.content)) {
            let filtered = item.content.filter((item2) =>
              items2.includes(item2.type),
            );
            filtered.length !== item.content.length &&
              console.warn(
                `Some content in the message is not supported: ${item.content
                  .filter((item2) => !items2.includes(item2.type))
                  .map((item2) => item2.type)
                  .join(", ")}`,
              );
            return {
              ...item,
              content: filtered,
            };
          }
          return item;
        })
        .map((item) =>
          item.role === "system" && modelInfo.systemMessageSupported === false
            ? {
                ...item,
                role: "user",
              }
            : item,
        ),
      contextLimit,
      allowedContextLength: reserveContextHeadroom(
        contextLengthOverride || modelInfo?.contextLength,
      ),
      dependencies: {
        getEstimatedTokens: estimateTokenCountMemoized,
        getUncachedEstimatedTokens: estimateTokenCount,
        getTextContent: getMessageText,
      },
    });
  onContextSkipped?.(skipped);
  let isMissing = stream && !runInBackground;
  if (modelInfo?.streamOutputSupported === false && isMissing)
    return {
      error: `The model you are using (${modelInfo.title}) doesn't support streaming output. Please disable output streaming and try again.`,
    };
  let tryParseJsonResult =
    (extraModelParamsEnabled && tryParseJson(extraModelParamsJSON)) || {};
  try {
    handleMessagesCacheControllerResult = await handleMessagesCacheController({
      messages: contextMessages,
      cacheController,
      blobStorageController,
      reasoningSupported:
        modelInfo?.reasoningSupported || modelInfo?.thinkingSupported,
      pdfSupported: modelInfo?.pdfSupported,
      pdfDetail: modelInfo?.providerID === "openai" ? "low" : undefined,
      externalImageURLSupported: modelInfo?.externalImageURLSupported,
    });
  } catch (error) {
    console.error(error);
    return {
      error: error.message,
    };
  }
  let value4 = runInBackground && ["o3", "o4-mini"].includes(model2),
    value5 =
      runInBackground || providerTools?.includes("PROVIDER_CODE_EXECUTION"),
    matches = model2 !== "gpt-5-chat-latest";
  try {
    let options = {
        "Content-Type": "application/json",
        ...headers,
      },
      value = {
        model: model2,
        ...(modelInfo?.reasoningSupported || modelInfo?.thinkingSupported
          ? {
              reasoning: {
                summary: thinkingOptions ? "auto" : undefined,
              },
              include: matches ? ["reasoning.encrypted_content"] : [],
            }
          : {}),
        stream: isMissing,
        input: handleMessagesCacheControllerResult,
        store: !!value5 || undefined,
        background: !!runInBackground || undefined,
        service_tier: value4 ? "flex" : undefined,
        ...(functions?.length || providerTools?.length
          ? {
              tools: [
                ...resolveProviderTools({
                  providerTools,
                  providerToolDefinitions,
                  apiType: "openai-response-api",
                }),
                ...(functions || []).map((item) => {
                  let type = item.type || "function";
                  return type !== "function"
                    ? {
                        ...item,
                        type: type,
                      }
                    : {
                        ...item,
                        type: type,
                        strict: item.strict ?? false,
                      };
                }),
              ],
              tool_choice: "auto",
            }
          : {}),
      };
    handleBodyModelParameters({
      body: value,
      modelParameters: {
        temperature,
        presencePenalty,
        frequencyPenalty,
        topP,
        maxTokens: parseInt(maxTokens),
        reasoningEffort,
      },
      parameterDefinitions: mergeByName(items4, parameterDefinitions),
    });
    value = {
      ...value,
      ...tryParseJsonResult,
      ...extras,
      reasoning:
        tryParseJsonResult.reasoning || extras.reasoning
          ? {
              ...value.reasoning,
              ...tryParseJsonResult.reasoning,
              ...extras.reasoning,
            }
          : value.reasoning,
    };
    promptCachingEnabled === false
      ? (value.prompt_cache_options = {
          mode: "explicit",
        })
      : promptCachingEnabled === "extended" &&
        (value.prompt_cache_options = {
          ...value.prompt_cache_options,
          ttl: "12h",
        });
    onRequestPrepared?.({
      endpoint,
      headers: options,
      body: value,
    });
    try {
      value3 = await fetchUrl(endpoint, {
        method: "POST",
        signal,
        headers: options,
        body: JSON.stringify(value),
      });
    } catch (error) {
      if (error instanceof TypeError)
        return {
          code: "client_fetch_error",
          error:
            "Could not connect to the API. Please check your network connection and try again (code: 2).",
        };
      throw error;
    }
  } catch (error) {
    if (error.name === "AbortError") return void onAborted();
    throw error;
  }
  if (value3.status === 500)
    return {
      status: value3.status,
      error:
        "Could not connect to OpenAI API. Please try again later. This could be because OpenAI's server is experiencing high demand and rejected your request. Go to https://status.openai.com/ to check their status.",
    };
  if (value3.status >= 400) {
    let value;
    try {
      value = await value3.clone().json();
    } catch (error) {
      console.error("Could not parse JSON response from OpenAI API", error);
      console.error("Original error message:", await value3.clone().text());
      return {
        status: value3.status,
        error:
          "Sorry, this model is currently experiencing a problem from the server side. Please try again later or select another model. Open the console log to see the original error message.",
      };
    }
    if (value.error === "access_denied")
      return {
        status: value3.status,
        error:
          "Access denied. Please try to reopen the app. If the issue persists, please contact support.",
      };
    if (value.error?.code === "setapp_refresh_token_failed") {
      window.webkit?.messageHandlers?.TypingMindMacApp?.postMessage(
        "SETAPP_REFRESH_TOKEN_FAILED",
      );
      return {
        status: value3.status,
        error:
          "Your login session has expired. Please close the app and reopen again.",
      };
    }
    if (value.error?.type === "insufficient_quota")
      return {
        status: value3.status,
        error:
          "Your OpenAI API key has run out of quota. Please go to your OpenAI Dashboard to fix this: https://platform.openai.com/account/billing/overview",
      };
    if (value3.status === 429) {
      if (value.userMessage)
        return {
          status: value3.status,
          error: value.userMessage,
        };
      let source = modelInfo?.source || model2;
      return {
        status: value3.status,
        error:
          `${source} has rejected your request with error code 429. Here are the possible reasons: 1. You are sending requests too quickly; 2. You have hit your maximum monthly spend (hard limit); 3. The model is currently overloaded. Here is the error message from ${source}: ` +
          (value.error?.message || ""),
      };
    }
    if (value.error && value.error.code === "invalid_api_key") {
      let Authorization = headers?.Authorization || headers?.authorization;
      return Authorization && Authorization.includes("encrypted-")
        ? {
            status: value3.status,
            error: "API Key is locked, please unlock it first.",
          }
        : {
            status: value3.status,
            error: "Invalid API key or the API key has been revoked.",
          };
    }
    if (value.error && value.error.code === "context_length_exceeded")
      return {
        status: value3.status,
        code: "context_length_exceeded",
        error: value.error?.message,
      };
    if (value.error?.code === "model_not_found" && modelInfo.availableSoon)
      return {
        status: value3.status,
        code: "model_available_soon",
        error: `${modelInfo?.source} has not released the ${modelInfo.modelID} model for API use yet. Please try again later or check the latest announcement from ${modelInfo?.source}.`,
      };
    if (value.error && value.error.message) {
      let message = value.error.message;
      message.match(/The model: `(.*)` does not exist/) &&
        (message += `. You are using ${model2} model. Please change the model in the setting and try again.`);
      onModelUnavailable();
      let source = modelInfo?.source || model2;
      return {
        status: value3.status,
        error:
          `Sorry, ${source} has rejected your request. Here is the error message from ${source}: ` +
          message,
      };
    }
    return value.userMessage
      ? {
          status: value3.status,
          error: value.userMessage,
        }
      : value.code === "tm_not_authorized"
        ? {
            status: value3.status,
            error:
              "Your session has expired. Please reload the app and try again.",
          }
        : {
            status: value3.status,
            error:
              geminiNetworkErrorMessage +
              " Technical details: " +
              JSON.stringify(value),
            serverError: value,
          };
  }
  if (!value3.ok)
    return {
      status: value3.status,
      error: geminiNetworkErrorMessage + " Technical details: Not OK.",
    };
  let value6 = value3.headers.get("x-remaining-free-messages");
  value6 && onFreeMessagesCountChanged(Number(value6));
  let value7 = null,
    value9 = null,
    flag = false;
  if (isMissing) {
    if ("u" < typeof TextDecoderStream)
      return {
        error:
          "Your browser doesn't support streaming response. Please upgrade your browser to the latest version or turn off streaming.",
      };
    let reader = value3.body
      .pipeThrough(
        new TextDecoderStream("utf8", {
          fatal: true,
        }),
      )
      .getReader();
    onStreamStarted();
    let value10 = {};
    try {
      let text2 = "";
      for (;;) {
        let { value, done } = await reader.read();
        if (done) break;
        let match = (text2 += value).match(value8);
        for (; match && match[1].trim() !== "[DONE]"; ) {
          let parsed = JSON.parse(match[1]);
          value10 = handleDataBuffer({
            data: parsed,
            buffer: value10,
          });
          let {
            content,
            tool_calls,
            reasoning_content,
            _reasoning_start,
            _reasoning_finish,
            webSearch,
          } = parseResponsesApiOutput(value10);
          (content.length ||
            tool_calls?.length ||
            webSearch?.calls?.length ||
            reasoning_content) &&
            onStreamTextChunk({
              content,
              tool_calls: tool_calls?.length ? tool_calls : undefined,
              reasoning_content,
              _reasoning_start,
              _reasoning_finish,
              ...(webSearch
                ? {
                    webSearch,
                  }
                : {}),
            });
          match = (text2 = text2.slice(match.index + match[0].length)).match(
            value8,
          );
        }
      }
    } catch (error) {
      console.error("Error while reading streaming response:", error);
      if (error.name === "AbortError") {
        reader.releaseLock();
        flag = true;
      } else onStreamError(error);
    }
    let responsesApiOutput = parseResponsesApiOutput(value10);
    value7 = {
      role: "assistant",
      ...responsesApiOutput,
      ...(flag
        ? {
            tmMetadata: {
              incomplete: true,
            },
          }
        : {}),
    };
    if (responsesApiOutput.usage) value9 = responsesApiOutput.usage;
    else {
      let estimateTokenCountMemoizedResult = estimateTokenCountMemoized(
          responsesApiOutput.content,
        ),
        estimateTokenCountMemoizedResult2 = estimateTokenCountMemoized(
          contextMessages
            .map((contextMessage) => getMessageText(contextMessage.content))
            .join("\n"),
        );
      value9 = {
        completion_tokens: estimateTokenCountMemoizedResult,
        prompt_tokens: estimateTokenCountMemoizedResult2,
        total_tokens:
          estimateTokenCountMemoizedResult + estimateTokenCountMemoizedResult2,
      };
    }
  } else {
    let data = await value3.json();
    if (runInBackground)
      return {
        backgroundRequestID: data.id,
      };
    let responsesApiOutput = parseResponsesApiOutput(data);
    value7 = {
      role: "assistant",
      ...responsesApiOutput,
    };
    value9 = responsesApiOutput.usage;
  }
  value7?.tool_calls &&
    value7.tool_calls.length === 0 &&
    value7.content &&
    delete value7.tool_calls;
  if (providerTools?.includes("PROVIDER_CODE_EXECUTION")) {
    let items5 = await handleContentEndpoint({
      content: value7.content,
      endpoint,
      headers,
    });
    items5?.length && (value7.content = [...value7.content, ...items5]);
  }
  return {
    response: {
      ...value7,
      usage: value9,
    },
  };
}
import { handleEndpointRequestID } from "./GeminiRequestAdapterParts/handleEndpointRequestID.jsx";
var ProviderCatalogApi = ProviderCatalogApiImport;
let corsProxyPath = getCorsProxyPath();
import { readOVERRIDEHOSTEDCOMPLETIONENDPOINT } from "./GeminiRequestAdapterParts/readOVERRIDEHOSTEDCOMPLETIONENDPOINT.jsx";
export { requestGeminiCompletion } from "./GeminiRequestAdapterParts/helpers/requestGeminiCompletion.jsx";
export { responsesItemAllowedFields } from "./GeminiRequestAdapterParts/data/responsesItemAllowedFields.jsx";
export { responsesMessageAllowedFields } from "./GeminiRequestAdapterParts/data/responsesMessageAllowedFields.jsx";
export {
  responsesContentTypesByRole,
  filterResponsesContentParts,
} from "./GeminiRequestAdapterParts/helpers/filterResponsesContentParts.jsx";
export { getResponsesOutputItemId } from "./GeminiRequestAdapterParts/helpers/getResponsesOutputItemId.jsx";
export { reasoningFieldNames } from "./GeminiRequestAdapterParts/data/reasoningFieldNames.jsx";
export { signatureFieldNames } from "./GeminiRequestAdapterParts/data/signatureFieldNames.jsx";
export { omitKeysDeep } from "./GeminiRequestAdapterParts/helpers/omitKeysDeep.jsx";
export { reasoningEffortParamPaths } from "./GeminiRequestAdapterParts/data/reasoningEffortParamPaths.jsx";
export { reasoningEffortLevels } from "./GeminiRequestAdapterParts/data/reasoningEffortLevels.jsx";
export { GeminiRequestAdapter } from "./GeminiRequestAdapterParts/views/GeminiRequestAdapter.jsx";
export {
  ChatUtilitiesApi,
  AttachmentTextExtractionApi,
  PublicNetworkAddressValidationApi,
  AttachmentContentBuildersApi,
  UuidUtilitiesApi,
  geminiNetworkErrorMessage,
  parseResponsesApiOutput,
  ProviderCatalogApi,
  requestOpenAIResponsesCompletion,
  corsProxyPath,
};
export { handleEndpointRequestID };
export { readOVERRIDEHOSTEDCOMPLETIONENDPOINT };
