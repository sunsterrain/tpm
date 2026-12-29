import type { CacheController } from "../../chat/generation/generatorTypes.ts";
import type { BlobStorageController } from "../../chat/generation/generatorTypes.ts";
import type { ProviderTool } from "../../../shared/types";
import type { Message, Model } from "../../../shared/types";
import { prepareChatHistory } from "./prepareChatHistory.ts";
import { buildOpenAIRequestMessages } from "./buildOpenAIRequestMessages.ts";
import { buildOpenAIRequestBody } from "./buildOpenAIRequestBody.ts";
import { readOpenAIErrorResponse } from "./readOpenAIErrorResponse.ts";
import { readChatCompletionStream } from "./readChatCompletionStream.ts";
import {
  addExecutedToolCitations,
  normalizeAnswerFields,
  separateCachedTokens,
  normalizeCitations,
  moveLongReasoningDetailsToBlob,
} from "./finishOpenAIMessage.ts";
import { mergeImagesIntoContent } from "./OpenAIChatCompletionsAdapter.ts";
import {
  truncateMessagesToContext,
  reserveContextHeadroom,
} from "../../chat/generation/ContextWindowTruncation.ts";
import { fetchUrl } from "../../../shared/utils/PublicNetworkAddressValidation.ts";
import { getMessageText } from "../../chat/conversation/messageText.ts";
import { tryParseJson } from "../../../shared/utils/data.ts";
import {
  estimateTokenCountMemoized,
  estimateTokenCount,
} from "../../attachments/TextRangeExtractor.ts";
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
  onStreamTextChunk = (chunk: Record<string, any>) => {},
  onModelUnavailable = () => {},
  onContextSkipped = () => {},
  onFreeMessagesCountChanged = () => {},
  onAborted = () => {},
  onStreamError = () => {},
  onRequestPrepared = () => {},
  cacheController,
  blobStorageController,
}: {
  endpoint?: string | URL;
  model?: string;
  modelInfo?: Model;
  temperature?: number;
  reasoningEffort?: string;
  presencePenalty?: any;
  frequencyPenalty?: any;
  extraModelParamsEnabled?: boolean;
  extraModelParamsJSON?: string;
  topP?: number | null | undefined;
  maxTokens?: string;
  parameterDefinitions?: any[];
  contextLimit?: number;
  contextLengthOverride?: boolean;
  signal?: AbortSignal;
  stream?: any;
  messages?: Message[];
  functions?: any[];
  providerTools?: any[];
  providerToolDefinitions?: ProviderTool[];
  extras?: Record<string, any>;
  headers?: Record<string, any>;
  onStreamStarted?: (payload: Record<string, any>) => void;
  onStreamTextChunk?: (payload: Record<string, any>) => void;
  onModelUnavailable?: () => void;
  onContextSkipped?: (...args: any[]) => any;
  onFreeMessagesCountChanged?: (...args: any[]) => any;
  onAborted?: () => void;
  onStreamError?: (payload: Record<string, any>) => void;
  onRequestPrepared?: (...args: any[]) => any;
  cacheController?: CacheController;
  blobStorageController?: BlobStorageController;
} = {}) {
  const { contextMessages, skipped } = truncateMessagesToContext({
    messages: prepareChatHistory(messages!, modelInfo!) as Message[],
    contextLimit,
    allowedContextLength: reserveContextHeadroom(contextLengthOverride || modelInfo?.contextLength),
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
  const parsedJson = (extraModelParamsEnabled && tryParseJson(extraModelParamsJSON)) || {};
  let requestMessages: any;
  try {
    requestMessages = await buildOpenAIRequestMessages({
      endpoint,
      contextMessages,
      modelInfo,
      cacheController,
      blobStorageController,
    });
  } catch (error: any) {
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
        maxTokens: parseInt(maxTokens!),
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
      response = await fetchUrl(endpoint!, {
        method: "POST",
        signal,
        headers: requestHeaders,
        body: JSON.stringify(body),
      });
    } catch (error: any) {
      if (error instanceof TypeError)
        return {
          code: "client_fetch_error",
          error:
            "Could not connect to the API. Please check your network connection and try again (code: 1).",
        };
      throw error;
    }
  } catch (error: any) {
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
  const xRemainingFreeMessages = response.headers.get("x-remaining-free-messages");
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
    ({ message, usage, finishReason, citations } = await readChatCompletionStream({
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
