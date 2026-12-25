import { getMessageText } from "../../chat/conversation/messageText.js";
import { tryParseJson } from "../../../shared/utils/data.js";
import {
  estimateTokenCountMemoized,
  estimateTokenCount,
} from "../../attachments/TextRangeExtractor.js";
import {
  truncateMessagesToContext,
  reserveContextHeadroom,
} from "../../chat/generation/ContextWindowTruncation.js";
import { fetchUrl } from "../../../shared/utils/PublicNetworkAddressValidation.js";
import { getCorsProxyPath } from "../../../services/browser/RuntimeEnvironment.js";
import { buildResponsesInput } from "./buildResponsesInput.js";
import { downloadResponsesOutputFiles } from "./downloadResponsesOutputFiles.js";

import { prepareResponsesHistory } from "./prepareResponsesHistory.js";
import { readResponsesStream } from "./readResponsesStream.js";
import { parseResponsesApiOutput } from "./parseResponsesApiOutput.js";
import { readResponsesErrorResponse } from "./readResponsesErrorResponse.js";
import { buildResponsesRequestBody } from "./buildResponsesRequestBody.js";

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
  let requestInput;
  const { contextMessages, skipped } = truncateMessagesToContext({
    messages: prepareResponsesHistory(messages, modelInfo),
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
  const shouldStream = stream && !runInBackground;
  if (modelInfo?.streamOutputSupported === false && shouldStream)
    return {
      error: `The model you are using (${modelInfo.title}) doesn't support streaming output. Please disable output streaming and try again.`,
    };
  const parsedJson =
    (extraModelParamsEnabled && tryParseJson(extraModelParamsJSON)) || {};
  try {
    requestInput = await buildResponsesInput({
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
  const failure = await readResponsesErrorResponse({
    response,
    modelInfo,
    model,
    headers,
    onModelUnavailable,
  });
  if (failure) return failure;
  const xRemainingFreeMessages = response.headers.get(
    "x-remaining-free-messages",
  );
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
  if (
    message?.tool_calls &&
    message.tool_calls.length === 0 &&
    message.content
  ) {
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
