import { requestGeminiCompletion } from "./gemini/requestGeminiCompletion.js";
import { reasoningFieldNames } from "./reasoningFieldNames.js";
import { omitKeysDeep } from "./omitKeysDeep.js";
import { signatureFieldNames } from "./signatureFieldNames.js";
import { reasoningEffortParamPaths } from "./reasoningEffortParamPaths.js";
import { reasoningEffortLevels } from "./reasoningEffortLevels.js";
import {
  requestOpenAIResponsesCompletion,
  corsProxyPath,
} from "./openai/OpenAIResponsesAdapter.js";
import { requestClaudeCompletion } from "./claude/requestClaudeCompletion.js";
import { sortToolDefinitions } from "./sortToolDefinitions.js";
import { requestOpenAICompletion } from "./openai/requestOpenAICompletion.js";
import {
  pickAllowedParameters,
  mergeByName,
} from "./openai/OpenAIChatCompletionsAdapter.js";
import { parameterGroups } from "../models/modelDefaults.js";
import { getProviderApiType, CUSTOM_PROVIDER } from "./ProviderCatalog.js";

function getReasoningEffortParameters({ providerInfo, apiType }) {
  const reasoningEffortParamPath = providerInfo
    ? null
    : reasoningEffortParamPaths[apiType];
  return reasoningEffortParamPath
    ? [
        {
          name: "reasoningEffort",
          keyName: reasoningEffortParamPath,
          type: "enum",
          options: reasoningEffortLevels,
        },
      ]
    : [];
}

function isFromSameModel({
  messageProviderID,
  messageModelID,
  currentProviderID,
  currentModelID,
}) {
  return messageProviderID === CUSTOM_PROVIDER.id &&
    currentProviderID === CUSTOM_PROVIDER.id
    ? messageModelID === currentModelID
    : messageProviderID === currentProviderID;
}

function removeForeignProviderMetadata({ messages, providerID, modelID }) {
  return providerID || modelID
    ? messages.map((message) => {
        if (
          message?.role !== "assistant" ||
          !message.provider ||
          isFromSameModel({
            messageProviderID: message.provider,
            messageModelID: message.model,
            currentProviderID: providerID,
            currentModelID: modelID,
          })
        )
          return message;
        const result = {
          ...message,
        };
        for (const reasoningFieldName of reasoningFieldNames)
          delete result[reasoningFieldName];
        delete result.otherOutputs;
        delete result.outputOrder;
        if (Array.isArray(result.content)) {
          result.content = result.content
            .map((contentPart) =>
              contentPart && typeof contentPart == "object"
                ? contentPart.type === "thinking"
                  ? null
                  : omitKeysDeep(contentPart, signatureFieldNames)
                : contentPart,
            )
            .filter(Boolean);
        }
        if (Array.isArray(result.tool_calls)) {
          result.tool_calls = result.tool_calls.map((tool_call) =>
            tool_call && typeof tool_call == "object"
              ? omitKeysDeep(tool_call, signatureFieldNames)
              : tool_call,
          );
        }
        delete result.otherGeminiOutputs;
        delete result.geminiOutputOrder;
        delete result.metaBlobs;
        return result;
      })
    : messages;
}

export const requestModelCompletion = async ({
  model,
  modelInfo,
  providerInfo,
  messages,
  proxyEndpoint,
  options = {},
  customLLMDependencies = {},
}) => {
  const providerApiType = getProviderApiType({
    providerInfo,
    apiType: modelInfo.apiType,
  });
  const _ = modelInfo.apiType || providerApiType?.type;
  const requestClaudeCompletion2 =
    _ === "claude" || _ === "bedrock-claude"
      ? requestClaudeCompletion
      : _ === "gemini"
        ? requestGeminiCompletion
        : _ === "openai" || _ === "setapp"
          ? requestOpenAICompletion
          : _ === "openai-response-api"
            ? requestOpenAIResponsesCompletion
            : null;
  if (!requestClaudeCompletion2) throw Error("Unsupported API Type");
  const storedValue =
    window.localStorage.getItem("__OVERRIDE_HOSTED_COMPLETION_ENDPOINT__") ||
    proxyEndpoint ||
    modelInfo.endpoint ||
    providerApiType?.endpoint ||
    (_ === "bedrock-claude" ? "tm_internal_bedrock_sdk://" : "");
  if (!storedValue) throw Error("No target API endpoint found");
  const useTypingMindProxy =
    modelInfo?.useTypingMindProxy &&
    (modelInfo?.expireTypingMindProxyAt === null ||
      Date.now() < modelInfo?.expireTypingMindProxyAt);
  const proxyEnabled = providerInfo?.useTypingMindProxy || useTypingMindProxy;
  const corsProxyPath2 = proxyEnabled ? corsProxyPath : storedValue;
  const headers2 = Object.fromEntries(
    [...(providerInfo?.headerRows || []), ...(modelInfo?.headerRows || [])]
      .map((item) => [item.key, item.value])
      .concat(proxyEnabled ? [["x-target-endpoint", storedValue]] : []),
  );
  if (
    messages.some(
      (message) =>
        Array.isArray(message.content) &&
        message.content.some(
          (item) => item.type === "image_url" || item.type === "tm_image_file",
        ),
    ) &&
    !modelInfo.visionSupported
  )
    return {
      error: `The model you are using (${modelInfo.title}) doesn't support image input. Please select a different model and try again.`,
    };
  const filtered = messages.filter(
    (message) => message.type !== "clear-context",
  );
  if (filtered.length !== messages.length) {
    console.warn("Some messages have been filtered out due to invalid role.");
  }
  const items = filtered.filter(
    (item) =>
      (item.role !== "tool" || !!item.tool_call_id) &&
      (!item.tool_call_id ||
        filtered.some(
          (message) =>
            message.tool_calls &&
            message.tool_calls.some(
              (tool_call) => tool_call && tool_call.id === item.tool_call_id,
            ),
        )),
  );
  const filtered2 = items
    .map((item) => {
      const { tool_calls, ...rest } = item;
      if (tool_calls && tool_calls.length > 0) {
        const filtered = tool_calls.filter(
          (tool_call) =>
            tool_call &&
            items.some((message) => message.tool_call_id === tool_call.id),
        );
        if (filtered.length > 0) {
          return {
            ...rest,
            tool_calls: filtered,
          };
        }
        if (
          Array.isArray(item.content)
            ? item.content.length > 0
            : item.content?.trim()
        ) {
          return rest;
        }
        return null;
      }
      return item;
    })
    .filter(Boolean);
  if (filtered2.length !== filtered.length) {
    console.warn(
      "Some messages have been filtered out due to having invalid format.",
      messages.filter((message) => !filtered2.includes(message)).length,
    );
  }
  const {
    contextLimit,
    temperature,
    presencePenalty,
    frequencyPenalty,
    topP,
    topK,
    maxTokens,
    safetySettings,
    promptCachingEnabled,
    reasoningEffort,
    thinkingOptions,
    imageSize,
    functions,
    endpoint,
    headers,
    proxyEndpoint: proxyEndpoint2,
    ...rest
  } = options;
  const supportedParameters =
    modelInfo.supportedParameters ||
    providerApiType?.supportedParameters ||
    parameterGroups[_] ||
    parameterGroups.global;
  const pickAllowedParametersResult = pickAllowedParameters(
    {
      contextLimit,
      temperature,
      presencePenalty,
      frequencyPenalty,
      topP,
      topK,
      maxTokens,
      safetySettings,
      promptCachingEnabled,
      reasoningEffort,
      imageSize,
    },
    supportedParameters,
  );
  return await requestClaudeCompletion2({
    ...rest,
    ...pickAllowedParametersResult,
    functions: sortToolDefinitions(functions),
    model,
    modelInfo,
    runInBackground: options.runInBackground && modelInfo.backgroundSupported,
    messages: removeForeignProviderMetadata({
      messages: filtered2,
      providerID: providerInfo?.id || CUSTOM_PROVIDER.id,
      modelID: modelInfo?.id,
    }),
    endpoint: corsProxyPath2,
    headers: headers2,
    proxyEnabled,
    orgID: modelInfo.connectionParams?.openAIOrgID,
    parameterDefinitions: mergeByName(
      getReasoningEffortParameters({
        providerInfo,
        apiType: _,
      }),
      providerApiType?.supportedParameters || [],
      modelInfo.supportedParameters || [],
    ),
    providerToolDefinitions: providerApiType?.providerToolDefinitions || [],
    thinkingOptions,
    extras: {
      ...options.extras,
      ...(modelInfo.bodyParams || {}),
      ...Object.fromEntries(
        [...(providerInfo?.bodyRows || []), ...(modelInfo?.bodyRows || [])].map(
          (item) => {
            let isTrue = item.value;
            if (item.type === "number") {
              isTrue = Number(isTrue);
            }
            if (item.type === "boolean") {
              isTrue = isTrue.trim() === "true";
            }
            if (item.type === "object") {
              try {
                isTrue = JSON.parse(isTrue);
              } catch (error) {
                throw Error("Custom model body parsing error: ", error.message);
              }
            }
            return [item.key, isTrue];
          },
        ) || [],
      ),
    },
    customLLMDependencies,
  });
};
