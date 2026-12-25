import {
  claudeParameterDefinitions,
  claudeNetworkErrorMessage,
  buildAnthropicWebSearchCalls,
  mergeTextContentsWithCitations,
  transformAnthropicCodeExecution,
} from "./ClaudeRequestAdapter.js";
import { downloadClaudeOutputFiles } from "./downloadClaudeOutputFiles.js";
import { buildClaudeMessages } from "./buildClaudeMessages.js";
import { applyClaudeStreamEvent } from "./ClaudeMessageConversion.js";
import { fetchUrl } from "../../../shared/utils/PublicNetworkAddressValidation.js";
import { applyModelParameters } from "../applyModelParameters.js";
import {
  mergeByName,
  resolveProviderTools,
} from "../openai/OpenAIChatCompletionsAdapter.js";
import {
  CLAUDE_STREAMING_REQUIRED_MAX_TOKENS,
  REASONING_EFFORT_RATIOS,
  CLAUDE_MIN_THINKING_BUDGET,
  DEFAULT_CLAUDE_MAX_TOKENS,
} from "../../../shared/constants/ApplicationConstants.js";
import { findProviderInfo } from "../ProviderCatalog.js";
import { getMessageText } from "../../chat/conversation/messageText.js";
import { addPromptCacheControl } from "../../chat/generation/requestPreparation.js";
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

function getContainer({ messages, providerTools }) {
  if (
    !providerTools?.includes("PROVIDER_CODE_EXECUTION") ||
    !Array.isArray(messages)
  )
    return null;
  for (const item of [...messages].reverse()) {
    if (item?.role !== "assistant") continue;
    const id = item?.container?.id;
    const expires_at = item?.container?.expires_at;
    if (!id || !expires_at) continue;
    const parsed = Date.parse(expires_at);
    if (Number.isNaN(parsed) || parsed <= Date.now()) break;
    return id;
  }
  return null;
}

function isAnthropicEndpoint({ endpoint, headers }) {
  let parsedUrl;
  const url = headers?.["x-target-endpoint"] || endpoint;
  if (!url) return false;
  try {
    parsedUrl = new URL(url);
  } catch (error) {
    return false;
  }
  return parsedUrl.hostname === "api.anthropic.com";
}

function ensureFirstMessageIsFromUser(allMessages) {
  const found = allMessages.find((item) => item.role !== "system");
  if (!found) return allMessages;
  const filtered = allMessages.filter((item) => item.role === "system");
  return found.role === "assistant"
    ? [
        ...filtered,
        {
          role: "user",
          content: "Hello",
        },
        ...allMessages.filter((item) => item.role !== "system"),
      ]
    : allMessages;
}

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
  let el;
  let messages2;
  let stream2;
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
  const filtered = contextMessages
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
        const mapped = contextMessage.tool_calls.map((tool_call) => ({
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
          ].filter((item) => item.type !== "text" || (item.text || "").trim()),
        };
      }
      return contextMessage;
    })
    .map((contextMessage) =>
      Array.isArray(contextMessage.content)
        ? {
            ...contextMessage,
            content: contextMessage.content
              .map((contentPart) =>
                contentPart.type === "thinking"
                  ? thinkingSupported && contentPart.signature?.trim()
                    ? Lodash.default.pick(contentPart, [
                        "type",
                        "signature",
                        "thinking",
                      ])
                    : null
                  : contentPart,
              )
              .filter(Boolean),
          }
        : contextMessage,
    )
    .filter(
      (contextMessage) =>
        !Array.isArray(contextMessage.content) ||
        contextMessage.content.length !== 0,
    );
  let found = (filtered || []).find((item) => item.role === "system") || {
    role: "system",
    content: "",
  };
  try {
    messages2 = await buildClaudeMessages({
      messages: ensureFirstMessageIsFromUser(
        (filtered || []).filter((item) => item.role !== "system"),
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
  if (!length) {
    messages2 = messages2
      .map((message) => {
        if (
          Array.isArray(message.content) &&
          message.content.some(
            (contentPart) =>
              contentPart.type === "tool_use" ||
              contentPart.type === "tool_result",
          )
        ) {
          const filtered = message.content.filter(
            (contentPart) =>
              contentPart.type !== "tool_use" &&
              contentPart.type !== "tool_result",
          );
          return filtered.length
            ? {
                ...message,
                content: filtered,
              }
            : null;
        }
        return message;
      })
      .filter(Boolean);
  }
  const tryParseJsonResult =
    (extraModelParamsEnabled && tryParseJson(extraModelParamsJSON)) || {};
  try {
    const joined = (modelInfo.anthropicBetaHeaders || [])
      .concat(
        modelInfo.thinkingBindingControls
          ? ["thinking-binding-controls-2026-08-01"]
          : [],
      )
      .filter(Boolean)
      .join(",");
    const int =
      parseInt(maxTokens) ||
      modelInfo?.maxOutputTokens ||
      findProviderInfo(model) ||
      DEFAULT_CLAUDE_MAX_TOKENS;
    const matches =
      modelInfo?.streamOutputSupported !== false &&
      typeof TextDecoderStream !== "undefined";
    const isMissing =
      !stream && matches && int > CLAUDE_STREAMING_REQUIRED_MAX_TOKENS;
    stream2 = stream || isMissing;
    const headers2 = {
      "Content-Type": "application/json",
      ...(joined
        ? {
            "anthropic-beta": joined,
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
      ...(found?.content
        ? {
            system: found.content,
          }
        : {}),
      stream: stream2,
      messages: messages2,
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
            const number = thinkingSupported
              ? Math.max(
                  parseInt(
                    (REASONING_EFFORT_RATIOS[reasoningEffort] ?? 0.5) * int,
                  ),
                  CLAUDE_MIN_THINKING_BUDGET,
                )
              : 0;
            if (number >= int) {
              const ErrorResult = Error(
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
            const parameterDefinitionOptions = parameterDefinition?.options;
            let reasoningEffort2 = reasoningEffort;
            if (
              Array.isArray(parameterDefinitionOptions) &&
              !parameterDefinitionOptions.includes(reasoningEffort)
            ) {
              reasoningEffort2 = null;
            }
            const parameterOverrides = [
              {
                keyName: "thinking.type",
                value: "adaptive",
              },
              {
                keyName: "thinking.display",
                value: thinkingOptions ? "summarized" : "omitted",
              },
            ];
            if (reasoningEffort2) {
              parameterOverrides.push({
                keyName: "output_config.effort",
                value: reasoningEffort2,
              });
            }
            return parameterOverrides;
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
    body = {
      ...body,
      ...tryParseJsonResult,
      ...extras,
    };
    if (promptCachingEnabled && modelInfo.promptCachingSupported) {
      const mode = promptCachingEnabled === "extended" ? "1h" : "5m";
      [found] = addPromptCacheControl({
        messages: [found],
        mode,
      });
      if (
        isAnthropicEndpoint({
          endpoint,
          headers: headers2,
        })
      ) {
        body.cache_control = {
          type: "ephemeral",
          ttl: mode,
        };
      } else {
        messages2 = addPromptCacheControl({
          messages: messages2,
          mode,
        });
      }
      body = {
        ...body,
        ...(found?.content
          ? {
              system: found.content,
            }
          : {}),
        messages: messages2,
      };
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
        headers: headers2,
        body,
      });
    }
    if (endpoint === "tm_internal_bedrock_sdk://") {
      const { getBedrockClaudeResponse } =
        customLLMDependencies?.["tm_internal_bedrock_sdk://"] || {};
      if (getBedrockClaudeResponse) {
        const { awsAccessKey, awsSecretKey, awsRegion } = headers;
        delete headers.awsAccessKey;
        delete headers.awsSecretKey;
        delete headers.awsRegion;
        el = await getBedrockClaudeResponse({
          body,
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
    } else {
      try {
        el = await fetchUrl(endpoint, {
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
              "Could not connect to the API. Please check your network connection and try again (code: 3).",
          };
        throw error;
      }
    }
  } catch (error) {
    if (error.name === "AbortError") {
      onAborted();
      return;
    }
    throw error;
  }
  if (el.status === 500) {
    const responseData = await el
      .clone()
      .json()
      .catch(() => null);
    return {
      status: el.status,
      error:
        responseData?.userMessage ||
        "Could not connect to Claude API. Please try again later. This could be because Claude's server is experiencing high demand and rejected your request.",
    };
  }
  if (el.status >= 400) {
    let responseData;
    try {
      responseData = await el.clone().json();
    } catch (error) {
      console.error("Could not parse JSON response from Claude API", error);
      console.error("Original error message:", await el.clone().text());
      return {
        status: el.status,
        error:
          "Sorry, this model is currently experiencing a problem from the server side. Please try again later or select another model. Open the console log to see the original error message.",
      };
    }
    if (responseData.userMessage)
      return {
        status: el.status,
        error: responseData.userMessage,
      };
    if (responseData.code === "tm_not_authorized")
      return {
        status: el.status,
        error: "Your session has expired. Please reload the app and try again.",
      };
    if (responseData.error === "access_denied")
      return {
        status: el.status,
        error:
          "Access denied. Please try to reopen the app. If the issue persists, please contact support.",
      };
    if (responseData.error?.code === "setapp_refresh_token_failed") {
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
      return responseData.userMessage
        ? {
            status: el.status,
            error: responseData.userMessage,
          }
        : {
            status: el.status,
            error:
              "Claude has rejected your request with error code 429. Here are the possible reasons: 1. You are sending requests too quickly; 2. You have hit your maximum monthly spend (hard limit); 3. The model is currently overloaded. Here is the error message from Claude: " +
              (responseData.error?.message || ""),
          };
    if (
      responseData.error &&
      responseData.error.type === "authentication_error"
    ) {
      const text = headers?.["x-api-key"];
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
    if (
      responseData.error &&
      responseData.error.code === "context_length_exceeded"
    ) {
      return {
        status: el.status,
        code: "context_length_exceeded",
        error: responseData.error?.message,
      };
    }
    if (
      responseData.error &&
      responseData.error.type === "invalid_request_error" &&
      responseData.error.message
    ) {
      return {
        status: el.status,
        error: "Request failed. Error details: " + responseData.error.message,
      };
    }
    if (responseData.error && responseData.userMessage) {
      return {
        status: el.status,
        error: responseData.userMessage,
      };
    }
    return {
      status: el.status,
      error:
        claudeNetworkErrorMessage +
        " Technical details: " +
        JSON.stringify(responseData),
      serverError: responseData,
    };
  }
  if (!el.ok)
    return {
      status: el.status,
      error: claudeNetworkErrorMessage + " Technical details: Not OK.",
    };
  const xRemainingFreeMessages = el.headers.get("x-remaining-free-messages");
  if (xRemainingFreeMessages) {
    onFreeMessagesCountChanged(Number(xRemainingFreeMessages));
  }
  let message = null;
  let usage = null;
  let isAborted = false;
  const isMissing = stream2 && !stream;
  const isJSONResponse = (el.headers.get("content-type") || "").includes(
    "application/json",
  );
  if (stream2 && !(isMissing && isJSONResponse)) {
    if (typeof TextDecoderStream === "undefined")
      return {
        error:
          "Your browser doesn't support streaming response. Please upgrade your browser to the latest version or turn off streaming.",
      };
    const reader = el.body.pipeThrough(new TextDecoderStream()).getReader();
    const message2 = {
      content: "",
    };
    if (!isMissing) {
      onStreamStarted();
    }
    let error = null;
    const handleStreamError = (streamError) => {
      if (isMissing) {
        error ||= streamError;
        return;
      }
      onStreamError(streamError);
    };
    const handleStreamTextChunk = (message) => {
      if (isMissing) return;
      const anthropicWebSearchCalls = buildAnthropicWebSearchCalls(
        message?.content,
      );
      const mergeTextContentsWithCitationsResult =
        mergeTextContentsWithCitations(
          transformAnthropicCodeExecution(message?.content),
        );
      const filteredContent = Array.isArray(message?.content)
        ? message.content.filter((item) => item.type === "tool_use")
        : [];
      onStreamTextChunk({
        ...message,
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
        ...(filteredContent.length
          ? {
              tool_calls: filteredContent.map((item, index) => ({
                index,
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
      let text = "";
      let json = "";
      let isDone = false;
      for (;;) {
        const { value: chunk, done } = await reader.read();
        if (done || isDone) break;
        for (const item of chunk) {
          json += item;
          if (item === ":" && json === "data:") {
            json = "";
          }
          if (item === "\n" && json) {
            if (json.trim() === "[DONE]") {
              isDone = true;
              break;
            }
            if (json.startsWith("event:")) {
              text = json.replace("event:", "").trim();
              json = "";
              continue;
            }
            applyClaudeStreamEvent(
              text,
              message2,
              json,
              handleStreamTextChunk,
              handleStreamError,
            );
            text = "";
            json = "";
          }
        }
      }
    } catch (error) {
      if (error.name === "AbortError") {
        reader.releaseLock();
        isAborted = true;
      } else handleStreamError(error);
    }
    if (isMissing && isAborted) {
      onAborted();
      return;
    }
    if (error)
      return {
        error: error.message,
      };
    if (isMissing && !message2.stop_reason)
      return {
        error:
          "The response from Claude ended before it was complete. Please try again.",
      };
    const output_tokens =
      message2.usage?.output_tokens ||
      estimateTokenCountMemoized(message2.content);
    const input_tokens =
      message2.usage?.input_tokens ||
      estimateTokenCountMemoized(
        filtered.map((item) => getMessageText(item.content)).join("\n"),
      );
    const ephemeral_1h_input_tokens =
      message2.usage?.cache_creation?.ephemeral_1h_input_tokens || 0;
    const cacheCreationInputTokens =
      (message2.usage?.cache_creation_input_tokens || 0) -
      ephemeral_1h_input_tokens;
    const _ = message2.usage?.cache_read_input_tokens || 0;
    message = {
      ...message2,
      ...(isAborted
        ? {
            tmMetadata: {
              incomplete: true,
            },
          }
        : {}),
    };
    usage = {
      completion_tokens: output_tokens,
      prompt_tokens: input_tokens,
      cache_creation_input_tokens: cacheCreationInputTokens,
      extended_cache_creation_input_tokens: ephemeral_1h_input_tokens,
      cache_read_input_tokens: _,
      total_tokens:
        output_tokens +
        input_tokens +
        cacheCreationInputTokens +
        ephemeral_1h_input_tokens +
        _,
    };
  } else {
    const json = await el.json();
    message = json;
    const ephemeral_1h_input_tokens =
      json.usage?.cache_creation?.ephemeral_1h_input_tokens || 0;
    const cacheCreationInputTokens =
      (json.usage?.cache_creation_input_tokens || 0) -
      ephemeral_1h_input_tokens;
    const cache_read_input_tokens = json.usage?.cache_read_input_tokens || 0;
    usage = {
      completion_tokens: json.usage?.output_tokens,
      prompt_tokens: json.usage?.input_tokens,
      cache_creation_input_tokens: cacheCreationInputTokens,
      cache_read_input_tokens,
      extended_cache_creation_input_tokens: ephemeral_1h_input_tokens,
      total_tokens:
        json.usage?.output_tokens +
        json.usage?.input_tokens +
        cacheCreationInputTokens +
        ephemeral_1h_input_tokens +
        cache_read_input_tokens,
    };
  }
  if (Array.isArray(message.content)) {
    message.content = message.content.filter(
      (item) =>
        !(
          (item.type === "tool_use" || item.type === "server_tool_use") &&
          item.name?.startsWith("openrouter:")
        ),
    );
  }
  if (message?.stop_reason === "refusal") {
    const trimmed = message.stop_details?.explanation?.trim();
    return {
      error: [
        "Claude declined this request because it triggered a safety classifier. Please try again or switch to another model.",
        trimmed ? `Details: ${trimmed}` : null,
      ]
        .filter(Boolean)
        .join(" "),
    };
  }
  const toolUseBlocks =
    Array.isArray(message.content) &&
    message.content.filter((item) => item.type === "tool_use");
  if (toolUseBlocks?.length) {
    const filtered = message.content.filter((item) => item.type !== "tool_use");
    message.content = filtered.length ? filtered : "";
    const filteredToolUseBlocks = toolUseBlocks.filter(
      (toolUseBlock) => typeof toolUseBlock.input_json_string != "string",
    );
    if (filteredToolUseBlocks.length) {
      message.tool_calls = filteredToolUseBlocks.map((toolUseBlock, index) => ({
        index,
        id: toolUseBlock.id,
        type: "function",
        function: {
          name: toolUseBlock.name,
          arguments: JSON.stringify(toolUseBlock.input),
        },
      }));
    }
  }
  const anthropicWebSearchCalls = buildAnthropicWebSearchCalls(message.content);
  if (anthropicWebSearchCalls) {
    message.webSearch = anthropicWebSearchCalls;
  }
  message.content = transformAnthropicCodeExecution(message.content);
  if (providerTools?.includes("PROVIDER_CODE_EXECUTION")) {
    const endpointContent = await downloadClaudeOutputFiles({
      content: message.content,
      endpoint: headers["x-target-endpoint"] || endpoint,
      headers,
    });
    if (endpointContent?.length) {
      message.content = [...message.content, ...endpointContent];
    }
  }
  const mergeTextContentsWithCitationsResult = mergeTextContentsWithCitations(
    message.content,
  );
  if (mergeTextContentsWithCitationsResult) {
    message.content = mergeTextContentsWithCitationsResult;
  }
  const stop_reason = message?.stop_reason;
  return {
    response: {
      ...message,
      usage,
      finish: stop_reason === "max_tokens" ? "length" : stop_reason,
    },
  };
}
