import type { ContentPart, Message, Model, Provider, ToolCall } from "../../shared/types";
import { requestGeminiCompletion } from "./gemini/requestGeminiCompletion.ts";
import { reasoningFieldNames } from "./reasoningFieldNames.ts";
import { omitKeysDeep } from "./omitKeysDeep.ts";
import { signatureFieldNames } from "./signatureFieldNames.ts";
import { reasoningEffortParamPaths } from "./reasoningEffortParamPaths.ts";
import { reasoningEffortLevels } from "./reasoningEffortLevels.ts";
import {
  requestOpenAIResponsesCompletion,
  corsProxyPath,
} from "./openai/OpenAIResponsesAdapter.ts";
import { requestClaudeCompletion } from "./claude/requestClaudeCompletion.ts";
import { sortToolDefinitions } from "./sortToolDefinitions.ts";
import { requestOpenAICompletion } from "./openai/requestOpenAICompletion.ts";
import { pickAllowedParameters, mergeByName } from "./openai/OpenAIChatCompletionsAdapter.ts";
import { parameterGroups } from "../models/modelDefaults.ts";
import { getProviderApiType, CUSTOM_PROVIDER } from "./ProviderCatalog.ts";

function getReasoningEffortParameters({
  providerInfo,
  apiType,
}: {
  providerInfo: Provider | undefined;
  apiType: string;
}) {
  const reasoningEffortParamPath = providerInfo ? null : reasoningEffortParamPaths[apiType];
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
}: {
  messageProviderID: string;
  messageModelID: string;
  currentProviderID: string;
  currentModelID: string;
}) {
  return messageProviderID === CUSTOM_PROVIDER.id && currentProviderID === CUSTOM_PROVIDER.id
    ? messageModelID === currentModelID
    : messageProviderID === currentProviderID;
}

function removeForeignProviderMetadata({
  messages,
  providerID,
  modelID,
}: {
  messages: Message[];
  providerID: string;
  modelID: string;
}) {
  return providerID || modelID
    ? messages.map((message: Message) => {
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
        for (const reasoningFieldName of reasoningFieldNames) delete result[reasoningFieldName];
        delete result.otherOutputs;
        delete result.outputOrder;
        if (Array.isArray(result.content)) {
          result.content = result.content
            .map((contentPart: ContentPart) =>
              contentPart && typeof contentPart == "object"
                ? contentPart.type === "thinking"
                  ? null
                  : omitKeysDeep(contentPart, signatureFieldNames)
                : contentPart,
            )
            .filter(Boolean);
        }
        if (Array.isArray(result.tool_calls)) {
          result.tool_calls = result.tool_calls.map((tool_call: ToolCall) =>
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

function pickCompletionRequest(apiType: string) {
  if (apiType === "claude" || apiType === "bedrock-claude") return requestClaudeCompletion;
  if (apiType === "gemini") return requestGeminiCompletion;
  if (apiType === "openai" || apiType === "setapp") return requestOpenAICompletion;
  if (apiType === "openai-response-api") return requestOpenAIResponsesCompletion;
  return null;
}

export const requestModelCompletion = async ({
  model,
  modelInfo,
  providerInfo,
  messages,
  proxyEndpoint,
  options = {},
  customLLMDependencies = {},
}: {
  model: string;
  modelInfo: Partial<Model>;
  providerInfo?: Provider;
  messages: Message[];
  proxyEndpoint?: string;
  options?: Record<string, any>;
  customLLMDependencies?: Record<string, any>;
}) => {
  const providerApiType = getProviderApiType({
    providerInfo,
    apiType: modelInfo.apiType!,
  });
  const apiType = (modelInfo.apiType || providerApiType?.type)!;
  const requestCompletion: any = pickCompletionRequest(apiType);
  if (!requestCompletion) throw Error("Unsupported API Type");
  const storedValue =
    window.localStorage.getItem("__OVERRIDE_HOSTED_COMPLETION_ENDPOINT__") ||
    proxyEndpoint ||
    modelInfo.endpoint ||
    providerApiType?.endpoint ||
    (apiType === "bedrock-claude" ? "tm_internal_bedrock_sdk://" : "");
  if (!storedValue) throw Error("No target API endpoint found");
  const useTypingMindProxy =
    modelInfo?.useTypingMindProxy &&
    (modelInfo?.expireTypingMindProxyAt === null ||
      Date.now() < (modelInfo?.expireTypingMindProxyAt as number));
  const proxyEnabled = providerInfo?.useTypingMindProxy || useTypingMindProxy;
  const activeProxyPath = proxyEnabled ? corsProxyPath : storedValue;
  const customHeaders = Object.fromEntries(
    [...(providerInfo?.headerRows || []), ...(modelInfo?.headerRows || [])]
      .map((item) => [item.key, item.value])
      .concat(proxyEnabled ? [["x-target-endpoint", storedValue]] : []),
  );
  if (
    messages.some(
      (message: Message) =>
        Array.isArray(message.content) &&
        message.content.some((item) => item.type === "image_url" || item.type === "tm_image_file"),
    ) &&
    !modelInfo.visionSupported
  )
    return {
      error: `The model you are using (${modelInfo.title}) doesn't support image input. Please select a different model and try again.`,
    };
  const validRoleMessages = messages.filter((message: Message) => message.type !== "clear-context");
  if (validRoleMessages.length !== messages.length) {
    console.warn("Some messages have been filtered out due to invalid role.");
  }
  const keptMessages = validRoleMessages.filter(
    (item) =>
      (item.role !== "tool" || !!item.tool_call_id) &&
      (!item.tool_call_id ||
        validRoleMessages.some(
          (message: Message) =>
            message.tool_calls &&
            message.tool_calls.some(
              (tool_call: ToolCall) => tool_call && tool_call.id === item.tool_call_id,
            ),
        )),
  );
  const validMessages = keptMessages
    .map((item: any) => {
      const { tool_calls, ...rest } = item;
      if (tool_calls && tool_calls.length > 0) {
        const matchingToolCalls = tool_calls.filter(
          (tool_call: ToolCall) =>
            tool_call &&
            keptMessages.some((message: Message) => message.tool_call_id === tool_call.id),
        );
        if (matchingToolCalls.length > 0) {
          return {
            ...rest,
            tool_calls: matchingToolCalls,
          };
        }
        if (Array.isArray(item.content) ? item.content.length > 0 : item.content?.trim()) {
          return rest;
        }
        return null;
      }
      return item;
    })
    .filter(Boolean);
  if (validMessages.length !== validRoleMessages.length) {
    console.warn(
      "Some messages have been filtered out due to having invalid format.",
      messages.filter((message: Message) => !validMessages.includes(message)).length,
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
    proxyEndpoint: requestProxyEndpoint,
    ...rest
  } = options;
  const supportedParameters =
    modelInfo.supportedParameters ||
    providerApiType?.supportedParameters ||
    parameterGroups[apiType!] ||
    parameterGroups.global;
  const allowedParameters = pickAllowedParameters(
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
  return await requestCompletion({
    ...rest,
    ...allowedParameters,
    functions: sortToolDefinitions(functions),
    model,
    modelInfo,
    runInBackground: options.runInBackground && modelInfo.backgroundSupported,
    messages: removeForeignProviderMetadata({
      messages: validMessages,
      providerID: providerInfo?.id || CUSTOM_PROVIDER.id,
      modelID: modelInfo?.id!,
    }),
    endpoint: activeProxyPath,
    headers: customHeaders,
    proxyEnabled,
    orgID: modelInfo.connectionParams?.openAIOrgID,
    parameterDefinitions: mergeByName(
      getReasoningEffortParameters({
        providerInfo,
        apiType,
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
        [...(providerInfo?.bodyRows || []), ...(modelInfo?.bodyRows || [])].map((item) => {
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
            } catch (error: any) {
              throw Error("Custom model body parsing error: ", error.message);
            }
          }
          return [item.key, isTrue];
        }) || [],
      ),
    },
    customLLMDependencies,
  });
};
