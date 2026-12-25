import {
  _,
  chatContentTypesByRole,
  chatContentPartFields,
  D,
  C,
  openAIChatParameterDefinitions,
  formatProviderError,
  openAIChatNetworkErrorMessage,
  mergeImagesIntoContent,
} from "../OpenAIChatCompletionsAdapter.jsx";
import { textToBase64 } from "../../attachments/AttachmentContentBuilders.jsx";
import { v4 as uuidv4 } from "uuid";
import { ContextWindowTruncation } from "../../chat/ContextWindowTruncation.jsx";
import { fetchUrl } from "../../state/PublicNetworkAddressValidation.jsx";
import { getMessageText, tryParseJson } from "../../ChatUtilities.jsx";
import {
  estimateTokenCountMemoized,
  estimateTokenCount,
} from "../../attachments/TextRangeExtractor.jsx";
import {
  truncateMessagesToContext,
  reserveContextHeadroom,
} from "../../chat/ContextWindowTruncation.jsx";
import {
  SYNCABLE_BLOCK_TYPES,
  ApplicationConstants,
} from "../../state/ApplicationConstants.jsx";
import * as Lodash from "lodash";
import { handleMessagesCacheController } from "./handleMessagesCacheController.jsx";
import { handleMessagesCacheController2 } from "./restoreReasoningDetails.jsx";
import { handleBodyModelParameters } from "./handleBodyModelParameters.jsx";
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
  let response;
  let handleMessagesCacheControllerResult;
  const el = [
    "text",
    "image_url",
    "input_audio",
    "refusal",
    "audio",
    "file",
    ...SYNCABLE_BLOCK_TYPES,
  ];
  const items = ["system", "user", "assistant", "function", "tool"];
  const { contextMessages, skipped } = truncateMessagesToContext({
    messages: messages
      .filter((message) => items.includes(message.role))
      .map((message) =>
        message.tool_calls
          ? {
              ...message,
              tool_calls: message.tool_calls.map((tool_call) =>
                Lodash.default.omit(tool_call, [
                  "index",
                  "pluginUUID",
                  "pluginFunctionID",
                  "thoughtSignature",
                  "output_item_id",
                  "call_id",
                  "annotations",
                ]),
              ),
            }
          : message,
      )
      .map((message) => {
        if (Array.isArray(message.content)) {
          const filtered = message.content.filter((part) =>
            el.includes(part.type),
          );
          if (filtered.length !== message.content.length) {
            console.warn(
              `Some content in the message is not supported: ${message.content
                .filter((part) => !el.includes(part.type))
                .map((part) => part.type)
                .join(", ")}`,
            );
          }
          return {
            ...message,
            content: filtered,
          };
        }
        return message;
      })
      .map((message) => {
        if (Array.isArray(message.content) && message.content.length === 1) {
          const onlyPart = message.content[0];
          if (onlyPart.type === "text")
            return {
              ...message,
              content: onlyPart.text || "",
            };
        }
        return message;
      })
      .map((message) =>
        message.role === "system" && modelInfo.systemMessageSupported === false
          ? {
              ...message,
              role: "user",
            }
          : message,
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
  if (modelInfo?.streamOutputSupported === false && stream)
    return {
      error: `The model you are using (${modelInfo.title}) doesn't support streaming output. Please disable output streaming and try again.`,
    };
  const tryParseJsonResult =
    (extraModelParamsEnabled && tryParseJson(extraModelParamsJSON)) || {};
  try {
    const matches =
      endpoint === "https://openrouter.ai/api/v1/chat/completions";
    const extraSupportedMessageProperties = [
      ...(matches ? ["reasoning_details"] : []),
      ...(endpoint === "https://api.moonshot.ai/v1/chat/completions" ||
      endpoint === "https://api.deepseek.com/chat/completions" ||
      endpoint === "https://api.deepseek.com/v1/chat/completions"
        ? ["reasoning_content"]
        : []),
    ];
    const options = {
      ...(matches ||
      endpoint === "https://ai-gateway.vercel.sh/v1/chat/completions"
        ? {
            assistant: ["image_url"],
          }
        : {}),
    };
    handleMessagesCacheControllerResult = await handleMessagesCacheController({
      messages: contextMessages,
      cacheController,
      blobStorageController,
      pdfSupported: modelInfo?.pdfSupported,
      externalPDFURLSupported: modelInfo?.externalPDFURLSupported,
      externalImageURLSupported: modelInfo?.externalImageURLSupported,
    });
    if (matches) {
      handleMessagesCacheControllerResult =
        await handleMessagesCacheController2({
          messages: handleMessagesCacheControllerResult,
          cacheController,
          blobStorageController,
        });
    }
    handleMessagesCacheControllerResult = ((
      sourceMessages = [],
      {
        extraSupportedMessageProperties = [],
        extraSupportedContentTypesByRole = {},
      } = {},
    ) =>
      sourceMessages.map((item) => {
        let toolCalls;
        const allowedMessageKeys = [
          ...(_[item.role] || []),
          ...extraSupportedMessageProperties,
        ];
        const message = Lodash.default.pickBy(
          Lodash.default.pick(item, allowedMessageKeys),
          (fieldValue) => fieldValue != null,
        );
        if ("content" in message) {
          message.content = (({
            content,
            role,
            extraSupportedContentTypesByRole,
          }) => {
            if (!Array.isArray(content)) return content;
            const allowedContentTypes = [
              ...(chatContentTypesByRole[role] || []),
              ...(extraSupportedContentTypesByRole[role] || []),
            ];
            return content
              .filter((part) => allowedContentTypes.includes(part?.type))
              .map((contentPart) =>
                (({ contentPart, fieldsByType }) => {
                  const fieldsByTypeEntry = fieldsByType[contentPart?.type];
                  if (!fieldsByTypeEntry) return null;
                  const pickedContentPart = Lodash.default.pickBy(
                    Lodash.default.pick(contentPart, fieldsByTypeEntry),
                    (fieldValue) => fieldValue != null,
                  );
                  if (contentPart.type === "image_url") {
                    pickedContentPart.image_url = Lodash.default.pickBy(
                      Lodash.default.pick(contentPart.image_url, [
                        "url",
                        "detail",
                      ]),
                      (fieldValue) => fieldValue != null,
                    );
                  }
                  if (contentPart.type === "file") {
                    pickedContentPart.file = Lodash.default.pickBy(
                      Lodash.default.pick(contentPart.file, [
                        "file_data",
                        "file_id",
                        "filename",
                      ]),
                      (fieldValue) => fieldValue != null,
                    );
                  }
                  return pickedContentPart;
                })({
                  contentPart,
                  fieldsByType: chatContentPartFields,
                }),
              )
              .filter(Boolean);
          })({
            content: message.content,
            role: message.role,
            extraSupportedContentTypesByRole,
          });
        }
        if (message.tool_calls) {
          message.tool_calls = Array.isArray((toolCalls = message.tool_calls))
            ? toolCalls.map((toolCall) =>
                Lodash.default.pickBy(
                  {
                    id: toolCall.id,
                    type: toolCall.type,
                    function: toolCall.function
                      ? Lodash.default.pickBy(
                          Lodash.default.pick(toolCall.function, [
                            "name",
                            "arguments",
                          ]),
                          (fieldValue) => fieldValue != null,
                        )
                      : undefined,
                  },
                  (fieldValue) => fieldValue != null,
                ),
              )
            : toolCalls;
        }
        if (message.function_call) {
          message.function_call = Lodash.default.pickBy(
            Lodash.default.pick(message.function_call, ["name", "arguments"]),
            (fieldValue) => fieldValue != null,
          );
        }
        return message;
      }))(handleMessagesCacheControllerResult, {
      extraSupportedMessageProperties,
      extraSupportedContentTypesByRole: options,
    });
  } catch (error) {
    console.error(error);
    return {
      error: error.message,
    };
  }
  try {
    const headers2 = {
      "Content-Type": "application/json",
      ...headers,
    };
    let body = {
      model,
      stream,
      ...(modelInfo.hasStreamUsageReport &&
      stream &&
      endpoint === "https://api.openai.com/v1/chat/completions"
        ? {
            stream_options: {
              include_usage: true,
            },
          }
        : {}),
      messages: handleMessagesCacheControllerResult,
      ...(functions?.length || providerTools?.length
        ? {
            tools: [
              ...D({
                providerTools,
                providerToolDefinitions,
                apiType: "openai",
              }),
              ...(functions || []).map((item) => {
                const { annotations, ...rest } = item;
                return {
                  type: "function",
                  function: rest,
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
      parameterDefinitions: C(
        openAIChatParameterDefinitions,
        parameterDefinitions,
      ),
    });
    body = {
      ...body,
      ...tryParseJsonResult,
      ...extras,
    };
    if (onRequestPrepared) {
      onRequestPrepared({
        endpoint,
        headers: headers2,
        body,
      });
    }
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
    if (responseData.error?.code === "setapp_insufficient_credits") {
      const paymentUrl = responseData.error.paymentUrl;
      return {
        status: response.status,
        error: paymentUrl
          ? `You've run out of Setapp AI credits. Add more credits here: ${paymentUrl}`
          : "You've run out of Setapp AI credits. Please add more credits in your Setapp account and try again.",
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
          formatProviderError(responseData.error),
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
      modelInfo?.providerID === "xiaomi" &&
      /webSearchEnabled is false/i.test(responseData.error?.param || "")
    )
      return {
        status: response.status,
        error:
          "To use Web browser with Xiaomi models, enable the “Web Search” plugin here: https://platform.xiaomimimo.com/console/plugin, then try again. It may take a few minutes to apply. Otherwise, turn off web search for this chat.",
      };
    if (responseData.error && responseData.error.message) {
      let text = formatProviderError(responseData.error);
      if (text.match(/The model: `(.*)` does not exist/)) {
        text += `. You are using ${model} model. Please change the model in the setting and try again. Note that even if you have ChatGPT Plus, you still need to request access to the GPT-4 API in order to use it with your API Key. This is OpenAI's restriction and we can't do anything about it. You can join the waitlist here https://openai.com/waitlist/gpt-4-api.`;
      }
      onModelUnavailable();
      const source = modelInfo?.source || model;
      return {
        status: response.status,
        error:
          `Sorry, ${source} has rejected your request. Here is the error message from ${source}: ` +
          text,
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
        openAIChatNetworkErrorMessage +
        " Technical details: " +
        JSON.stringify(responseData),
      serverError: responseData,
    };
  }
  if (!response.ok)
    return {
      status: response.status,
      error: openAIChatNetworkErrorMessage + " Technical details: Not OK.",
    };
  const xRemainingFreeMessages = response.headers.get(
    "x-remaining-free-messages",
  );
  if (xRemainingFreeMessages) {
    onFreeMessagesCountChanged(Number(xRemainingFreeMessages));
  }
  let finishReason = null;
  let message = null;
  let usage = null;
  let citations = null;
  let isAborted = false;
  if (stream) {
    if (typeof TextDecoderStream === "undefined")
      return {
        error:
          "Your browser doesn't support streaming response. Please upgrade your browser to the latest version or turn off streaming.",
      };
    const reader = response.body
      .pipeThrough(new TextDecoderStream())
      .getReader();
    const options = {
      content: "",
    };
    onStreamStarted();
    try {
      let text = "";
      let isDone = false;
      for (;;) {
        const { value: chunk, done } = await reader.read();
        if (done || isDone) break;
        for (const item of chunk) {
          text += item;
          if (item === ":" && text === "data:") {
            text = "";
          }
          if (item === "\n") {
            if (text.trim() === "[DONE]") {
              isDone = true;
              text = "";
              break;
            }
            const ContextWindowTruncationResult = ContextWindowTruncation(
              options,
              text,
              (completionResult) => {
                onStreamTextChunk(
                  mergeImagesIntoContent({
                    ...completionResult,
                  }),
                );
              },
              onStreamError,
            );
            finishReason = finishReason || ContextWindowTruncationResult;
            text = "";
          }
        }
      }
    } catch (error) {
      if (error.name === "AbortError") {
        reader.releaseLock();
        isAborted = true;
      } else onStreamError(error);
    }
    message = mergeImagesIntoContent({
      ...options,
      ...(isAborted
        ? {
            tmMetadata: {
              incomplete: true,
            },
          }
        : {}),
    });
    if (options.usage) usage = options.usage;
    else {
      const estimateTokenCountMemoizedResult = estimateTokenCountMemoized(
        options.content,
      );
      const estimateTokenCountMemoizedResult2 = estimateTokenCountMemoized(
        contextMessages
          .map((contextMessage) => getMessageText(contextMessage.content))
          .join("\n"),
      );
      usage = {
        completion_tokens: estimateTokenCountMemoizedResult,
        prompt_tokens: estimateTokenCountMemoizedResult2,
        total_tokens:
          estimateTokenCountMemoizedResult + estimateTokenCountMemoizedResult2,
      };
    }
    if (options.citations) {
      citations = options.citations;
    }
  } else {
    const data = await response.json();
    message = mergeImagesIntoContent(data.choices?.[0]?.message);
    usage = data.usage;
    finishReason = data.choices?.[0]?.finish_reason;
    citations = data.citations || message?.annotations;
  }
  if (
    message &&
    typeof message.reasoning == "string" &&
    !message.reasoning_content
  ) {
    message.reasoning_content = message.reasoning;
    delete message.reasoning;
  }
  if (
    message?.tool_calls &&
    message.tool_calls.length === 0 &&
    message.content
  ) {
    delete message.tool_calls;
  }
  if (message?.annotations) {
    delete message.annotations;
  }
  const cached_tokens = usage?.prompt_tokens_details?.cached_tokens;
  if (cached_tokens) {
    usage.cache_read_input_tokens = cached_tokens;
    usage.prompt_tokens = usage.prompt_tokens - cached_tokens;
  }
  ({ message, citations } = (function ({ message, citations }) {
    if (!message?.executed_tools)
      return {
        message,
        citations,
      };
    const options = {
      ...message,
    };
    const mapped = options.executed_tools
      .flatMap((executed_tool) => executed_tool?.search_results?.results || [])
      .filter((item) => item?.url)
      .map((item) => ({
        title: item.title || item.url,
        url: item.url,
      }));
    delete options.executed_tools;
    return {
      message: options,
      citations:
        Array.isArray(citations) && citations.length ? citations : mapped,
    };
  })({
    message,
    citations,
  }));
  if (typeof citations?.[0] == "object") {
    citations = citations
      .map((citation) =>
        citation.url_citation?.url
          ? {
              title: citation.url_citation.title,
              url: citation.url_citation.url,
            }
          : citation.url
            ? {
                title: citation.title || citation.url,
                url: citation.url,
              }
            : null,
      )
      .filter(Boolean);
  }
  if (typeof citations?.[0] == "string") {
    citations = citations.map((citation) => ({
      title: citation,
      url: citation,
    }));
  }
  const metaBlobs = [];
  const json = JSON.stringify(message?.reasoning_details);
  if (message?.reasoning_details && json.length > ApplicationConstants) {
    const uuidv4Result = uuidv4();
    metaBlobs.push({
      id: uuidv4Result,
      type: "tm_blob_file",
      text: "[Openrouter reasoning details]",
      metadata: {
        name: `reasoning_details_${message?.id || uuidv4()}.txt`,
        base64: textToBase64(json),
        fileFormat: "text",
        size: json.length,
      },
    });
    message.reasoning_details = {
      metaBlobID: uuidv4Result,
    };
  }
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
