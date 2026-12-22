import {
  requestGeminiCompletion,
  requestOpenAIResponsesCompletion,
  corsProxyPath,
  reasoningFieldNames,
  omitKeysDeep,
  signatureFieldNames,
  reasoningEffortParamPaths,
  reasoningEffortLevels,
} from "../GeminiRequestAdapter.jsx";
import { sortToolDefinitions } from "../ClaudeRequestAdapter.jsx";
import {
  pickAllowedParameters,
  mergeByName,
} from "../OpenAIChatCompletionsAdapter.jsx";
import { parameterGroups } from "../../ChatUtilities.jsx";
import { requestOpenAICompletion } from "../OpenAIChatCompletionsAdapter.jsx";
import { requestClaudeCompletion } from "../ClaudeRequestAdapter.jsx";
import { getProviderApiType, CUSTOM_PROVIDER } from "../../ProviderCatalog.jsx";
export const readOVERRIDEHOSTEDCOMPLETIONENDPOINT = async ({
  model: model2,
  modelInfo,
  providerInfo,
  messages,
  proxyEndpoint,
  options = {},
  customLLMDependencies = {},
}) => {
  let items,
    providerApiType = getProviderApiType({
      providerInfo,
      apiType: modelInfo.apiType,
    }),
    _ = modelInfo.apiType || providerApiType?.type,
    callback =
      _ === "claude" || _ === "bedrock-claude"
        ? requestClaudeCompletion
        : _ === "gemini"
          ? requestGeminiCompletion
          : _ === "openai" || _ === "setapp"
            ? requestOpenAICompletion
            : _ === "openai-response-api"
              ? requestOpenAIResponsesCompletion
              : null;
  if (!callback) throw Error("Unsupported API Type");
  let storedValue =
    window.localStorage.getItem("__OVERRIDE_HOSTED_COMPLETION_ENDPOINT__") ||
    proxyEndpoint ||
    modelInfo.endpoint ||
    providerApiType?.endpoint ||
    (_ === "bedrock-claude" ? "tm_internal_bedrock_sdk://" : "");
  if (!storedValue) throw Error("No target API endpoint found");
  let useTypingMindProxy =
      modelInfo?.useTypingMindProxy &&
      (modelInfo?.expireTypingMindProxyAt === null ||
        Date.now() < modelInfo?.expireTypingMindProxyAt),
    useTypingMindProxy2 =
      providerInfo?.useTypingMindProxy || useTypingMindProxy,
    value2 = useTypingMindProxy2 ? corsProxyPath : storedValue,
    value3 = Object.fromEntries(
      [...(providerInfo?.headerRows || []), ...(modelInfo?.headerRows || [])]
        .map((item) => [item.key, item.value])
        .concat(
          useTypingMindProxy2 ? [["x-target-endpoint", storedValue]] : [],
        ),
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
  let filtered = messages.filter((message) => message.type !== "clear-context");
  filtered.length !== messages.length &&
    console.warn("Some messages have been filtered out due to invalid role.");
  let filtered2 = (items = filtered.filter(
    (item) =>
      (item.role !== "tool" || !!item.tool_call_id) &&
      (!item.tool_call_id ||
        filtered.some(
          (item2) =>
            item2.tool_calls &&
            item2.tool_calls.some(
              (tool_call) => tool_call && tool_call.id === item.tool_call_id,
            ),
        )),
  ))
    .map((item) => {
      let { tool_calls, ...value } = item;
      if (tool_calls && tool_calls.length > 0) {
        let filtered3 = tool_calls.filter(
          (tool_call) =>
            tool_call &&
            items.some((item2) => item2.tool_call_id === tool_call.id),
        );
        return filtered3.length > 0
          ? {
              ...value,
              tool_calls: filtered3,
            }
          : (
                Array.isArray(item.content)
                  ? item.content.length > 0
                  : item.content?.trim()
              )
            ? value
            : null;
      }
      return item;
    })
    .filter(Boolean);
  filtered2.length !== filtered.length &&
    console.warn(
      "Some messages have been filtered out due to having invalid format.",
      messages.filter((message) => !filtered2.includes(message)).length,
    );
  let {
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
      ...value4
    } = options,
    supportedParameters =
      modelInfo.supportedParameters ||
      providerApiType?.supportedParameters ||
      parameterGroups[_] ||
      parameterGroups.global,
    pickAllowedParametersResult = pickAllowedParameters(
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
  return await callback({
    ...value4,
    ...pickAllowedParametersResult,
    functions: sortToolDefinitions(functions),
    model: model2,
    modelInfo,
    runInBackground: options.runInBackground && modelInfo.backgroundSupported,
    messages: (({ messages: messages2, providerID, modelID }) =>
      providerID || modelID
        ? messages2.map((item) => {
            if (
              item?.role !== "assistant" ||
              !item.provider ||
              (({
                messageProviderID,
                messageModelID,
                currentProviderID,
                currentModelID,
              }) =>
                messageProviderID === CUSTOM_PROVIDER.id &&
                currentProviderID === CUSTOM_PROVIDER.id
                  ? messageModelID === currentModelID
                  : messageProviderID === currentProviderID)({
                messageProviderID: item.provider,
                messageModelID: item.model,
                currentProviderID: providerID,
                currentModelID: modelID,
              })
            )
              return item;
            let result = {
              ...item,
            };
            for (let reasoningFieldName of reasoningFieldNames)
              delete result[reasoningFieldName];
            delete result.otherOutputs;
            delete result.outputOrder;
            Array.isArray(result.content) &&
              (result.content = result.content
                .map((item2) =>
                  item2 && typeof item2 == "object"
                    ? item2.type === "thinking"
                      ? null
                      : omitKeysDeep(item2, signatureFieldNames)
                    : item2,
                )
                .filter(Boolean));
            Array.isArray(result.tool_calls) &&
              (result.tool_calls = result.tool_calls.map((tool_call) =>
                tool_call && typeof tool_call == "object"
                  ? omitKeysDeep(tool_call, signatureFieldNames)
                  : tool_call,
              ));
            delete result.otherGeminiOutputs;
            delete result.geminiOutputOrder;
            delete result.metaBlobs;
            return result;
          })
        : messages2)({
      messages: filtered2,
      providerID: providerInfo?.id || CUSTOM_PROVIDER.id,
      modelID: modelInfo?.id,
    }),
    endpoint: value2,
    headers: value3,
    proxyEnabled: useTypingMindProxy2,
    orgID: modelInfo.connectionParams?.openAIOrgID,
    parameterDefinitions: mergeByName(
      (({ providerInfo: providerInfo2, apiType }) => {
        let reasoningEffortParamPath = providerInfo2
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
      })({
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
            let value = item.value;
            item.type === "number" && (value = Number(value));
            item.type === "boolean" && (value = value.trim() === "true");
            if (item.type === "object")
              try {
                value = JSON.parse(value);
              } catch (error) {
                throw Error("Custom model body parsing error: ", error.message);
              }
            return [item.key, value];
          },
        ) || [],
      ),
    },
    customLLMDependencies,
  });
};
