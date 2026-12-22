import {
  md5Hash,
  getMessageText,
  tryParseJson,
} from "../../../ChatUtilities.jsx";
import { formatSearchLabel } from "../../../chat/WebSearchActionLabels.jsx";
import { captureException } from "@sentry/browser";
import {
  truncateMessagesToContext,
  reserveContextHeadroom,
  mergeAdjacentTextParts,
} from "../../../chat/ContextWindowTruncation.jsx";
import {
  estimateTokenCountMemoized,
  estimateTokenCount,
} from "../../../attachments/TextRangeExtractor.jsx";
import {
  handleMessagesFunctions,
  parseGeminiCandidates,
} from "../../ClaudeRequestAdapter.jsx";
import { isGemini3OrNewer } from "../../ModelImageMimeSupport.jsx";
import {
  handleBodyModelParameters,
  mergeByName,
} from "../../OpenAIChatCompletionsAdapter.jsx";
import {
  REASONING_EFFORT_RATIOS,
  GEMINI_MAX_THINKING_BUDGET,
  GEMINI_MIN_THINKING_BUDGET,
} from "../../../state/ApplicationConstants.jsx";
import { fetchUrl } from "../../../state/PublicNetworkAddressValidation.jsx";
import { handleGroundingMetadataTextContent } from "../handleGroundingMetadataTextContent.jsx";
let text =
  "Something went wrong. This could be a temporary network connection issue. Please try again or contact support. Opening the console might help clarifying the issue.";
let value2 = /^data\: (.*)(?:\n\n|\r\r|\r\n\r\n)/;
let callback = (object) => {
  try {
    if (!object || typeof object != "object") return null;
    let mapped = (
      Array.isArray(object.webSearchQueries) ? object.webSearchQueries : []
    ).map((item, index) => {
      let text2 = `gws_call_${md5Hash(`gemini:${index}:${item}`)}`,
        formatSearchLabelResult = item ? formatSearchLabel(item) : undefined;
      return {
        id: text2,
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
let items = [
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
  model: model2,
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
  onStreamTextChunk = (value) => {},
  onContextSkipped = () => {},
  onAborted = () => {},
  onStreamError = () => {},
  promptCachingEnabled,
  onRequestPrepared,
  cacheController,
  blobStorageController,
  thinkingOptions,
} = {}) {
  let value3,
    contents,
    tools,
    systemInstruction,
    items2 = ["system", "user", "assistant", "function", "tool"],
    { contextMessages, skipped } = truncateMessagesToContext({
      model: model2,
      messages: messages.filter((message) => items2.includes(message.role)),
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
    ({ contents, tools, systemInstruction } = await handleMessagesFunctions({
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
  let el = modelInfo.modelID !== "gemini-pro";
  !el &&
    systemInstruction &&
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
  let value4 = el ? systemInstruction : undefined,
    tryParseJsonResult =
      (extraModelParamsEnabled && tryParseJson(extraModelParamsJSON)) || {},
    value5 = {
      system_instruction:
        modelInfo.systemMessageSupported !== false ? value4 : undefined,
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
        ? Object.entries(safetySettings).map(([value, value6]) => ({
            category: value,
            threshold: value6,
          }))
        : undefined,
      ...tryParseJsonResult,
      ...extras,
    };
  handleBodyModelParameters({
    body: value5,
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
        let number = (() => {
          let REASONING_EFFORT_RATIOSEntry = reasoningEffort
            ? REASONING_EFFORT_RATIOS[reasoningEffort]
            : 0;
          if (REASONING_EFFORT_RATIOSEntry === 0) return 0;
          let int = parseInt(maxTokens) || modelInfo.maxOutputTokens;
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
    let { apiKey, ...value } = headers,
      text2 = `${modelInfo.modelID}:${stream ? "streamGenerateContent?alt=sse" : "generateContent"}`,
      options = {
        "Content-Type": "application/json",
        ...value,
        ...(apiKey
          ? {
              "x-goog-api-key": apiKey,
            }
          : {}),
      },
      text3 = endpoint;
    proxyEnabled && options["x-target-endpoint"]
      ? (options["x-target-endpoint"] = options["x-target-endpoint"].endsWith(
          "/",
        )
          ? options["x-target-endpoint"] + text2
          : options["x-target-endpoint"] + "/" + text2)
      : (text3 = text3.endsWith("/") ? text3 + text2 : text3 + "/" + text2);
    onRequestPrepared &&
      onRequestPrepared({
        endpoint: text3,
        headers: options,
        body: value5,
      });
    performance.now();
    try {
      value3 = await fetchUrl(text3, {
        method: "POST",
        signal,
        body: JSON.stringify(value5),
        headers: options,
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
    if (error.name === "AbortError") return void onAborted();
    throw error;
  }
  if (value3.status === 500)
    return {
      status: value3.status,
      error:
        "Could not connect to API server. Usually this is a temporary problem. Please try again. If the problem persist, please contact support.",
    };
  if (value3.status >= 400) {
    let value;
    try {
      value = (await value3.clone().json()) || {};
    } catch {
      console.error(
        "Could not parse JSON response from Gemini API, status",
        value3.status,
      );
      return {
        status: value3.status,
        error:
          "Sorry, this model is currently experiencing a problem from the server side. Please try again later or select another model.",
      };
    }
    if (value.userMessage)
      return {
        status: value3.status,
        error: value.userMessage,
      };
    if (value.code === "tm_not_authorized")
      return {
        status: value3.status,
        error: "Your session has expired. Please reload the app and try again.",
      };
    let message = value.error?.message || value[0]?.error?.message;
    return typeof message == "string" &&
      message.includes("not supported for StreamGenerateContent")
      ? {
          status: value3.status,
          error: `Sorry, your API Key does not have access to the model ${modelInfo.title} (${modelInfo.id}). Please select another model.`,
        }
      : {
          status: value3.status,
          error: `Sorry, the provider of this model has rejected your request (Message: ${message || "(Unknown)"}). Please try again or contact support.`,
        };
  }
  if (!value3.ok)
    return {
      status: value3.status,
      error: text,
    };
  let value7 = null,
    flag = false;
  if (stream) {
    let reader = value3.body
      .pipeThrough(
        new TextDecoderStream("utf8", {
          fatal: true,
        }),
      )
      .getReader();
    onStreamStarted();
    try {
      let text2 = "";
      for (;;) {
        let { value, done } = await reader.read();
        if (done) break;
        let match = (text2 += value).match(value2);
        for (; match; ) {
          let value6;
          try {
            value6 = JSON.parse(match[1]);
          } catch (error) {
            console.log(error.message);
            throw error;
          }
          let {
              content,
              tool_calls,
              usage,
              reasoning_content,
              finish,
              metaBlobs,
              groundingMetadata,
              otherGeminiOutputs,
              geminiOutputOrder,
            } = parseGeminiCandidates(value6),
            object = groundingMetadata || value7?.groundingMetadata,
            list = handleGroundingMetadataTextContent({
              groundingMetadata,
              textContent: getMessageText(content),
            }),
            mapped = mergeAdjacentTextParts(
              (value7?.content || []).concat(content || []),
              "",
            ).map((item) =>
              item.type === "text" && list?.length
                ? {
                    ...item,
                    textAnnotations: list,
                  }
                : item,
            ),
            callbackResult = callback(object);
          value7 = {
            ...value7,
            finish,
            usage,
            role: "assistant",
            content: mapped,
            reasoning_content:
              (value7?.reasoning_content || "") + (reasoning_content || ""),
            ...(tool_calls
              ? {
                  tool_calls: (value7?.tool_calls || []).concat(tool_calls),
                }
              : {}),
            ...(otherGeminiOutputs?.length
              ? {
                  otherGeminiOutputs: (value7?.otherGeminiOutputs || []).concat(
                    otherGeminiOutputs,
                  ),
                }
              : {}),
            ...(geminiOutputOrder?.length
              ? {
                  geminiOutputOrder: (value7?.geminiOutputOrder || []).concat(
                    geminiOutputOrder.map((item) => ({
                      ...item,
                      index:
                        (value7?.geminiOutputOrder?.length || 0) + item.index,
                    })),
                  ),
                }
              : {}),
            ...(metaBlobs?.length
              ? {
                  metaBlobs: (value7?.metaBlobs || []).concat(metaBlobs),
                }
              : {}),
            ...(object
              ? {
                  groundingMetadata: object,
                }
              : {}),
            ...(callbackResult
              ? {
                  webSearch: callbackResult,
                }
              : {}),
          };
          reasoning_content &&
            !value7._reasoning_start &&
            (value7._reasoning_start = Date.now());
          !value7._reasoning_start ||
            reasoning_content ||
            value7._reasoning_finish ||
            (value7._reasoning_finish = Date.now());
          onStreamTextChunk(value7);
          match = (text2 = text2.substring(match[0].length)).match(value2);
        }
      }
    } catch (error) {
      if (error.name === "AbortError") {
        reader.releaseLock();
        flag = true;
      } else {
        console.error("Stream processing error", error);
        onStreamError(error);
      }
    } finally {
      if (value7?.geminiOutputOrder?.length) {
        let set = new Set(
            []
              .concat(
                value7.content || [],
                value7.tool_calls || [],
                value7.otherGeminiOutputs || [],
              )
              .map((item) => item?.id)
              .filter(Boolean),
          ),
          filtered = value7.geminiOutputOrder.filter(
            (item) => item?.id && set.has(item.id),
          );
        filtered.length
          ? (value7.geminiOutputOrder = filtered)
          : delete value7.geminiOutputOrder;
      }
    }
  } else {
    let data = await value3.json();
    value7 = {
      role: "assistant",
      ...parseGeminiCandidates(data),
    };
  }
  let list2 = handleGroundingMetadataTextContent({
    groundingMetadata: value7.groundingMetadata,
    textContent: getMessageText(value7.content),
  });
  Array.isArray(value7?.content) &&
    (value7.content = value7.content.map((item) =>
      item.type === "text" && list2?.length
        ? {
            ...item,
            textAnnotations: list2,
          }
        : item,
    ));
  let callbackResult2 = callback(value7?.groundingMetadata);
  callbackResult2 && (value7.webSearch = callbackResult2);
  let usage2 = value7?.usage;
  if (!usage2) {
    let estimateTokenCountMemoizedResult = estimateTokenCountMemoized(
        value7?.content,
      ),
      estimateTokenCountMemoizedResult2 = estimateTokenCountMemoized(
        messages.map((message) => message.content).join("\n"),
      );
    usage2 = {
      completion_tokens: estimateTokenCountMemoizedResult,
      prompt_tokens: estimateTokenCountMemoizedResult2,
      total_tokens:
        estimateTokenCountMemoizedResult + estimateTokenCountMemoizedResult2,
    };
  }
  return {
    response: {
      ...value7,
      ...(flag
        ? {
            tmMetadata: {
              incomplete: true,
            },
          }
        : {}),
      model: model2,
      usage: usage2,
      finish: value7?.finish,
      ...(value7?.reasoning_content
        ? {
            _reasoning_finish: value7._reasoning_finish || Date.now(),
          }
        : {}),
    },
  };
}
