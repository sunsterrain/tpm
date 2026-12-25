import { claudeParameterDefinitions } from "./ClaudeRequestAdapter.js";
import { buildClaudeMessages } from "./buildClaudeMessages.js";
import { applyModelParameters } from "../applyModelParameters.js";
import {
  mergeByName,
  resolveProviderTools,
} from "../openai/OpenAIChatCompletionsAdapter.js";
import {
  CLAUDE_STREAMING_REQUIRED_MAX_TOKENS,
  DEFAULT_CLAUDE_MAX_TOKENS,
} from "../../../shared/constants/ApplicationConstants.js";
import { findProviderInfo } from "../ProviderCatalog.js";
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
import * as Lodash from "lodash";
import {
  getContainer,
  ensureFirstMessageIsFromUser,
  convertToolsAndThinking,
  removeToolBlocks,
} from "./claudeHistory.js";
import { createClaudeThinkingTransformers } from "./claudeThinkingTransformers.js";
import { addClaudePromptCaching } from "./addClaudePromptCaching.js";
import { sendClaudeRequest } from "./sendClaudeRequest.js";
import { readClaudeErrorResponse } from "./readClaudeErrorResponse.js";
import { readClaudeStream } from "./readClaudeStream.js";
import { getStreamedUsage, getUsage } from "./claudeUsage.js";
import {
  removeOpenRouterTools,
  getRefusalMessage,
  finishClaudeMessage,
} from "./finishClaudeMessage.js";

export async function requestClaudeCompletion({
  endpoint,
  model,
  modelInfo,
  temperature,
  reasoningEffort,
  extraModelParamsEnabled,
  extraModelParamsJSON,
  topP,
  topK,
  maxTokens,
  parameterDefinitions = [],
  contextLimit = 0,
  contextLengthOverride,
  stop,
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
  onStreamFinished = () => {},
  onAPIStatusChanged = () => {},
  onModelUnavailable = () => {},
  onContextSkipped = () => {},
  onFreeMessagesCountChanged = () => {},
  onAborted = () => {},
  onStreamError = () => {},
  promptCachingEnabled,
  thinkingOptions,
  onRequestPrepared = () => {},
  cacheController,
  blobStorageController,
  customLLMDependencies = {},
} = {}) {
  let response;
  let claudeMessages;
  let shouldStream;
  const allowedRoles = ["system", "user", "assistant", "function", "tool"];
  const { contextMessages, skipped } = truncateMessagesToContext({
    messages: messages.filter((message) => allowedRoles.includes(message.role)),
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
  const thinkingSupported =
    modelInfo.thinkingSupported &&
    reasoningEffort &&
    reasoningEffort !== "none";
  const conversation = convertToolsAndThinking(
    contextMessages,
    thinkingSupported,
  );
  const systemMessage = conversation.find((item) => item.role === "system") || {
    role: "system",
    content: "",
  };
  try {
    claudeMessages = await buildClaudeMessages({
      messages: ensureFirstMessageIsFromUser(
        conversation.filter((item) => item.role !== "system"),
      ).map((item) =>
        Lodash.default.pick(item, [
          "role",
          "content",
          "function_call",
          "tool_calls",
          "tool_call_id",
          "name",
        ]),
      ),
      cacheController,
      blobStorageController,
      pdfSupported: modelInfo?.pdfSupported,
      externalImageURLSupported:
        modelInfo?.apiType !== "bedrock-claude" &&
        modelInfo?.externalImageURLSupported,
    });
  } catch (error) {
    console.error("Error processing message content for Claude", error);
    return {
      error: error.message,
    };
  }
  const length = functions?.length || providerTools?.length;
  const container = getContainer({
    messages,
    providerTools,
  });
  if (!length) claudeMessages = removeToolBlocks(claudeMessages);
  const parsedJson =
    (extraModelParamsEnabled && tryParseJson(extraModelParamsJSON)) || {};
  try {
    const anthropicBetaHeaderText = (modelInfo.anthropicBetaHeaders || [])
      .concat(
        modelInfo.thinkingBindingControls
          ? ["thinking-binding-controls-2026-08-01"]
          : [],
      )
      .filter(Boolean)
      .join(",");
    const maxOutputTokens =
      parseInt(maxTokens) ||
      modelInfo?.maxOutputTokens ||
      findProviderInfo(model) ||
      DEFAULT_CLAUDE_MAX_TOKENS;
    const canStreamOutput =
      modelInfo?.streamOutputSupported !== false &&
      typeof TextDecoderStream !== "undefined";
    const streamsOnlyForLength =
      !stream &&
      canStreamOutput &&
      maxOutputTokens > CLAUDE_STREAMING_REQUIRED_MAX_TOKENS;
    shouldStream = stream || streamsOnlyForLength;
    const requestHeaders = {
      "Content-Type": "application/json",
      ...(anthropicBetaHeaderText
        ? {
            "anthropic-beta": anthropicBetaHeaderText,
          }
        : {}),
      ...headers,
    };
    let body = {
      model,
      ...(container
        ? {
            container,
          }
        : {}),
      ...(systemMessage?.content
        ? {
            system: systemMessage.content,
          }
        : {}),
      stream: shouldStream,
      messages: claudeMessages,
      ...(length
        ? {
            tools: [
              ...resolveProviderTools({
                providerTools,
                providerToolDefinitions,
                apiType: "claude",
              }),
              ...(functions || []).map((item) => ({
                name: item.name,
                description: item.description,
                input_schema: item.parameters,
              })),
            ],
          }
        : {}),
    };
    try {
      applyModelParameters({
        body,
        modelParameters: {
          temperature,
          topP,
          topK: parseInt(topK),
          maxTokens: maxOutputTokens,
          reasoningEffort,
        },
        parameterDefinitions: mergeByName(
          claudeParameterDefinitions,
          parameterDefinitions,
        ),
        parameterTransformers: createClaudeThinkingTransformers({
          thinkingSupported,
          reasoningEffort,
          maxOutputTokens,
          thinkingOptions,
        }),
      });
    } catch (error) {
      if (error.code === "invalid_parameter")
        return {
          error: error.message,
        };
      throw error;
    }
    body = {
      ...body,
      ...parsedJson,
      ...extras,
    };
    if (promptCachingEnabled && modelInfo.promptCachingSupported) {
      body = addClaudePromptCaching({
        body,
        systemMessage,
        claudeMessages,
        promptCachingEnabled,
        endpoint,
        requestHeaders,
      });
    }
    if (
      modelInfo.thinkingBindingControls &&
      (body.thinking?.type === "enabled" || body.thinking?.type === "adaptive")
    ) {
      body.thinking.block_binding = {
        prefix_mismatch_behavior: "drop_block",
      };
    }
    if (onRequestPrepared) {
      onRequestPrepared({
        endpoint,
        headers: requestHeaders,
        body,
      });
    }
    response = await sendClaudeRequest({
      endpoint,
      headers,
      requestHeaders,
      body,
      signal,
      customLLMDependencies,
    });
    if (response?.code === "client_fetch_error") return response;
  } catch (error) {
    if (error.name === "AbortError") {
      onAborted();
      return;
    }
    throw error;
  }
  const failure = await readClaudeErrorResponse(response, headers);
  if (failure) return failure;
  const xRemainingFreeMessages = response.headers.get(
    "x-remaining-free-messages",
  );
  if (xRemainingFreeMessages) {
    onFreeMessagesCountChanged(Number(xRemainingFreeMessages));
  }
  let message = null;
  let usage = null;
  // Long answers are streamed even when the caller did not ask for it.
  const streamsOnlyForLength = shouldStream && !stream;
  const isJSONResponse = (response.headers.get("content-type") || "").includes(
    "application/json",
  );
  if (shouldStream && !(streamsOnlyForLength && isJSONResponse)) {
    if (typeof TextDecoderStream === "undefined")
      return {
        error:
          "Your browser doesn't support streaming response. Please upgrade your browser to the latest version or turn off streaming.",
      };
    const { streamedMessage, isAborted, error } = await readClaudeStream({
      response,
      quiet: streamsOnlyForLength,
      onStreamStarted,
      onStreamTextChunk,
      onStreamError,
    });
    if (streamsOnlyForLength && isAborted) {
      onAborted();
      return;
    }
    if (error)
      return {
        error: error.message,
      };
    if (streamsOnlyForLength && !streamedMessage.stop_reason)
      return {
        error:
          "The response from Claude ended before it was complete. Please try again.",
      };
    message = {
      ...streamedMessage,
      ...(isAborted
        ? {
            tmMetadata: {
              incomplete: true,
            },
          }
        : {}),
    };
    usage = getStreamedUsage(streamedMessage, conversation);
  } else {
    message = await response.json();
    usage = getUsage(message);
  }
  removeOpenRouterTools(message);
  if (message?.stop_reason === "refusal")
    return { error: getRefusalMessage(message) };
  await finishClaudeMessage({ message, providerTools, endpoint, headers });
  const stop_reason = message?.stop_reason;
  return {
    response: {
      ...message,
      usage,
      finish: stop_reason === "max_tokens" ? "length" : stop_reason,
    },
  };
}
