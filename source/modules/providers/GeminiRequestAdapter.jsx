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
import { fetchUrl } from "../state/PublicNetworkAddressValidation.jsx";
import "./ClaudeRequestAdapter.jsx";
import "./ModelImageMimeSupport.jsx";
import {
  formatSearchLabel,
  formatOpenLabel,
  formatFindInPageLabel,
} from "../chat/WebSearchActionLabels.jsx";
import { SYNCABLE_BLOCK_TYPES } from "../state/ApplicationConstants.jsx";
import {
  handleBodyModelParameters,
  mergeByName,
  resolveProviderTools,
} from "./OpenAIChatCompletionsAdapter.jsx";
import "../attachments/AttachmentContentBuilders.jsx";
import "../attachments/AttachmentPromptFormatter.jsx";
import "../attachments/AttachmentTextExtraction.jsx";
import {
  PROVIDER_TOOL_CALL_TYPE,
  PROVIDER_TOOL_IDS,
  PROVIDER_TOOL_CALL_RESULT_TYPE,
} from "./ProviderToolConstants.jsx";
import "../ProviderCatalog.jsx";
import { getCorsProxyPath } from "../state/RuntimeEnvironment.jsx";
import "./GeminiRequestAdapterParts/handleGroundingMetadataTextContent.jsx";
import { handleMessagesCacheController } from "./GeminiRequestAdapterParts/handleMessagesCacheController.jsx";
function getLatestOutputItems(outputItems) {
  if (!Array.isArray(outputItems)) return [];
  let lastUserMessageIndex = -1;
  outputItems.forEach((outputItem, index) => {
    if (outputItem?.type === "message" && outputItem?.role === "user") {
      lastUserMessageIndex = index;
    }
  });
  return lastUserMessageIndex === -1
    ? outputItems
    : outputItems.slice(lastUserMessageIndex + 1);
}

function extractGeminiProviderToolCalls({ processedResponse }) {
  if (!processedResponse || typeof processedResponse != "object") return null;
  const mapped = (
    Array.isArray(processedResponse.otherOutputs)
      ? processedResponse.otherOutputs
      : []
  )
    .filter((otherOutput) => otherOutput?.type === "web_search_call")
    .map((otherOutput, index) => {
      let formatSearchLabelResult;
      const id =
        typeof otherOutput?.id == "string" ? otherOutput.id : undefined;
      const type = otherOutput?.action?.type;
      const query = otherOutput?.action?.query;
      const url = otherOutput?.action?.url;
      const pattern = otherOutput?.action?.pattern;
      if (type === "search" && query) {
        formatSearchLabelResult = formatSearchLabel(query);
      } else if (type === "open_page" && url) {
        formatSearchLabelResult = formatOpenLabel(url);
      } else if (type === "find_in_page" && pattern && url) {
        formatSearchLabelResult = formatFindInPageLabel({
          pattern,
          url,
        });
      }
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
  return mapped.length > 0
    ? {
        version: 1,
        calls: mapped,
      }
    : null;
}

const parseResponsesApiOutput = (buffer) => {
  if (!Array.isArray(buffer?.output)) {
    console.warn("Invalid OpenAI response format:", buffer);
    return {
      content: [],
      tool_calls: [],
    };
  }
  const latestOutputItems = getLatestOutputItems(buffer.output);
  const content = latestOutputItems.flatMap((originalCall) => {
    if (originalCall.type === "message")
      return (originalCall.content || []).map((contentPart) => ({
        id: originalCall.id,
        output_item_id: originalCall.id,
        type: contentPart.type === "refusal" ? "refusal" : "text",
        text: contentPart.text || contentPart.refusal || "",
        ...(Array.isArray(contentPart.annotations) &&
        contentPart.annotations.length
          ? {
              textAnnotations: contentPart.annotations.map((annotation) =>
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
    if (originalCall.type === "code_interpreter_call") {
      if (!originalCall || originalCall.type !== "code_interpreter_call")
        return [];
      const toolCallBlocks = [];
      toolCallBlocks.push({
        type: PROVIDER_TOOL_CALL_TYPE,
        id: originalCall.id,
        name: PROVIDER_TOOL_IDS.OPENAI_CODE_EXECUTION,
        input: {
          code: originalCall.code || "",
        },
        originalCall,
      });
      if (originalCall.status && originalCall.status !== "in_progress") {
        const matches = originalCall.status === "completed";
        toolCallBlocks.push({
          type: PROVIDER_TOOL_CALL_RESULT_TYPE,
          callID: originalCall.id,
          name: PROVIDER_TOOL_IDS.OPENAI_CODE_EXECUTION,
          output: {
            stdout: "",
            stderr: matches ? "" : "Code execution failed",
          },
          originalResult: originalCall,
        });
      }
      return toolCallBlocks;
    }
    return [];
  });
  const filtered = latestOutputItems.filter(
    (latestOutputItem) => latestOutputItem.type === "reasoning",
  );
  const joined = filtered
    .flatMap((item) =>
      (item.summary || []).map((summaryPart) => summaryPart.text || ""),
    )
    .join("\n\n");
  const mapped = latestOutputItems
    .filter((latestOutputItem) => latestOutputItem.type === "function_call")
    .map((latestOutputItem) => ({
      id: latestOutputItem.call_id,
      output_item_id: latestOutputItem.id,
      call_id: latestOutputItem.call_id,
      type: "function",
      function: {
        name: latestOutputItem.name,
        arguments: latestOutputItem.arguments,
      },
    }));
  const cached_tokens = buffer.usage?.input_tokens_details?.cached_tokens;
  const promptTokens = cached_tokens
    ? buffer.usage?.input_tokens - cached_tokens
    : buffer.usage?.input_tokens;
  const usage = {
    completion_tokens: buffer.usage?.output_tokens,
    prompt_tokens: promptTokens,
    total_tokens: buffer.usage?.total_tokens,
    ...(cached_tokens
      ? {
          cache_read_input_tokens: cached_tokens,
        }
      : {}),
  };
  const reason = buffer.incomplete_details?.reason;
  const finish = reason === "max_output_tokens" ? "length" : reason;
  const processedResponse = {
    content,
    tool_calls: mapped,
    otherOutputs: latestOutputItems.filter(
      (latestOutputItem) =>
        latestOutputItem.type !== "message" &&
        latestOutputItem.type !== "function_call" &&
        latestOutputItem.type !== "reasoning" &&
        latestOutputItem.type !== "code_interpreter_call",
    ),
    outputOrder: latestOutputItems.map((latestOutputItem, index) =>
      Lodash.default.pickBy(
        {
          index,
          type: latestOutputItem?.type,
          id: latestOutputItem?.id,
          call_id: latestOutputItem?.call_id,
        },
        (fieldValue) => fieldValue !== undefined,
      ),
    ),
    usage,
    finish,
    reasoning_summary: filtered,
    reasoning_content: joined,
    _reasoning_start: buffer._reasoning_start,
    _reasoning_finish: buffer._reasoning_finish,
  };
  let webSearch = null;
  try {
    webSearch = extractGeminiProviderToolCalls({
      processedResponse,
    });
  } catch (error) {
    console.error("Failed to build webSearch", error);
  }
  return {
    ...processedResponse,
    ...(webSearch
      ? {
          webSearch,
        }
      : {}),
  };
};
import { handleDataBuffer } from "./GeminiRequestAdapterParts/handleDataBuffer.jsx";
import { handleContentEndpoint } from "./GeminiRequestAdapterParts/handleContentEndpoint.jsx";
const geminiNetworkErrorMessage =
  "Something went wrong. This could be a temporary network connection issue. Please try again or contact support. Opening the console might help clarifying the issue.";
const SSE_EVENT_REGEX = /(?:^|\r?\n)data:\s*(.*)(?:\n\n|\r\r|\r\n\r\n)/;
const GEMINI_PARAMETERS = [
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
  model,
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
  onStreamTextChunk = (chunk) => {},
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
  let response;
  let handleMessagesCacheControllerResult;
  const supportedContentTypes = [
    "text",
    "image_url",
    "input_audio",
    "refusal",
    "audio",
    "file",
    ...SYNCABLE_BLOCK_TYPES,
  ];
  const allowedRoles = ["system", "user", "assistant", "function", "tool"];
  const { contextMessages, skipped } = truncateMessagesToContext({
    messages: messages
      .filter((message) => allowedRoles.includes(message.role))
      .map((message) => ({
        ...message,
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
          const filtered = item.content.filter((part) =>
            supportedContentTypes.includes(part.type),
          );
          if (filtered.length !== item.content.length) {
            console.warn(
              `Some content in the message is not supported: ${item.content
                .filter((part) => !supportedContentTypes.includes(part.type))
                .map((part) => part.type)
                .join(", ")}`,
            );
          }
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
  const isMissing = stream && !runInBackground;
  if (modelInfo?.streamOutputSupported === false && isMissing)
    return {
      error: `The model you are using (${modelInfo.title}) doesn't support streaming output. Please disable output streaming and try again.`,
    };
  const tryParseJsonResult =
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
  const usesFlexTier = runInBackground && ["o3", "o4-mini"].includes(model);
  const runInBackground2 =
    runInBackground || providerTools?.includes("PROVIDER_CODE_EXECUTION");
  const matches = model !== "gpt-5-chat-latest";
  try {
    const headers2 = {
      "Content-Type": "application/json",
      ...headers,
    };
    let body = {
      model,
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
      store: !!runInBackground2 || undefined,
      background: !!runInBackground || undefined,
      service_tier: usesFlexTier ? "flex" : undefined,
      ...(functions?.length || providerTools?.length
        ? {
            tools: [
              ...resolveProviderTools({
                providerTools,
                providerToolDefinitions,
                apiType: "openai-response-api",
              }),
              ...(functions || []).map((item) => {
                const type = item.type || "function";
                return type !== "function"
                  ? {
                      ...item,
                      type,
                    }
                  : {
                      ...item,
                      type,
                      strict: item.strict ?? false,
                    };
              }),
            ],
            tool_choice: "auto",
          }
        : {}),
    };
    handleBodyModelParameters({
      body,
      modelParameters: {
        temperature,
        presencePenalty,
        frequencyPenalty,
        topP,
        maxTokens: parseInt(maxTokens),
        reasoningEffort,
      },
      parameterDefinitions: mergeByName(
        GEMINI_PARAMETERS,
        parameterDefinitions,
      ),
    });
    body = {
      ...body,
      ...tryParseJsonResult,
      ...extras,
      reasoning:
        tryParseJsonResult.reasoning || extras.reasoning
          ? {
              ...body.reasoning,
              ...tryParseJsonResult.reasoning,
              ...extras.reasoning,
            }
          : body.reasoning,
    };
    if (promptCachingEnabled === false) {
      body.prompt_cache_options = {
        mode: "explicit",
      };
    } else if (promptCachingEnabled === "extended") {
      body.prompt_cache_options = {
        ...body.prompt_cache_options,
        ttl: "12h",
      };
    }
    onRequestPrepared?.({
      endpoint,
      headers: headers2,
      body,
    });
    try {
      response = await fetchUrl(endpoint, {
        method: "POST",
        signal,
        headers: headers2,
        body: JSON.stringify(body),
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
    if (error.name === "AbortError") {
      onAborted();
      return;
    }
    throw error;
  }
  if (response.status === 500)
    return {
      status: response.status,
      error:
        "Could not connect to OpenAI API. Please try again later. This could be because OpenAI's server is experiencing high demand and rejected your request. Go to https://status.openai.com/ to check their status.",
    };
  if (response.status >= 400) {
    let responseData;
    try {
      responseData = await response.clone().json();
    } catch (error) {
      console.error("Could not parse JSON response from OpenAI API", error);
      console.error("Original error message:", await response.clone().text());
      return {
        status: response.status,
        error:
          "Sorry, this model is currently experiencing a problem from the server side. Please try again later or select another model. Open the console log to see the original error message.",
      };
    }
    if (responseData.error === "access_denied")
      return {
        status: response.status,
        error:
          "Access denied. Please try to reopen the app. If the issue persists, please contact support.",
      };
    if (responseData.error?.code === "setapp_refresh_token_failed") {
      window.webkit?.messageHandlers?.TypingMindMacApp?.postMessage(
        "SETAPP_REFRESH_TOKEN_FAILED",
      );
      return {
        status: response.status,
        error:
          "Your login session has expired. Please close the app and reopen again.",
      };
    }
    if (responseData.error?.type === "insufficient_quota")
      return {
        status: response.status,
        error:
          "Your OpenAI API key has run out of quota. Please go to your OpenAI Dashboard to fix this: https://platform.openai.com/account/billing/overview",
      };
    if (response.status === 429) {
      if (responseData.userMessage)
        return {
          status: response.status,
          error: responseData.userMessage,
        };
      const source = modelInfo?.source || model;
      return {
        status: response.status,
        error:
          `${source} has rejected your request with error code 429. Here are the possible reasons: 1. You are sending requests too quickly; 2. You have hit your maximum monthly spend (hard limit); 3. The model is currently overloaded. Here is the error message from ${source}: ` +
          (responseData.error?.message || ""),
      };
    }
    if (responseData.error && responseData.error.code === "invalid_api_key") {
      const Authorization = headers?.Authorization || headers?.authorization;
      return Authorization && Authorization.includes("encrypted-")
        ? {
            status: response.status,
            error: "API Key is locked, please unlock it first.",
          }
        : {
            status: response.status,
            error: "Invalid API key or the API key has been revoked.",
          };
    }
    if (
      responseData.error &&
      responseData.error.code === "context_length_exceeded"
    )
      return {
        status: response.status,
        code: "context_length_exceeded",
        error: responseData.error?.message,
      };
    if (
      responseData.error?.code === "model_not_found" &&
      modelInfo.availableSoon
    )
      return {
        status: response.status,
        code: "model_available_soon",
        error: `${modelInfo?.source} has not released the ${modelInfo.modelID} model for API use yet. Please try again later or check the latest announcement from ${modelInfo?.source}.`,
      };
    if (responseData.error && responseData.error.message) {
      let message = responseData.error.message;
      if (message.match(/The model: `(.*)` does not exist/)) {
        message += `. You are using ${model} model. Please change the model in the setting and try again.`;
      }
      onModelUnavailable();
      const source = modelInfo?.source || model;
      return {
        status: response.status,
        error:
          `Sorry, ${source} has rejected your request. Here is the error message from ${source}: ` +
          message,
      };
    }
    if (responseData.userMessage) {
      return {
        status: response.status,
        error: responseData.userMessage,
      };
    }
    if (responseData.code === "tm_not_authorized") {
      return {
        status: response.status,
        error: "Your session has expired. Please reload the app and try again.",
      };
    }
    return {
      status: response.status,
      error:
        geminiNetworkErrorMessage +
        " Technical details: " +
        JSON.stringify(responseData),
      serverError: responseData,
    };
  }
  if (!response.ok)
    return {
      status: response.status,
      error: geminiNetworkErrorMessage + " Technical details: Not OK.",
    };
  const xRemainingFreeMessages = response.headers.get(
    "x-remaining-free-messages",
  );
  if (xRemainingFreeMessages) {
    onFreeMessagesCountChanged(Number(xRemainingFreeMessages));
  }
  let message = null;
  let usage = null;
  let isAborted = false;
  if (isMissing) {
    if (typeof TextDecoderStream === "undefined")
      return {
        error:
          "Your browser doesn't support streaming response. Please upgrade your browser to the latest version or turn off streaming.",
      };
    const reader = response.body
      .pipeThrough(
        new TextDecoderStream("utf8", {
          fatal: true,
        }),
      )
      .getReader();
    onStreamStarted();
    let buffer = {};
    try {
      let pendingText = "";
      for (;;) {
        const { value: chunk, done } = await reader.read();
        if (done) break;
        let match = (pendingText += chunk).match(SSE_EVENT_REGEX);
        for (; match && match[1].trim() !== "[DONE]"; ) {
          const parsed = JSON.parse(match[1]);
          buffer = handleDataBuffer({
            data: parsed,
            buffer,
          });
          const {
            content,
            tool_calls,
            reasoning_content,
            _reasoning_start,
            _reasoning_finish,
            webSearch,
          } = parseResponsesApiOutput(buffer);
          if (
            content.length ||
            tool_calls?.length ||
            webSearch?.calls?.length ||
            reasoning_content
          ) {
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
          }
          pendingText = pendingText.slice(match.index + match[0].length);
          match = pendingText.match(SSE_EVENT_REGEX);
        }
      }
    } catch (error) {
      console.error("Error while reading streaming response:", error);
      if (error.name === "AbortError") {
        reader.releaseLock();
        isAborted = true;
      } else onStreamError(error);
    }
    const responsesApiOutput = parseResponsesApiOutput(buffer);
    message = {
      role: "assistant",
      ...responsesApiOutput,
      ...(isAborted
        ? {
            tmMetadata: {
              incomplete: true,
            },
          }
        : {}),
    };
    if (responsesApiOutput.usage) usage = responsesApiOutput.usage;
    else {
      const estimateTokenCountMemoizedResult = estimateTokenCountMemoized(
        responsesApiOutput.content,
      );
      const promptTokens = estimateTokenCountMemoized(
        contextMessages
          .map((contextMessage) => getMessageText(contextMessage.content))
          .join("\n"),
      );
      usage = {
        completion_tokens: estimateTokenCountMemoizedResult,
        prompt_tokens: promptTokens,
        total_tokens: estimateTokenCountMemoizedResult + promptTokens,
      };
    }
  } else {
    const json = await response.json();
    if (runInBackground)
      return {
        backgroundRequestID: json.id,
      };
    const responsesApiOutput = parseResponsesApiOutput(json);
    message = {
      role: "assistant",
      ...responsesApiOutput,
    };
    usage = responsesApiOutput.usage;
  }
  if (
    message?.tool_calls &&
    message.tool_calls.length === 0 &&
    message.content
  ) {
    delete message.tool_calls;
  }
  if (providerTools?.includes("PROVIDER_CODE_EXECUTION")) {
    const endpointContent = await handleContentEndpoint({
      content: message.content,
      endpoint,
      headers,
    });
    if (endpointContent?.length) {
      message.content = [...message.content, ...endpointContent];
    }
  }
  return {
    response: {
      ...message,
      usage,
    },
  };
}
import { handleEndpointRequestID } from "./GeminiRequestAdapterParts/handleEndpointRequestID.jsx";
const corsProxyPath = getCorsProxyPath();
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
  geminiNetworkErrorMessage,
  parseResponsesApiOutput,
  requestOpenAIResponsesCompletion,
  corsProxyPath,
};
export { handleEndpointRequestID };
export { readOVERRIDEHOSTEDCOMPLETIONENDPOINT };
