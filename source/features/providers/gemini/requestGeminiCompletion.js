import { md5Hash } from "../../../shared/utils/encryption.js";
import { getMessageText } from "../../chat/conversation/messageText.js";
import { tryParseJson } from "../../../shared/utils/data.js";
import { formatSearchLabel } from "../../chat/conversation/WebSearchActionLabels.js";
import { captureException } from "@sentry/browser";
import {
  truncateMessagesToContext,
  reserveContextHeadroom,
  mergeAdjacentTextParts,
} from "../../chat/generation/ContextWindowTruncation.js";
import {
  estimateTokenCountMemoized,
  estimateTokenCount,
} from "../../attachments/TextRangeExtractor.js";
import { buildGeminiRequestBody } from "./buildGeminiRequestBody.js";
import { parseGeminiCandidates } from "./parseGeminiCandidates.js";
import { isGemini3OrNewer } from "../../models/ModelImageMimeSupport.js";
import { applyModelParameters } from "../applyModelParameters.js";
import { mergeByName } from "../openai/OpenAIChatCompletionsAdapter.js";
import {
  REASONING_EFFORT_RATIOS,
  GEMINI_MAX_THINKING_BUDGET,
  GEMINI_MIN_THINKING_BUDGET,
} from "../../../shared/constants/ApplicationConstants.js";
import { fetchUrl } from "../../../shared/utils/PublicNetworkAddressValidation.js";
import { addGroundingCitations } from "./addGroundingCitations.js";

const text =
  "Something went wrong. This could be a temporary network connection issue. Please try again or contact support. Opening the console might help clarifying the issue.";

const SSE_DATA_REGEX = /^data\: (.*)(?:\n\n|\r\r|\r\n\r\n)/;
const buildGroundingToolCalls = (groundingMetadata) => {
  try {
    if (!groundingMetadata || typeof groundingMetadata != "object") return null;
    const mapped = (
      Array.isArray(groundingMetadata.webSearchQueries)
        ? groundingMetadata.webSearchQueries
        : []
    ).map((webSearchQuery, index) => {
      const id = `gws_call_${md5Hash(`gemini:${index}:${webSearchQuery}`)}`;
      const formatSearchLabelResult = webSearchQuery
        ? formatSearchLabel(webSearchQuery)
        : undefined;
      return {
        id,
        provider: "gemini",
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
  } catch (error) {
    console.error("Failed to build webSearch (gemini)", error);
    captureException(error);
    return null;
  }
};

const items = [
  {
    name: "temperature",
    keyName: "generationConfig.temperature",
    type: "number",
  },
  {
    name: "topP",
    keyName: "generationConfig.topP",
    type: "number",
  },
  {
    name: "topK",
    keyName: "generationConfig.topK",
    type: "number",
  },
  {
    name: "maxTokens",
    keyName: "generationConfig.maxOutputTokens",
    type: "number",
  },
  {
    name: "reasoningEffort",
    keyName: "generationConfig.thinkingConfig.thinkingLevel",
    type: "enum",
    options: ["low", "high"],
  },
  {
    name: "imageSize",
    keyName: "generationConfig.imageConfig.imageSize",
    type: "enum",
    options: ["1K", "2K", "4K"],
  },
];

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
  onStreamTextChunk = (chunk) => {},
  onContextSkipped = () => {},
  onAborted = () => {},
  onStreamError = () => {},
  promptCachingEnabled,
  onRequestPrepared,
  cacheController,
  blobStorageController,
  thinkingOptions,
} = {}) {
  let response;
  let contents;
  let tools;
  let systemInstruction;
  const allowedRoles = ["system", "user", "assistant", "function", "tool"];
  const { contextMessages, skipped } = truncateMessagesToContext({
    model,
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
  try {
    ({ contents, tools, systemInstruction } = await buildGeminiRequestBody({
      messages: contextMessages,
      functions,
      providerTools,
      providerToolDefinitions,
      cacheController,
      blobStorageController,
      pdfSupported: modelInfo?.pdfSupported,
      multimodalFunctionResponseSupported: isGemini3OrNewer(modelInfo),
      mixedToolsSupported: modelInfo?.mixedToolsSupported,
    }));
  } catch (error) {
    console.error("failed to process request data", error);
    return {
      error: error.message || text,
    };
  }
  const el = modelInfo.modelID !== "gemini-pro";
  if (!el && systemInstruction) {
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
  const systemInstruction2 = el ? systemInstruction : undefined;
  const tryParseJsonResult =
    (extraModelParamsEnabled && tryParseJson(extraModelParamsJSON)) || {};
  const body = {
    system_instruction:
      modelInfo.systemMessageSupported !== false
        ? systemInstruction2
        : undefined,
    contents,
    tools,
    toolConfig:
      tools?.length && modelInfo?.mixedToolsSupported
        ? {
            includeServerSideToolInvocations: true,
          }
        : undefined,
    generationConfig: {
      ...(modelInfo.responseModalitiesSupported
        ? {
            responseModalities: ["Text", "Image"],
          }
        : {}),
      ...(modelInfo.thinkingSupported
        ? {
            thinkingConfig: {
              includeThoughts: !!thinkingOptions?.enabled,
            },
          }
        : {}),
    },
    safetySettings: safetySettings
      ? Object.entries(safetySettings).map(([category, safetySetting]) => ({
          category,
          threshold: safetySetting,
        }))
      : undefined,
    ...tryParseJsonResult,
    ...extras,
  };
  applyModelParameters({
    body,
    modelParameters: {
      temperature,
      topP,
      topK,
      maxTokens,
      reasoningEffort,
      imageSize,
    },
    parameterDefinitions: mergeByName(items, parameterDefinitions),
    parameterTransformers: {
      geminiThinkingBugdet: ({ parameterDefinition }) => {
        const number = (() => {
          const REASONING_EFFORT_RATIOSEntry = reasoningEffort
            ? REASONING_EFFORT_RATIOS[reasoningEffort]
            : 0;
          if (REASONING_EFFORT_RATIOSEntry === 0) return 0;
          const int = parseInt(maxTokens) || modelInfo.maxOutputTokens;
          return int && REASONING_EFFORT_RATIOSEntry
            ? Math.max(
                Math.min(
                  parseInt(REASONING_EFFORT_RATIOSEntry * int),
                  GEMINI_MAX_THINKING_BUDGET,
                ),
                GEMINI_MIN_THINKING_BUDGET,
              )
            : null;
        })();
        return typeof number == "number"
          ? {
              keyName:
                parameterDefinition.keyName ||
                "generationConfig.thinkingConfig.thinkingBudgetTokens",
              value: number,
            }
          : null;
      },
    },
  });
  try {
    const { apiKey, ...rest } = headers;
    const endpointPath = `${modelInfo.modelID}:${stream ? "streamGenerateContent?alt=sse" : "generateContent"}`;
    const headers2 = {
      "Content-Type": "application/json",
      ...rest,
      ...(apiKey
        ? {
            "x-goog-api-key": apiKey,
          }
        : {}),
    };
    let endpoint2 = endpoint;
    if (proxyEnabled && headers2["x-target-endpoint"]) {
      headers2["x-target-endpoint"] = headers2["x-target-endpoint"].endsWith(
        "/",
      )
        ? headers2["x-target-endpoint"] + endpointPath
        : headers2["x-target-endpoint"] + "/" + endpointPath;
    } else {
      endpoint2 = endpoint2.endsWith("/")
        ? endpoint2 + endpointPath
        : endpoint2 + "/" + endpointPath;
    }
    if (onRequestPrepared) {
      onRequestPrepared({
        endpoint: endpoint2,
        headers: headers2,
        body,
      });
    }
    performance.now();
    try {
      response = await fetchUrl(endpoint2, {
        method: "POST",
        signal,
        body: JSON.stringify(body),
        headers: headers2,
      });
    } catch (error) {
      if (error instanceof TypeError)
        return {
          code: "client_fetch_error",
          error:
            "Could not connect to the API. Please check your network connection and try again (code: 4).",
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
        "Could not connect to API server. Usually this is a temporary problem. Please try again. If the problem persist, please contact support.",
    };
  if (response.status >= 400) {
    let responseData;
    try {
      responseData = (await response.clone().json()) || {};
    } catch {
      console.error(
        "Could not parse JSON response from Gemini API, status",
        response.status,
      );
      return {
        status: response.status,
        error:
          "Sorry, this model is currently experiencing a problem from the server side. Please try again later or select another model.",
      };
    }
    if (responseData.userMessage)
      return {
        status: response.status,
        error: responseData.userMessage,
      };
    if (responseData.code === "tm_not_authorized")
      return {
        status: response.status,
        error: "Your session has expired. Please reload the app and try again.",
      };
    const message =
      responseData.error?.message || responseData[0]?.error?.message;
    return typeof message == "string" &&
      message.includes("not supported for StreamGenerateContent")
      ? {
          status: response.status,
          error: `Sorry, your API Key does not have access to the model ${modelInfo.title} (${modelInfo.id}). Please select another model.`,
        }
      : {
          status: response.status,
          error: `Sorry, the provider of this model has rejected your request (Message: ${message || "(Unknown)"}). Please try again or contact support.`,
        };
  }
  if (!response.ok)
    return {
      status: response.status,
      error: text,
    };
  let message = null;
  let isAborted = false;
  if (stream) {
    const reader = response.body
      .pipeThrough(
        new TextDecoderStream("utf8", {
          fatal: true,
        }),
      )
      .getReader();
    onStreamStarted();
    try {
      let pendingText = "";
      for (;;) {
        const { value: chunk, done } = await reader.read();
        if (done) break;
        let match = (pendingText += chunk).match(SSE_DATA_REGEX);
        for (; match; ) {
          let parsed;
          try {
            parsed = JSON.parse(match[1]);
          } catch (error) {
            console.log(error.message);
            throw error;
          }
          const {
            content,
            tool_calls,
            usage,
            reasoning_content,
            finish,
            metaBlobs,
            groundingMetadata,
            otherGeminiOutputs,
            geminiOutputOrder,
          } = parseGeminiCandidates(parsed);
          const groundingMetadata2 =
            groundingMetadata || message?.groundingMetadata;
          const list = addGroundingCitations({
            groundingMetadata,
            textContent: getMessageText(content),
          });
          const mapped = mergeAdjacentTextParts(
            (message?.content || []).concat(content || []),
            "",
          ).map((adjacentTextPart) =>
            adjacentTextPart.type === "text" && list?.length
              ? {
                  ...adjacentTextPart,
                  textAnnotations: list,
                }
              : adjacentTextPart,
          );
          const groundingToolCalls =
            buildGroundingToolCalls(groundingMetadata2);
          message = {
            ...message,
            finish,
            usage,
            role: "assistant",
            content: mapped,
            reasoning_content:
              (message?.reasoning_content || "") + (reasoning_content || ""),
            ...(tool_calls
              ? {
                  tool_calls: (message?.tool_calls || []).concat(tool_calls),
                }
              : {}),
            ...(otherGeminiOutputs?.length
              ? {
                  otherGeminiOutputs: (
                    message?.otherGeminiOutputs || []
                  ).concat(otherGeminiOutputs),
                }
              : {}),
            ...(geminiOutputOrder?.length
              ? {
                  geminiOutputOrder: (message?.geminiOutputOrder || []).concat(
                    geminiOutputOrder.map((item) => ({
                      ...item,
                      index:
                        (message?.geminiOutputOrder?.length || 0) + item.index,
                    })),
                  ),
                }
              : {}),
            ...(metaBlobs?.length
              ? {
                  metaBlobs: (message?.metaBlobs || []).concat(metaBlobs),
                }
              : {}),
            ...(groundingMetadata2
              ? {
                  groundingMetadata: groundingMetadata2,
                }
              : {}),
            ...(groundingToolCalls
              ? {
                  webSearch: groundingToolCalls,
                }
              : {}),
          };
          if (reasoning_content && !message._reasoning_start) {
            message._reasoning_start = Date.now();
          }
          if (
            !(
              !message._reasoning_start ||
              reasoning_content ||
              message._reasoning_finish
            )
          ) {
            message._reasoning_finish = Date.now();
          }
          onStreamTextChunk(message);
          pendingText = pendingText.substring(match[0].length);
          match = pendingText.match(SSE_DATA_REGEX);
        }
      }
    } catch (error) {
      if (error.name === "AbortError") {
        reader.releaseLock();
        isAborted = true;
      } else {
        console.error("Stream processing error", error);
        onStreamError(error);
      }
    } finally {
      if (message?.geminiOutputOrder?.length) {
        const set = new Set(
          []
            .concat(
              message.content || [],
              message.tool_calls || [],
              message.otherGeminiOutputs || [],
            )
            .map((item) => item?.id)
            .filter(Boolean),
        );
        const filtered = message.geminiOutputOrder.filter(
          (item) => item?.id && set.has(item.id),
        );
        if (filtered.length) {
          message.geminiOutputOrder = filtered;
        } else {
          delete message.geminiOutputOrder;
        }
      }
    }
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
    message.content = message.content.map((item) =>
      item.type === "text" && textAnnotations?.length
        ? {
            ...item,
            textAnnotations,
          }
        : item,
    );
  }
  const callbackResult = buildGroundingToolCalls(message?.groundingMetadata);
  if (callbackResult) {
    message.webSearch = callbackResult;
  }
  let usage = message?.usage;
  if (!usage) {
    const estimateTokenCountMemoizedResult = estimateTokenCountMemoized(
      message?.content,
    );
    const promptTokens = estimateTokenCountMemoized(
      messages.map((message) => message.content).join("\n"),
    );
    usage = {
      completion_tokens: estimateTokenCountMemoizedResult,
      prompt_tokens: promptTokens,
      total_tokens: estimateTokenCountMemoizedResult + promptTokens,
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
