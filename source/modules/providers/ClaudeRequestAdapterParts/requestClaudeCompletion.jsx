import {
  claudeParameterDefinitions,
  claudeNetworkErrorMessage,
  buildAnthropicWebSearchCalls,
  mergeTextContentsWithCitations,
  transformAnthropicCodeExecution,
} from "../ClaudeRequestAdapter.jsx";
import { handleContentEndpoint } from "../ProviderToolMessageConversion.jsx";
import { ProviderToolMessageConversion } from "../ProviderToolMessageConversion.jsx";
import { fetchUrl } from "../../state/PublicNetworkAddressValidation.jsx";
import {
  handleBodyModelParameters,
  mergeByName,
} from "../OpenAIChatCompletionsAdapter.jsx";
import { resolveProviderTools } from "../OpenAIChatCompletionsAdapter.jsx";
import {
  ApplicationConstants__,
  CLAUDE_STREAMING_REQUIRED_MAX_TOKENS,
  REASONING_EFFORT_RATIOS,
  CLAUDE_MIN_THINKING_BUDGET,
} from "../../state/ApplicationConstants.jsx";
import { findProviderInfo } from "../../ProviderCatalog.jsx";
import { handleMessagesCacheController } from "../ProviderToolMessageConversion.jsx";
import {
  getMessageText,
  tryParseJson,
  processMessages,
} from "../../ChatUtilities.jsx";
import {
  estimateTokenCountMemoized,
  estimateTokenCount,
} from "../../attachments/TextRangeExtractor.jsx";
import {
  truncateMessagesToContext,
  reserveContextHeadroom,
} from "../../chat/ContextWindowTruncation.jsx";
import * as Lodash from "lodash";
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
  onStreamTextChunk = (value) => {},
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
  var stop_reason;
  let el,
    items,
    value2,
    items2 = ["system", "user", "assistant", "function", "tool"],
    { contextMessages, skipped } = truncateMessagesToContext({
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
  let thinkingSupported =
      modelInfo.thinkingSupported &&
      reasoningEffort &&
      reasoningEffort !== "none",
    filtered = contextMessages
      .map((contextMessage) => {
        if (contextMessage.role === "tool")
          return {
            role: "user",
            content: [
              {
                type: "tool_result",
                tool_use_id: contextMessage.tool_call_id,
                content: contextMessage.content,
                ...(contextMessage.format === "error"
                  ? {
                      is_error: true,
                    }
                  : {}),
              },
            ],
          };
        if (contextMessage.tool_calls?.length) {
          let mapped = contextMessage.tool_calls.map((tool_call) => ({
            type: "tool_use",
            id: tool_call.id,
            name: tool_call.function.name,
            input: tryParseJson(tool_call.function.arguments),
          }));
          return {
            role: contextMessage.role,
            content: [
              ...(Array.isArray(contextMessage.content)
                ? contextMessage.content
                : [
                    {
                      type: "text",
                      text: contextMessage.content,
                    },
                  ]),
              ...mapped,
            ].filter(
              (item) => item.type !== "text" || (item.text || "").trim(),
            ),
          };
        }
        return contextMessage;
      })
      .map((item) =>
        Array.isArray(item.content)
          ? {
              ...item,
              content: item.content
                .map((item2) =>
                  item2.type === "thinking"
                    ? thinkingSupported && item2.signature?.trim()
                      ? Lodash.default.pick(item2, [
                          "type",
                          "signature",
                          "thinking",
                        ])
                      : null
                    : item2,
                )
                .filter(Boolean),
            }
          : item,
      )
      .filter(
        (item) => !Array.isArray(item.content) || item.content.length !== 0,
      ),
    found = (filtered || []).find((item) => item.role === "system") || {
      role: "system",
      content: "",
    };
  try {
    items = await handleMessagesCacheController({
      messages: ((items3) => {
        let found2 = items3.find((item) => item.role !== "system");
        if (!found2) return items3;
        let filtered2 = items3.filter((item) => item.role === "system");
        return found2.role === "assistant"
          ? [
              ...filtered2,
              {
                role: "user",
                content: "Hello",
              },
              ...items3.filter((item) => item.role !== "system"),
            ]
          : items3;
      })((filtered || []).filter((item) => item.role !== "system")).map(
        (item) =>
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
  let length = functions?.length || providerTools?.length,
    value3 = (({ messages: messages2, providerTools: providerTools2 }) => {
      if (
        !providerTools2?.includes("PROVIDER_CODE_EXECUTION") ||
        !Array.isArray(messages2)
      )
        return null;
      for (let item of [...messages2].reverse()) {
        if (item?.role !== "assistant") continue;
        let id = item?.container?.id,
          expires_at = item?.container?.expires_at;
        if (!id || !expires_at) continue;
        let parsed = Date.parse(expires_at);
        if (Number.isNaN(parsed) || parsed <= Date.now()) break;
        return id;
      }
      return null;
    })({
      messages,
      providerTools,
    });
  length ||
    (items = items
      .map((item) => {
        if (
          Array.isArray(item.content) &&
          item.content.some(
            (item2) =>
              item2.type === "tool_use" || item2.type === "tool_result",
          )
        ) {
          let filtered2 = item.content.filter(
            (item2) =>
              item2.type !== "tool_use" && item2.type !== "tool_result",
          );
          return filtered2.length
            ? {
                ...item,
                content: filtered2,
              }
            : null;
        }
        return item;
      })
      .filter(Boolean));
  let tryParseJsonResult =
    (extraModelParamsEnabled && tryParseJson(extraModelParamsJSON)) || {};
  try {
    let joined = (modelInfo.anthropicBetaHeaders || [])
        .concat(
          modelInfo.thinkingBindingControls
            ? ["thinking-binding-controls-2026-08-01"]
            : [],
        )
        .filter(Boolean)
        .join(","),
      int =
        parseInt(maxTokens) ||
        (({ model: model2, modelInfo: modelInfo2 }) =>
          modelInfo2?.maxOutputTokens ||
          findProviderInfo(model2) ||
          ApplicationConstants__)({
          model,
          modelInfo,
        }),
      matches =
        modelInfo?.streamOutputSupported !== false &&
        "u" > typeof TextDecoderStream,
      isMissing =
        !stream && matches && int > CLAUDE_STREAMING_REQUIRED_MAX_TOKENS;
    value2 = stream || isMissing;
    let options = {
        "Content-Type": "application/json",
        ...(joined
          ? {
              "anthropic-beta": joined,
            }
          : {}),
        ...headers,
      },
      value = {
        model,
        ...(value3
          ? {
              container: value3,
            }
          : {}),
        ...(found?.content
          ? {
              system: found.content,
            }
          : {}),
        stream: value2,
        messages: items,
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
      handleBodyModelParameters({
        body: value,
        modelParameters: {
          temperature,
          topP,
          topK: parseInt(topK),
          maxTokens: int,
          reasoningEffort,
        },
        parameterDefinitions: mergeByName(
          claudeParameterDefinitions,
          parameterDefinitions,
        ),
        parameterTransformers: {
          claudeThinkingBudget: () => {
            if (!thinkingSupported) return null;
            let number = thinkingSupported
              ? Math.max(
                  parseInt(
                    (REASONING_EFFORT_RATIOS[reasoningEffort] ?? 0.5) * int,
                  ),
                  CLAUDE_MIN_THINKING_BUDGET,
                )
              : 0;
            if (number >= int) {
              let ErrorResult = Error(
                "Enabling thinking requires increasing max tokens to at least " +
                  (number + 1e3),
              );
              ErrorResult.code = "invalid_parameter";
              throw ErrorResult;
            }
            return [
              {
                keyName: "thinking.type",
                value: "enabled",
              },
              {
                keyName: "thinking.display",
                value: thinkingOptions ? "summarized" : "omitted",
              },
              {
                keyName: "thinking.budget_tokens",
                value: number,
              },
            ];
          },
          claudeThinkingAdaptive: ({ parameterDefinition }) => {
            if (!thinkingSupported) return null;
            let options2 = parameterDefinition?.options,
              value4 = reasoningEffort;
            Array.isArray(options2) &&
              !options2.includes(reasoningEffort) &&
              (value4 = null);
            let items3 = [
              {
                keyName: "thinking.type",
                value: "adaptive",
              },
              {
                keyName: "thinking.display",
                value: thinkingOptions ? "summarized" : "omitted",
              },
            ];
            value4 &&
              items3.push({
                keyName: "output_config.effort",
                value: value4,
              });
            return items3;
          },
        },
      });
    } catch (error) {
      if (error.code === "invalid_parameter")
        return {
          error: error.message,
        };
      throw error;
    }
    value = {
      ...value,
      ...tryParseJsonResult,
      ...extras,
    };
    if (promptCachingEnabled && modelInfo.promptCachingSupported) {
      let text = promptCachingEnabled === "extended" ? "1h" : "5m";
      [found] = processMessages({
        messages: [found],
        mode: text,
      });
      (({ endpoint: endpoint2, headers: headers2 }) => {
        let value4,
          url = headers2?.["x-target-endpoint"] || endpoint2;
        if (!url) return false;
        try {
          value4 = new URL(url);
        } catch (error) {
          return false;
        }
        return value4.hostname === "api.anthropic.com";
      })({
        endpoint,
        headers: options,
      })
        ? (value.cache_control = {
            type: "ephemeral",
            ttl: text,
          })
        : (items = processMessages({
            messages: items,
            mode: text,
          }));
      value = {
        ...value,
        ...(found?.content
          ? {
              system: found.content,
            }
          : {}),
        messages: items,
      };
    }
    modelInfo.thinkingBindingControls &&
      (value.thinking?.type === "enabled" ||
        value.thinking?.type === "adaptive") &&
      (value.thinking.block_binding = {
        prefix_mismatch_behavior: "drop_block",
      });
    onRequestPrepared &&
      onRequestPrepared({
        endpoint,
        headers: options,
        body: value,
      });
    if (endpoint === "tm_internal_bedrock_sdk://") {
      let { getBedrockClaudeResponse } =
        customLLMDependencies?.["tm_internal_bedrock_sdk://"] || {};
      if (getBedrockClaudeResponse) {
        let { awsAccessKey, awsSecretKey, awsRegion } = headers;
        delete headers.awsAccessKey;
        delete headers.awsSecretKey;
        delete headers.awsRegion;
        el = await getBedrockClaudeResponse({
          body: value,
          headers: {
            "Content-Type": "application/json",
            "anthropic-version": "2023-06-01",
            ...headers,
          },
          keys: {
            awsAccessKey,
            awsSecretKey,
            awsRegion,
          },
        });
      } else
        throw Error(
          "Anthropic Bedrock SDK is not available for use directly in the browser. This limitation is set by Anthropic/AWS. Checkout our team version that support server-side LLMs at https://custom.typingmnd.com",
        );
    } else
      try {
        el = await fetchUrl(endpoint, {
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
              "Could not connect to the API. Please check your network connection and try again (code: 3).",
          };
        throw error;
      }
  } catch (error) {
    if (error.name === "AbortError") return void onAborted();
    throw error;
  }
  if (el.status === 500) {
    let value = await el
      .clone()
      .json()
      .catch(() => null);
    return {
      status: el.status,
      error:
        value?.userMessage ||
        "Could not connect to Claude API. Please try again later. This could be because Claude's server is experiencing high demand and rejected your request.",
    };
  }
  if (el.status >= 400) {
    let value;
    try {
      value = await el.clone().json();
    } catch (error) {
      console.error("Could not parse JSON response from Claude API", error);
      console.error("Original error message:", await el.clone().text());
      return {
        status: el.status,
        error:
          "Sorry, this model is currently experiencing a problem from the server side. Please try again later or select another model. Open the console log to see the original error message.",
      };
    }
    if (value.userMessage)
      return {
        status: el.status,
        error: value.userMessage,
      };
    if (value.code === "tm_not_authorized")
      return {
        status: el.status,
        error: "Your session has expired. Please reload the app and try again.",
      };
    if (value.error === "access_denied")
      return {
        status: el.status,
        error:
          "Access denied. Please try to reopen the app. If the issue persists, please contact support.",
      };
    if (value.error?.code === "setapp_refresh_token_failed") {
      window.webkit?.messageHandlers?.TypingMindMacApp?.postMessage(
        "SETAPP_REFRESH_TOKEN_FAILED",
      );
      return {
        status: el.status,
        error:
          "Your login session has expired. Please close the app and reopen again.",
      };
    }
    if (el.status === 429)
      return value.userMessage
        ? {
            status: el.status,
            error: value.userMessage,
          }
        : {
            status: el.status,
            error:
              "Claude has rejected your request with error code 429. Here are the possible reasons: 1. You are sending requests too quickly; 2. You have hit your maximum monthly spend (hard limit); 3. The model is currently overloaded. Here is the error message from Claude: " +
              (value.error?.message || ""),
          };
    if (value.error && value.error.type === "authentication_error") {
      let text = headers?.["x-api-key"];
      return typeof text == "string" && text.startsWith("encrypted-")
        ? {
            status: el.status,
            error: "API Key is locked, please unlock it first.",
          }
        : {
            status: el.status,
            error: "Invalid API key or the API key has been revoked.",
          };
    }
    return value.error && value.error.code === "context_length_exceeded"
      ? {
          status: el.status,
          code: "context_length_exceeded",
          error: value.error?.message,
        }
      : value.error &&
          value.error.type === "invalid_request_error" &&
          value.error.message
        ? {
            status: el.status,
            error: "Request failed. Error details: " + value.error.message,
          }
        : value.error && value.userMessage
          ? {
              status: el.status,
              error: value.userMessage,
            }
          : {
              status: el.status,
              error:
                claudeNetworkErrorMessage +
                " Technical details: " +
                JSON.stringify(value),
              serverError: value,
            };
  }
  if (!el.ok)
    return {
      status: el.status,
      error: claudeNetworkErrorMessage + " Technical details: Not OK.",
    };
  let value5 = el.headers.get("x-remaining-free-messages");
  value5 && onFreeMessagesCountChanged(Number(value5));
  let value6 = null,
    value7 = null,
    flag = false,
    isMissing2 = value2 && !stream,
    value8 = (el.headers.get("content-type") || "").includes(
      "application/json",
    );
  if (value2 && !(isMissing2 && value8)) {
    if ("u" < typeof TextDecoderStream)
      return {
        error:
          "Your browser doesn't support streaming response. Please upgrade your browser to the latest version or turn off streaming.",
      };
    let reader = el.body.pipeThrough(new TextDecoderStream()).getReader(),
      options = {
        content: "",
      };
    isMissing2 || onStreamStarted();
    let value4 = null,
      callback = (value) => {
        if (isMissing2) {
          value4 ||= value;
          return;
        }
        onStreamError(value);
      },
      helper = (value) => {
        if (isMissing2) return;
        let anthropicWebSearchCalls = buildAnthropicWebSearchCalls(
            value?.content,
          ),
          mergeTextContentsWithCitationsResult = mergeTextContentsWithCitations(
            transformAnthropicCodeExecution(value?.content),
          ),
          items3 = Array.isArray(value?.content)
            ? value.content.filter((item) => item.type === "tool_use")
            : [];
        onStreamTextChunk({
          ...value,
          ...(mergeTextContentsWithCitationsResult
            ? {
                content: mergeTextContentsWithCitationsResult,
              }
            : {}),
          ...(anthropicWebSearchCalls
            ? {
                webSearch: anthropicWebSearchCalls,
              }
            : {}),
          ...(items3.length
            ? {
                tool_calls: items3.map((item, index) => ({
                  index: index,
                  id: item.id,
                  type: "function",
                  function: {
                    name: item.name,
                    arguments:
                      typeof item.input_json_string == "string"
                        ? item.input_json_string
                        : JSON.stringify(item.input ?? {}),
                  },
                  ...(typeof item.input_json_string == "string"
                    ? {
                        incomplete: true,
                      }
                    : {}),
                })),
              }
            : {}),
        });
      };
    try {
      let text = "",
        text2 = "",
        flag2 = false;
      for (;;) {
        let { value, done } = await reader.read();
        if (done || flag2) break;
        for (let item of value) {
          text2 += item;
          item === ":" && text2 === "data:" && (text2 = "");
          if (item === "\n" && text2) {
            if (text2.trim() === "[DONE]") {
              flag2 = true;
              break;
            }
            if (text2.startsWith("event:")) {
              text = text2.replace("event:", "").trim();
              text2 = "";
              continue;
            }
            ProviderToolMessageConversion(
              text,
              options,
              text2,
              helper,
              callback,
            );
            text = "";
            text2 = "";
          }
        }
      }
    } catch (error) {
      if (error.name === "AbortError") {
        reader.releaseLock();
        flag = true;
      } else callback(error);
    }
    if (isMissing2 && flag) return void onAborted();
    if (value4)
      return {
        error: value4.message,
      };
    if (isMissing2 && !options.stop_reason)
      return {
        error:
          "The response from Claude ended before it was complete. Please try again.",
      };
    let output_tokens =
        options.usage?.output_tokens ||
        estimateTokenCountMemoized(options.content),
      input_tokens =
        options.usage?.input_tokens ||
        estimateTokenCountMemoized(
          filtered.map((item) => getMessageText(item.content)).join("\n"),
        ),
      ephemeral_1h_input_tokens =
        options.usage?.cache_creation?.ephemeral_1h_input_tokens || 0,
      amount =
        (options.usage?.cache_creation_input_tokens || 0) -
        ephemeral_1h_input_tokens,
      _ = options.usage?.cache_read_input_tokens || 0;
    value6 = {
      ...options,
      ...(flag
        ? {
            tmMetadata: {
              incomplete: true,
            },
          }
        : {}),
    };
    value7 = {
      completion_tokens: output_tokens,
      prompt_tokens: input_tokens,
      cache_creation_input_tokens: amount,
      extended_cache_creation_input_tokens: ephemeral_1h_input_tokens,
      cache_read_input_tokens: _,
      total_tokens:
        output_tokens + input_tokens + amount + ephemeral_1h_input_tokens + _,
    };
  } else {
    let data = await el.json();
    value6 = data;
    let ephemeral_1h_input_tokens =
        data.usage?.cache_creation?.ephemeral_1h_input_tokens || 0,
      amount =
        (data.usage?.cache_creation_input_tokens || 0) -
        ephemeral_1h_input_tokens,
      cache_read_input_tokens = data.usage?.cache_read_input_tokens || 0;
    value7 = {
      completion_tokens: data.usage?.output_tokens,
      prompt_tokens: data.usage?.input_tokens,
      cache_creation_input_tokens: amount,
      cache_read_input_tokens: cache_read_input_tokens,
      extended_cache_creation_input_tokens: ephemeral_1h_input_tokens,
      total_tokens:
        data.usage?.output_tokens +
        data.usage?.input_tokens +
        amount +
        ephemeral_1h_input_tokens +
        cache_read_input_tokens,
    };
  }
  Array.isArray(value6.content) &&
    (value6.content = value6.content.filter(
      (item) =>
        !(
          (item.type === "tool_use" || item.type === "server_tool_use") &&
          item.name?.startsWith("openrouter:")
        ),
    ));
  if (value6?.stop_reason === "refusal") {
    let trimmed = value6.stop_details?.explanation?.trim();
    return {
      error: [
        "Claude declined this request because it triggered a safety classifier. Please try again or switch to another model.",
        trimmed ? `Details: ${trimmed}` : null,
      ]
        .filter(Boolean)
        .join(" "),
    };
  }
  let items4 =
    Array.isArray(value6.content) &&
    value6.content.filter((item) => item.type === "tool_use");
  if (items4?.length) {
    let filtered2 = value6.content.filter((item) => item.type !== "tool_use");
    value6.content = filtered2.length ? filtered2 : "";
    let filtered3 = items4.filter(
      (item) => typeof item.input_json_string != "string",
    );
    filtered3.length &&
      (value6.tool_calls = filtered3.map((item, index) => ({
        index: index,
        id: item.id,
        type: "function",
        function: {
          name: item.name,
          arguments: JSON.stringify(item.input),
        },
      })));
  }
  let anthropicWebSearchCalls2 = buildAnthropicWebSearchCalls(value6.content);
  anthropicWebSearchCalls2 && (value6.webSearch = anthropicWebSearchCalls2);
  value6.content = transformAnthropicCodeExecution(value6.content);
  if (providerTools?.includes("PROVIDER_CODE_EXECUTION")) {
    let items3 = await handleContentEndpoint({
      content: value6.content,
      endpoint: headers["x-target-endpoint"] || endpoint,
      headers,
    });
    items3?.length && (value6.content = [...value6.content, ...items3]);
  }
  let mergeTextContentsWithCitationsResult2 = mergeTextContentsWithCitations(
    value6.content,
  );
  mergeTextContentsWithCitationsResult2 &&
    (value6.content = mergeTextContentsWithCitationsResult2);
  return {
    response: {
      ...value6,
      usage: value7,
      finish:
        (stop_reason = value6?.stop_reason) === "max_tokens"
          ? "length"
          : stop_reason,
    },
  };
}
