import { claudeParameterDefinitions } from "./ClaudeRequestAdapter.js";
import { applyModelParameters } from "../applyModelParameters.js";
import { mergeByName, resolveProviderTools } from "../openai/OpenAIChatCompletionsAdapter.js";
import {
  CLAUDE_STREAMING_REQUIRED_MAX_TOKENS,
  DEFAULT_CLAUDE_MAX_TOKENS,
} from "../../../shared/constants/ApplicationConstants.js";
import { findProviderInfo } from "../ProviderCatalog.js";
import { createClaudeThinkingTransformers } from "./claudeThinkingTransformers.js";
import { addClaudePromptCaching } from "./addClaudePromptCaching.js";

/**
 * Builds the headers and body of a Claude request, and decides whether it must be streamed.
 * Returns `{ error }` when a model setting is not valid.
 */
export function buildClaudeRequest({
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
  extraBodyFields,
  thinkingSupported,
  systemMessage,
  claudeMessages,
  container,
  hasTools,
}) {
  const anthropicBetaHeaderText = (modelInfo.anthropicBetaHeaders || [])
    .concat(modelInfo.thinkingBindingControls ? ["thinking-binding-controls-2026-08-01"] : [])
    .filter(Boolean)
    .join(",");
  const maxOutputTokens =
    parseInt(maxTokens) ||
    modelInfo?.maxOutputTokens ||
    findProviderInfo(model) ||
    DEFAULT_CLAUDE_MAX_TOKENS;
  const canStreamOutput =
    modelInfo?.streamOutputSupported !== false && typeof TextDecoderStream !== "undefined";
  const streamsOnlyForLength =
    !stream && canStreamOutput && maxOutputTokens > CLAUDE_STREAMING_REQUIRED_MAX_TOKENS;
  const shouldStream = stream || streamsOnlyForLength;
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
    ...(hasTools
      ? {
          tools: [
            ...resolveProviderTools({
              providerTools,
              providerToolDefinitions,
              apiType: "claude",
            }),
            ...(functions || []).map((toolFunction) => ({
              name: toolFunction.name,
              description: toolFunction.description,
              input_schema: toolFunction.parameters,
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
      parameterDefinitions: mergeByName(claudeParameterDefinitions, parameterDefinitions),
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
    ...extraBodyFields,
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
  return { body, requestHeaders, shouldStream };
}
