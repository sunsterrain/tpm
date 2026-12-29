import type { CacheController } from "../../chat/generation/generatorTypes.ts";
import type { BlobStorageController } from "../../chat/generation/generatorTypes.ts";
import type { ProviderTool } from "../../../shared/types";
import type { Message, Model } from "../../../shared/types";
import { buildClaudeMessages } from "./buildClaudeMessages.ts";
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
import * as Lodash from "lodash";
import {
  getContainer,
  ensureFirstMessageIsFromUser,
  convertToolsAndThinking,
  removeToolBlocks,
} from "./claudeHistory.ts";
import { buildClaudeRequest } from "./buildClaudeRequest.ts";
import { readClaudeAnswer } from "./readClaudeAnswer.ts";
import { sendClaudeRequest } from "./sendClaudeRequest.ts";
import { readClaudeErrorResponse } from "./readClaudeErrorResponse.ts";
import {
  removeOpenRouterTools,
  getRefusalMessage,
  finishClaudeMessage,
} from "./finishClaudeMessage.ts";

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
  onStreamTextChunk = (chunk: Record<string, any>) => {},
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
}: {
  endpoint?: string | URL;
  model?: string;
  modelInfo?: Model;
  temperature?: number | null | undefined;
  reasoningEffort?: string;
  extraModelParamsEnabled?: boolean;
  extraModelParamsJSON?: string;
  topP?: number | null | undefined;
  topK?: string;
  maxTokens?: number;
  parameterDefinitions?: any[];
  contextLimit?: number;
  contextLengthOverride?: boolean;
  stop?: any;
  signal?: AbortSignal;
  stream?: boolean;
  messages?: Message[];
  functions?: any;
  providerTools?: any[];
  providerToolDefinitions?: ProviderTool[];
  extras?: Record<string, any>;
  headers?: Record<string, any>;
  onStreamStarted?: (payload: Record<string, any>) => void;
  onStreamTextChunk?: (payload: Record<string, any>) => void;
  onStreamFinished?: () => void;
  onAPIStatusChanged?: () => void;
  onModelUnavailable?: () => void;
  onContextSkipped?: (...args: any[]) => any;
  onFreeMessagesCountChanged?: (...args: any[]) => any;
  onAborted?: () => void;
  onStreamError?: (payload: Record<string, any>) => void;
  promptCachingEnabled?: boolean | null | undefined;
  thinkingOptions?: Record<string, any>;
  onRequestPrepared?: (...args: any[]) => any;
  cacheController?: CacheController;
  blobStorageController?: BlobStorageController;
  customLLMDependencies?: Record<string, any>;
} = {}) {
  let response;
  let claudeMessages;
  let shouldStream;
  const allowedRoles = ["system", "user", "assistant", "function", "tool"];
  const { contextMessages, skipped } = truncateMessagesToContext({
    messages: messages!.filter((message: Message) => allowedRoles.includes(message.role)),
    contextLimit,
    allowedContextLength: reserveContextHeadroom(contextLengthOverride || modelInfo?.contextLength),
    dependencies: {
      getEstimatedTokens: estimateTokenCountMemoized,
      getUncachedEstimatedTokens: estimateTokenCount,
      getTextContent: getMessageText,
    },
  });
  onContextSkipped?.(skipped);
  const thinkingSupported =
    modelInfo!.thinkingSupported && reasoningEffort && reasoningEffort !== "none";
  const conversation = convertToolsAndThinking(contextMessages, thinkingSupported);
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
        modelInfo?.apiType !== "bedrock-claude" && modelInfo?.externalImageURLSupported,
    });
  } catch (error: any) {
    console.error("Error processing message content for Claude", error);
    return {
      error: error.message,
    };
  }
  const hasTools = Boolean(functions?.length || providerTools?.length);
  const container = getContainer({
    messages,
    providerTools,
  });
  if (!hasTools) claudeMessages = removeToolBlocks(claudeMessages);
  try {
    const request = buildClaudeRequest({
      endpoint,
      model,
      modelInfo,
      temperature,
      reasoningEffort,
      topP,
      topK,
      maxTokens,
      stream,
      functions,
      providerTools,
      headers,
      promptCachingEnabled,
      thinkingOptions,
      parameterDefinitions,
      providerToolDefinitions,
      extras,
      extraBodyFields: (extraModelParamsEnabled && tryParseJson(extraModelParamsJSON)) || {},
      thinkingSupported,
      systemMessage,
      claudeMessages,
      container,
      hasTools,
    });
    if (request.error !== undefined) return { error: request.error };
    const { body, requestHeaders } = request;
    shouldStream = request.shouldStream;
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
  } catch (error: any) {
    if (error.name === "AbortError") {
      onAborted();
      return;
    }
    throw error;
  }
  const failure = await readClaudeErrorResponse(response, headers);
  if (failure) return failure;
  const xRemainingFreeMessages = response.headers.get("x-remaining-free-messages");
  if (xRemainingFreeMessages) {
    onFreeMessagesCountChanged(Number(xRemainingFreeMessages));
  }
  const { message, usage, error, isAborted } = await readClaudeAnswer({
    response,
    shouldStream,
    stream,
    conversation,
    onStreamStarted,
    onStreamTextChunk,
    onStreamError,
  });
  if (isAborted) {
    onAborted();
    return;
  }
  if (error !== undefined) return { error };
  removeOpenRouterTools(message);
  if (message?.stop_reason === "refusal") return { error: getRefusalMessage(message) };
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
