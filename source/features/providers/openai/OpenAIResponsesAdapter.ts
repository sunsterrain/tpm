import type { CacheController } from "../../chat/generation/generatorTypes.ts";
import type { BlobStorageController } from "../../chat/generation/generatorTypes.ts";
import type { ProviderTool } from "../../../shared/types";
import type { Message, Model } from "../../../shared/types";
import { getMessageText } from "../../chat/conversation/messageText.ts";
import { tryParseJson } from "../../../shared/utils/data.ts";
import {
  estimateTokenCountMemoized,
  estimateTokenCount,
} from "../../attachments/TextRangeExtractor.ts";
import {
  truncateMessagesToContext,
  reserveContextHeadroom,
} from "../../chat/generation/ContextWindowTruncation.ts";
import { fetchUrl } from "../../../shared/utils/PublicNetworkAddressValidation.ts";
import { getCorsProxyPath } from "../../../services/browser/RuntimeEnvironment.ts";
import { buildResponsesInput } from "./buildResponsesInput.ts";
import { downloadResponsesOutputFiles } from "./downloadResponsesOutputFiles.ts";

import { prepareResponsesHistory } from "./prepareResponsesHistory.ts";
import { readResponsesStream } from "./readResponsesStream.ts";
import { parseResponsesApiOutput } from "./parseResponsesApiOutput.ts";
import { readResponsesErrorResponse } from "./readResponsesErrorResponse.ts";
import { buildResponsesRequestBody } from "./buildResponsesRequestBody.ts";

export async function requestOpenAIResponsesCompletion({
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
  onStreamTextChunk = (chunk: Record<string, any>) => {},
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
}: {
  endpoint?: string;
  model?: string;
  modelInfo?: Model;
  temperature?: number | null | undefined;
  reasoningEffort?: string;
  presencePenalty?: any;
  frequencyPenalty?: any;
  extraModelParamsEnabled?: boolean;
  extraModelParamsJSON?: string;
  topP?: number | null | undefined;
  maxTokens?: number;
  parameterDefinitions?: any[];
  contextLimit?: number;
  contextLengthOverride?: boolean;
  signal?: AbortSignal;
  stream?: boolean;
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
  promptCachingEnabled?: boolean | null | undefined;
  thinkingOptions?: Record<string, any>;
  runInBackground?: boolean;
} = {}) {
  let response;
  let requestInput: any;
  const { contextMessages, skipped } = truncateMessagesToContext({
    messages: prepareResponsesHistory(messages!, modelInfo!),
    contextLimit,
    allowedContextLength: reserveContextHeadroom(contextLengthOverride || modelInfo?.contextLength),
    dependencies: {
      getEstimatedTokens: estimateTokenCountMemoized,
      getUncachedEstimatedTokens: estimateTokenCount,
      getTextContent: getMessageText,
    },
  });
  onContextSkipped?.(skipped);
  const shouldStream = stream && !runInBackground;
  if (modelInfo?.streamOutputSupported === false && shouldStream)
    return {
      error: `The model you are using (${modelInfo.title}) doesn't support streaming output. Please disable output streaming and try again.`,
    };
  const parsedJson = (extraModelParamsEnabled && tryParseJson(extraModelParamsJSON)) || {};
  try {
    requestInput = await buildResponsesInput({
      messages: contextMessages,
      cacheController,
      blobStorageController,
      reasoningSupported: modelInfo?.reasoningSupported || modelInfo?.thinkingSupported,
      pdfSupported: modelInfo?.pdfSupported,
      pdfDetail: modelInfo?.providerID === "openai" ? "low" : undefined,
      externalImageURLSupported: modelInfo?.externalImageURLSupported,
    });
  } catch (error: any) {
    console.error(error);
    return {
      error: error.message,
    };
  }
  const usesFlexTier = runInBackground && ["o3", "o4-mini"].includes(model!);
  const shouldRunInBackground =
    runInBackground || providerTools?.includes("PROVIDER_CODE_EXECUTION");
  const supportsEncryptedReasoning = model !== "gpt-5-chat-latest";
  try {
    const requestHeaders = {
      "Content-Type": "application/json",
      ...headers,
    };
    const body = buildResponsesRequestBody({
      model,
      modelInfo,
      thinkingOptions,
      supportsEncryptedReasoning,
      shouldStream,
      requestInput,
      shouldRunInBackground,
      runInBackground,
      usesFlexTier,
      functions,
      providerTools,
      providerToolDefinitions,
      temperature,
      presencePenalty,
      frequencyPenalty,
      topP,
      maxTokens,
      reasoningEffort,
      parameterDefinitions,
      parsedJson,
      extras,
      promptCachingEnabled,
    });
    onRequestPrepared?.({
      endpoint,
      headers: requestHeaders,
      body,
    });
    try {
      response = await fetchUrl(endpoint, {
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
            "Could not connect to the API. Please check your network connection and try again (code: 2).",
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
  const failure = await readResponsesErrorResponse({
    response,
    modelInfo,
    model,
    headers,
    onModelUnavailable,
  });
  if (failure) return failure;
  const xRemainingFreeMessages = response.headers.get("x-remaining-free-messages");
  if (xRemainingFreeMessages) {
    onFreeMessagesCountChanged(Number(xRemainingFreeMessages));
  }
  let message = null;
  let usage = null;
  if (shouldStream) {
    if (typeof TextDecoderStream === "undefined")
      return {
        error:
          "Your browser doesn't support streaming response. Please upgrade your browser to the latest version or turn off streaming.",
      };
    ({ message, usage } = await readResponsesStream({
      response,
      contextMessages,
      onStreamStarted,
      onStreamTextChunk,
      onStreamError,
    }));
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
  if (message?.tool_calls && message.tool_calls.length === 0 && message.content) {
    delete message.tool_calls;
  }
  if (providerTools?.includes("PROVIDER_CODE_EXECUTION")) {
    const endpointContent = await downloadResponsesOutputFiles({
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

export const corsProxyPath = getCorsProxyPath();
