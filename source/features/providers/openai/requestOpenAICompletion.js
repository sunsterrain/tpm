import { prepareChatHistory } from "./prepareChatHistory.js";
import { buildOpenAIRequestMessages } from "./buildOpenAIRequestMessages.js";
import { buildOpenAIRequestBody } from "./buildOpenAIRequestBody.js";
import { readOpenAIErrorResponse } from "./readOpenAIErrorResponse.js";
import { readChatCompletionStream } from "./readChatCompletionStream.js";
import {
  addExecutedToolCitations,
  normalizeAnswerFields,
  separateCachedTokens,
  normalizeCitations,
  moveLongReasoningDetailsToBlob,
} from "./finishOpenAIMessage.js";
import { mergeImagesIntoContent } from "./OpenAIChatCompletionsAdapter.js";
import {
  truncateMessagesToContext,
  reserveContextHeadroom,
} from "../../chat/generation/ContextWindowTruncation.js";
import { fetchUrl } from "../../../shared/utils/PublicNetworkAddressValidation.js";
import { getMessageText } from "../../chat/conversation/messageText.js";
import { tryParseJson } from "../../../shared/utils/data.js";
import {
  estimateTokenCountMemoized,
  estimateTokenCount,
} from "../../attachments/TextRangeExtractor.js";
export async function requestOpenAICompletion({
  endpoint,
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
} = {}) {
  const { contextMessages, skipped } = truncateMessagesToContext({
    messages: prepareChatHistory(messages, modelInfo),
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
  if (modelInfo?.streamOutputSupported === false && stream)
    return {
      error: `The model you are using (${modelInfo.title}) doesn't support streaming output. Please disable output streaming and try again.`,
    };
  const parsedJson =
    (extraModelParamsEnabled && tryParseJson(extraModelParamsJSON)) || {};
  let requestMessages;
  try {
    requestMessages = await buildOpenAIRequestMessages({
      endpoint,
      contextMessages,
      modelInfo,
      cacheController,
      blobStorageController,
    });
  } catch (error) {
    console.error(error);
    return {
      error: error.message,
    };
  }
  let response;
  try {
    const requestHeaders = {
      "Content-Type": "application/json",
      ...headers,
    };
    const body = buildOpenAIRequestBody({
      endpoint,
      model,
      modelInfo,
      stream,
      requestMessages,
      functions,
      providerTools,
      providerToolDefinitions,
      modelParameters: {
        temperature,
        presencePenalty,
        frequencyPenalty,
        topP,
        maxTokens: parseInt(maxTokens),
        reasoningEffort,
      },
      parameterDefinitions,
      extraParameters: parsedJson,
      extras,
    });
    if (onRequestPrepared) {
      onRequestPrepared({
        endpoint,
        headers: requestHeaders,
        body,
      });
    }
    try {
      response = await fetchUrl(endpoint, {
        method: "POST",
        signal,
        headers: requestHeaders,
        body: JSON.stringify(body),
      });
    } catch (error) {
      if (error instanceof TypeError)
        return {
          code: "client_fetch_error",
          error:
            "Could not connect to the API. Please check your network connection and try again (code: 1).",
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
  const failure = await readOpenAIErrorResponse({
    response,
    headers,
    model,
    modelInfo,
    onModelUnavailable,
  });
  if (failure) return failure;
  const xRemainingFreeMessages = response.headers.get(
    "x-remaining-free-messages",
  );
  if (xRemainingFreeMessages) {
    onFreeMessagesCountChanged(Number(xRemainingFreeMessages));
  }
  let message;
  let usage;
  let finishReason;
  let citations;
  if (stream) {
    if (typeof TextDecoderStream === "undefined")
      return {
        error:
          "Your browser doesn't support streaming response. Please upgrade your browser to the latest version or turn off streaming.",
      };
    ({ message, usage, finishReason, citations } =
      await readChatCompletionStream({
        response,
        contextMessages,
        onStreamStarted,
        onStreamTextChunk,
        onStreamError,
      }));
  } else {
    const completion = await response.json();
    message = mergeImagesIntoContent(completion.choices?.[0]?.message);
    usage = completion.usage;
    finishReason = completion.choices?.[0]?.finish_reason;
    citations = completion.citations || message?.annotations;
  }
  normalizeAnswerFields(message);
  separateCachedTokens(usage);
  ({ message, citations } = addExecutedToolCitations({
    message,
    citations,
  }));
  citations = normalizeCitations(citations);
  const metaBlobs = moveLongReasoningDetailsToBlob(message);
  return {
    response: {
      ...message,
      usage,
      finish: finishReason || "stop",
      citations,
      metaBlobs,
    },
  };
}
