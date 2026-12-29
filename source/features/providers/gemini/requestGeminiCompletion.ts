import type { CacheController } from "../../chat/generation/generatorTypes.ts";
import type { BlobStorageController } from "../../chat/generation/generatorTypes.ts";
import type { ProviderTool } from "../../../shared/types";
import type { Message, Model } from "../../../shared/types";
import { getMessageText } from "../../chat/conversation/messageText.ts";
import { tryParseJson } from "../../../shared/utils/data.ts";
import {
  truncateMessagesToContext,
  reserveContextHeadroom,
} from "../../chat/generation/ContextWindowTruncation.ts";
import {
  estimateTokenCountMemoized,
  estimateTokenCount,
} from "../../attachments/TextRangeExtractor.ts";
import { buildGeminiRequestBody } from "./buildGeminiRequestBody.ts";
import { parseGeminiCandidates } from "./parseGeminiCandidates.ts";
import { isGemini3OrNewer } from "../../models/ModelImageMimeSupport.ts";
import { fetchUrl } from "../../../shared/utils/PublicNetworkAddressValidation.ts";
import { geminiFallbackErrorMessage } from "./geminiFallbackErrorMessage.ts";
import { buildGroundingToolCalls } from "./buildGroundingToolCalls.ts";
import { readGeminiStream } from "./readGeminiStream.ts";
import { addGroundingCitations } from "./addGroundingCitations.ts";
import { readGeminiErrorResponse } from "./readGeminiErrorResponse.ts";
import { buildGeminiBody } from "./buildGeminiBody.ts";

export async function requestGeminiCompletion({
  endpoint = "https://generativelanguage.googleapis.com/v1beta/models",
  model,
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
  onStreamTextChunk = (chunk: Record<string, any>) => {},
  onContextSkipped = () => {},
  onAborted = () => {},
  onStreamError = () => {},
  promptCachingEnabled,
  onRequestPrepared,
  cacheController,
  blobStorageController,
  thinkingOptions,
}: {
  endpoint?: string;
  model?: string | null | undefined;
  modelInfo?: Model;
  temperature?: number | null | undefined;
  reasoningEffort?: string;
  topP?: number | null | undefined;
  topK?: number;
  maxTokens?: number;
  imageSize?: any;
  parameterDefinitions?: any[];
  extraModelParamsEnabled?: boolean;
  extraModelParamsJSON?: string;
  safetySettings?: ArrayLike<unknown> | Record<string, unknown>;
  contextLimit?: number;
  contextLengthOverride?: boolean;
  signal?: AbortSignal;
  stream?: boolean;
  messages?: Message[];
  functions?: boolean;
  providerTools?: any[];
  providerToolDefinitions?: ProviderTool[];
  extras?: Record<string, any>;
  headers?: Record<string, any>;
  proxyEnabled?: boolean;
  onStreamStarted?: (payload: Record<string, any>) => void;
  onStreamTextChunk?: (payload: Record<string, any>) => void;
  onContextSkipped?: (...args: any[]) => any;
  onAborted?: () => void;
  onStreamError?: (payload: Record<string, any>) => void;
  promptCachingEnabled?: boolean;
  onRequestPrepared?: (...args: any[]) => any;
  cacheController?: CacheController;
  blobStorageController?: BlobStorageController;
  thinkingOptions?: Record<string, any>;
} = {}) {
  let response;
  let contents;
  let tools;
  let systemInstruction;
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
  try {
    ({ contents, tools, systemInstruction } = await buildGeminiRequestBody({
      messages: contextMessages,
      functions,
      providerTools,
      providerToolDefinitions,
      cacheController,
      blobStorageController,
      pdfSupported: modelInfo?.pdfSupported,
      multimodalFunctionResponseSupported: isGemini3OrNewer(modelInfo!),
      mixedToolsSupported: modelInfo?.mixedToolsSupported,
    }));
  } catch (error: any) {
    console.error("failed to process request data", error);
    return {
      error: error.message || geminiFallbackErrorMessage,
    };
  }
  const supportsSystemInstruction = modelInfo!.modelID !== "gemini-pro";
  if (!supportsSystemInstruction && systemInstruction) {
    contents.unshift(
      {
        role: "user",
        parts: systemInstruction.parts,
      },
      {
        role: "model",
        parts: [
          {
            text: "Understood",
          },
        ],
      },
    );
  }
  const systemInstructionOrNone = supportsSystemInstruction ? systemInstruction : undefined;
  const parsedJson = (extraModelParamsEnabled && tryParseJson(extraModelParamsJSON)) || {};
  const body = buildGeminiBody({
    modelInfo,
    systemInstructionOrNone,
    contents,
    tools,
    thinkingOptions,
    safetySettings,
    parsedJson,
    extras,
    temperature,
    topP,
    topK,
    maxTokens,
    reasoningEffort,
    imageSize,
    parameterDefinitions,
  });
  try {
    const { apiKey, ...rest } = headers;
    const endpointPath = `${modelInfo!.modelID}:${stream ? "streamGenerateContent?alt=sse" : "generateContent"}`;
    const requestHeaders: Record<string, any> = {
      "Content-Type": "application/json",
      ...rest,
      ...(apiKey
        ? {
            "x-goog-api-key": apiKey,
          }
        : {}),
    };
    let requestURL = endpoint;
    if (proxyEnabled && requestHeaders["x-target-endpoint"]) {
      requestHeaders["x-target-endpoint"] = requestHeaders["x-target-endpoint"].endsWith("/")
        ? requestHeaders["x-target-endpoint"] + endpointPath
        : requestHeaders["x-target-endpoint"] + "/" + endpointPath;
    } else {
      requestURL = requestURL.endsWith("/")
        ? requestURL + endpointPath
        : requestURL + "/" + endpointPath;
    }
    if (onRequestPrepared) {
      onRequestPrepared({
        endpoint: requestURL,
        headers: requestHeaders,
        body,
      });
    }
    performance.now();
    try {
      response = await fetchUrl(requestURL, {
        method: "POST",
        signal,
        body: JSON.stringify(body),
        headers: requestHeaders,
      });
    } catch (error: any) {
      if (error instanceof TypeError)
        return {
          code: "client_fetch_error",
          error:
            "Could not connect to the API. Please check your network connection and try again (code: 4).",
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
  const failure = await readGeminiErrorResponse({ response, modelInfo });
  if (failure) return failure;
  let message: any;
  let isAborted = false;
  if (stream) {
    ({ message, isAborted } = await readGeminiStream({
      response,
      onStreamStarted,
      onStreamTextChunk,
      onStreamError,
    }));
  } else {
    const json = await response.json();
    message = {
      role: "assistant",
      ...parseGeminiCandidates(json),
    };
  }
  const textAnnotations = addGroundingCitations({
    groundingMetadata: message.groundingMetadata,
    textContent: getMessageText(message.content),
  });
  if (Array.isArray(message?.content)) {
    message.content = message.content.map((item: any) =>
      item.type === "text" && textAnnotations?.length
        ? {
            ...item,
            textAnnotations,
          }
        : item,
    );
  }
  const groundingToolCalls = buildGroundingToolCalls(message?.groundingMetadata);
  if (groundingToolCalls) {
    message.webSearch = groundingToolCalls;
  }
  let usage = message?.usage;
  if (!usage) {
    const estimatedTokenCount = estimateTokenCountMemoized(message?.content);
    const promptTokens = estimateTokenCountMemoized(
      messages!.map((message: Message) => message.content).join("\n"),
    );
    usage = {
      completion_tokens: estimatedTokenCount,
      prompt_tokens: promptTokens,
      total_tokens: estimatedTokenCount + promptTokens,
    };
  }
  return {
    response: {
      ...message,
      ...(isAborted
        ? {
            tmMetadata: {
              incomplete: true,
            },
          }
        : {}),
      model,
      usage,
      finish: message?.finish,
      ...(message?.reasoning_content
        ? {
            _reasoning_finish: message._reasoning_finish || Date.now(),
          }
        : {}),
    },
  };
}
