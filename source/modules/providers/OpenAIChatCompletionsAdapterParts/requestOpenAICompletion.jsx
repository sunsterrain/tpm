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
import { uuidv4 } from "../../state/UuidUtilities.jsx";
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
import { handleMessagesCacheController2 } from "./handleMessagesCacheController2.jsx";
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
  onStreamTextChunk = (value) => {},
  onModelUnavailable = () => {},
  onContextSkipped = () => {},
  onFreeMessagesCountChanged = () => {},
  onAborted = () => {},
  onStreamError = () => {},
  onRequestPrepared = () => {},
  cacheController,
  blobStorageController,
} = {}) {
  let value2,
    handleMessagesCacheControllerResult,
    el = [
      "text",
      "image_url",
      "input_audio",
      "refusal",
      "audio",
      "file",
      ...SYNCABLE_BLOCK_TYPES,
    ],
    items = ["system", "user", "assistant", "function", "tool"],
    { contextMessages, skipped } = truncateMessagesToContext({
      messages: messages
        .filter((message2) => items.includes(message2.role))
        .map((item) =>
          item.tool_calls
            ? {
                ...item,
                tool_calls: item.tool_calls.map((tool_call) =>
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
            : item,
        )
        .map((item) => {
          if (Array.isArray(item.content)) {
            let filtered = item.content.filter((item2) =>
              el.includes(item2.type),
            );
            filtered.length !== item.content.length &&
              console.warn(
                `Some content in the message is not supported: ${item.content
                  .filter((item2) => !el.includes(item2.type))
                  .map((item2) => item2.type)
                  .join(", ")}`,
              );
            return {
              ...item,
              content: filtered,
            };
          }
          return item;
        })
        .map((item) => {
          if (Array.isArray(item.content) && item.content.length === 1) {
            let value = item.content[0];
            if (value.type === "text")
              return {
                ...item,
                content: value.text || "",
              };
          }
          return item;
        })
        .map((item) =>
          item.role === "system" && modelInfo.systemMessageSupported === false
            ? {
                ...item,
                role: "user",
              }
            : item,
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
  let tryParseJsonResult =
    (extraModelParamsEnabled && tryParseJson(extraModelParamsJSON)) || {};
  try {
    let matches = endpoint === "https://openrouter.ai/api/v1/chat/completions",
      items2 = [
        ...(matches ? ["reasoning_details"] : []),
        ...(endpoint === "https://api.moonshot.ai/v1/chat/completions" ||
        endpoint === "https://api.deepseek.com/chat/completions" ||
        endpoint === "https://api.deepseek.com/v1/chat/completions"
          ? ["reasoning_content"]
          : []),
      ],
      options = {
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
    matches &&
      (handleMessagesCacheControllerResult =
        await handleMessagesCacheController2({
          messages: handleMessagesCacheControllerResult,
          cacheController,
          blobStorageController,
        }));
    handleMessagesCacheControllerResult = ((
      items3 = [],
      {
        extraSupportedMessageProperties = [],
        extraSupportedContentTypesByRole = {},
      } = {},
    ) =>
      items3.map((item) => {
        var items4;
        let items5 = [
            ...(_[item.role] || []),
            ...extraSupportedMessageProperties,
          ],
          value = Lodash.default.pickBy(
            Lodash.default.pick(item, items5),
            (value3) => value3 != null,
          );
        "content" in value &&
          (value.content = (({
            content,
            role,
            extraSupportedContentTypesByRole: extraSupportedContentTypesByRole2,
          }) => {
            if (!Array.isArray(content)) return content;
            let items6 = [
              ...(chatContentTypesByRole[role] || []),
              ...(extraSupportedContentTypesByRole2[role] || []),
            ];
            return content
              .filter((item2) => items6.includes(item2?.type))
              .map((item2) =>
                (({ contentPart, fieldsByType }) => {
                  let fieldsByTypeEntry = fieldsByType[contentPart?.type];
                  if (!fieldsByTypeEntry) return null;
                  let value3 = Lodash.default.pickBy(
                    Lodash.default.pick(contentPart, fieldsByTypeEntry),
                    (value4) => value4 != null,
                  );
                  contentPart.type === "image_url" &&
                    (value3.image_url = Lodash.default.pickBy(
                      Lodash.default.pick(contentPart.image_url, [
                        "url",
                        "detail",
                      ]),
                      (value4) => value4 != null,
                    ));
                  contentPart.type === "file" &&
                    (value3.file = Lodash.default.pickBy(
                      Lodash.default.pick(contentPart.file, [
                        "file_data",
                        "file_id",
                        "filename",
                      ]),
                      (value4) => value4 != null,
                    ));
                  return value3;
                })({
                  contentPart: item2,
                  fieldsByType: chatContentPartFields,
                }),
              )
              .filter(Boolean);
          })({
            content: value.content,
            role: value.role,
            extraSupportedContentTypesByRole,
          }));
        value.tool_calls &&
          (value.tool_calls = Array.isArray((items4 = value.tool_calls))
            ? items4.map((item2) =>
                Lodash.default.pickBy(
                  {
                    id: item2.id,
                    type: item2.type,
                    function: item2.function
                      ? Lodash.default.pickBy(
                          Lodash.default.pick(item2.function, [
                            "name",
                            "arguments",
                          ]),
                          (value3) => value3 != null,
                        )
                      : undefined,
                  },
                  (value3) => value3 != null,
                ),
              )
            : items4);
        value.function_call &&
          (value.function_call = Lodash.default.pickBy(
            Lodash.default.pick(value.function_call, ["name", "arguments"]),
            (value3) => value3 != null,
          ));
        return value;
      }))(handleMessagesCacheControllerResult, {
      extraSupportedMessageProperties: items2,
      extraSupportedContentTypesByRole: options,
    });
  } catch (error) {
    console.error(error);
    return {
      error: error.message,
    };
  }
  try {
    let options = {
        "Content-Type": "application/json",
        ...headers,
      },
      value = {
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
                  let { annotations, ...value3 } = item;
                  return {
                    type: "function",
                    function: value3,
                  };
                }),
              ],
              tool_choice: "auto",
            }
          : {}),
      };
    handleBodyModelParameters({
      body: value,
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
    value = {
      ...value,
      ...tryParseJsonResult,
      ...extras,
    };
    onRequestPrepared &&
      onRequestPrepared({
        endpoint,
        headers: options,
        body: value,
      });
    try {
      value2 = await fetchUrl(endpoint, {
        method: "POST",
        signal,
        headers: options,
        body: JSON.stringify(value),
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
    if (error.name === "AbortError") return void onAborted();
    throw error;
  }
  if (value2.status === 500)
    return {
      status: value2.status,
      error:
        "Could not connect to OpenAI API. Please try again later. This could be because OpenAI's server is experiencing high demand and rejected your request. Go to https://status.openai.com/ to check their status.",
    };
  if (value2.status >= 400) {
    let value;
    try {
      value = await value2.clone().json();
    } catch (error) {
      console.error("Could not parse JSON response from OpenAI API", error);
      console.error("Original error message:", await value2.clone().text());
      return {
        status: value2.status,
        error:
          "Sorry, this model is currently experiencing a problem from the server side. Please try again later or select another model. Open the console log to see the original error message.",
      };
    }
    if (value.error === "access_denied")
      return {
        status: value2.status,
        error:
          "Access denied. Please try to reopen the app. If the issue persists, please contact support.",
      };
    if (value.error?.code === "setapp_refresh_token_failed") {
      window.webkit?.messageHandlers?.TypingMindMacApp?.postMessage(
        "SETAPP_REFRESH_TOKEN_FAILED",
      );
      return {
        status: value2.status,
        error:
          "Your login session has expired. Please close the app and reopen again.",
      };
    }
    if (value.error?.code === "setapp_insufficient_credits") {
      let paymentUrl = value.error.paymentUrl;
      return {
        status: value2.status,
        error: paymentUrl
          ? `You've run out of Setapp AI credits. Add more credits here: ${paymentUrl}`
          : "You've run out of Setapp AI credits. Please add more credits in your Setapp account and try again.",
      };
    }
    if (value.error?.type === "insufficient_quota")
      return {
        status: value2.status,
        error:
          "Your OpenAI API key has run out of quota. Please go to your OpenAI Dashboard to fix this: https://platform.openai.com/account/billing/overview",
      };
    if (value2.status === 429) {
      if (value.userMessage)
        return {
          status: value2.status,
          error: value.userMessage,
        };
      let source = modelInfo?.source || model;
      return {
        status: value2.status,
        error:
          `${source} has rejected your request with error code 429. Here are the possible reasons: 1. You are sending requests too quickly; 2. You have hit your maximum monthly spend (hard limit); 3. The model is currently overloaded. Here is the error message from ${source}: ` +
          formatProviderError(value.error),
      };
    }
    if (value.error && value.error.code === "invalid_api_key") {
      let Authorization = headers?.Authorization || headers?.authorization;
      return Authorization && Authorization.includes("encrypted-")
        ? {
            status: value2.status,
            error: "API Key is locked, please unlock it first.",
          }
        : {
            status: value2.status,
            error: "Invalid API key or the API key has been revoked.",
          };
    }
    if (value.error && value.error.code === "context_length_exceeded")
      return {
        status: value2.status,
        code: "context_length_exceeded",
        error: value.error?.message,
      };
    if (
      modelInfo?.providerID === "xiaomi" &&
      /webSearchEnabled is false/i.test(value.error?.param || "")
    )
      return {
        status: value2.status,
        error:
          "To use Web browser with Xiaomi models, enable the “Web Search” plugin here: https://platform.xiaomimimo.com/console/plugin, then try again. It may take a few minutes to apply. Otherwise, turn off web search for this chat.",
      };
    if (value.error && value.error.message) {
      let text = formatProviderError(value.error);
      text.match(/The model: `(.*)` does not exist/) &&
        (text += `. You are using ${model} model. Please change the model in the setting and try again. Note that even if you have ChatGPT Plus, you still need to request access to the GPT-4 API in order to use it with your API Key. This is OpenAI's restriction and we can't do anything about it. You can join the waitlist here https://openai.com/waitlist/gpt-4-api.`);
      onModelUnavailable();
      let source = modelInfo?.source || model;
      return {
        status: value2.status,
        error:
          `Sorry, ${source} has rejected your request. Here is the error message from ${source}: ` +
          text,
      };
    }
    return value.userMessage
      ? {
          status: value2.status,
          error: value.userMessage,
        }
      : value.code === "tm_not_authorized"
        ? {
            status: value2.status,
            error:
              "Your session has expired. Please reload the app and try again.",
          }
        : {
            status: value2.status,
            error:
              openAIChatNetworkErrorMessage +
              " Technical details: " +
              JSON.stringify(value),
            serverError: value,
          };
  }
  if (!value2.ok)
    return {
      status: value2.status,
      error: openAIChatNetworkErrorMessage + " Technical details: Not OK.",
    };
  let value5 = value2.headers.get("x-remaining-free-messages");
  value5 && onFreeMessagesCountChanged(Number(value5));
  let value6 = null,
    message = null,
    value7 = null,
    citations = null,
    flag = false;
  if (stream) {
    if ("u" < typeof TextDecoderStream)
      return {
        error:
          "Your browser doesn't support streaming response. Please upgrade your browser to the latest version or turn off streaming.",
      };
    let reader = value2.body.pipeThrough(new TextDecoderStream()).getReader(),
      options = {
        content: "",
      };
    onStreamStarted();
    try {
      let text = "",
        flag2 = false;
      for (;;) {
        let { value, done } = await reader.read();
        if (done || flag2) break;
        for (let item of value) {
          text += item;
          item === ":" && text === "data:" && (text = "");
          if (item === "\n") {
            if (text.trim() === "[DONE]") {
              flag2 = true;
              text = "";
              break;
            }
            let ContextWindowTruncationResult = ContextWindowTruncation(
              options,
              text,
              (value3) => {
                onStreamTextChunk(
                  mergeImagesIntoContent({
                    ...value3,
                  }),
                );
              },
              onStreamError,
            );
            value6 = value6 || ContextWindowTruncationResult;
            text = "";
          }
        }
      }
    } catch (error) {
      if (error.name === "AbortError") {
        reader.releaseLock();
        flag = true;
      } else onStreamError(error);
    }
    message = mergeImagesIntoContent({
      ...options,
      ...(flag
        ? {
            tmMetadata: {
              incomplete: true,
            },
          }
        : {}),
    });
    if (options.usage) value7 = options.usage;
    else {
      let estimateTokenCountMemoizedResult = estimateTokenCountMemoized(
          options.content,
        ),
        estimateTokenCountMemoizedResult2 = estimateTokenCountMemoized(
          contextMessages
            .map((contextMessage) => getMessageText(contextMessage.content))
            .join("\n"),
        );
      value7 = {
        completion_tokens: estimateTokenCountMemoizedResult,
        prompt_tokens: estimateTokenCountMemoizedResult2,
        total_tokens:
          estimateTokenCountMemoizedResult + estimateTokenCountMemoizedResult2,
      };
    }
    options.citations && (citations = options.citations);
  } else {
    let data = await value2.json();
    message = mergeImagesIntoContent(data.choices?.[0]?.message);
    value7 = data.usage;
    value6 = data.choices?.[0]?.finish_reason;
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
  message?.tool_calls &&
    message.tool_calls.length === 0 &&
    message.content &&
    delete message.tool_calls;
  message?.annotations && delete message.annotations;
  let cached_tokens = value7?.prompt_tokens_details?.cached_tokens;
  if (cached_tokens) {
    value7.cache_read_input_tokens = cached_tokens;
    value7.prompt_tokens = value7.prompt_tokens - cached_tokens;
  }
  ({ message, citations } = (function ({
    message: message2,
    citations: citations2,
  }) {
    if (!message2?.executed_tools)
      return {
        message: message2,
        citations: citations2,
      };
    let options = {
        ...message2,
      },
      mapped = options.executed_tools
        .flatMap(
          (executed_tool) => executed_tool?.search_results?.results || [],
        )
        .filter((item) => item?.url)
        .map((item) => ({
          title: item.title || item.url,
          url: item.url,
        }));
    delete options.executed_tools;
    return {
      message: options,
      citations:
        Array.isArray(citations2) && citations2.length ? citations2 : mapped,
    };
  })({
    message,
    citations,
  }));
  typeof citations?.[0] == "object" &&
    (citations = citations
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
      .filter(Boolean));
  typeof citations?.[0] == "string" &&
    (citations = citations.map((citation) => ({
      title: citation,
      url: citation,
    })));
  let items7 = [],
    json = JSON.stringify(message?.reasoning_details);
  if (message?.reasoning_details && json.length > ApplicationConstants) {
    let uuidv4Result = uuidv4();
    items7.push({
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
      usage: value7,
      finish: value6 || "stop",
      citations,
      metaBlobs: items7,
    },
  };
}
