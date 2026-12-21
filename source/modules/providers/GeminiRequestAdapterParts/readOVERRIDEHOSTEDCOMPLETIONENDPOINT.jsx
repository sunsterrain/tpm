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
  let f,
    y = getProviderApiType({
      providerInfo,
      apiType: modelInfo.apiType,
    }),
    _ = modelInfo.apiType || y?.type,
    b =
      "claude" === _ || "bedrock-claude" === _
        ? requestClaudeCompletion
        : "gemini" === _
          ? requestGeminiCompletion
          : "openai" === _ || "setapp" === _
            ? requestOpenAICompletion
            : "openai-response-api" === _
              ? requestOpenAIResponsesCompletion
              : null;
  if (!b) throw Error("Unsupported API Type");
  let w =
    window.localStorage.getItem("__OVERRIDE_HOSTED_COMPLETION_ENDPOINT__") ||
    proxyEndpoint ||
    modelInfo.endpoint ||
    y?.endpoint ||
    ("bedrock-claude" === _ ? "tm_internal_bedrock_sdk://" : "");
  if (!w) throw Error("No target API endpoint found");
  let x =
      modelInfo?.useTypingMindProxy &&
      (modelInfo?.expireTypingMindProxyAt === null ||
        Date.now() < modelInfo?.expireTypingMindProxyAt),
    v = providerInfo?.useTypingMindProxy || x,
    E = v ? corsProxyPath : w,
    A = Object.fromEntries(
      [...(providerInfo?.headerRows || []), ...(modelInfo?.headerRows || [])]
        .map((o) => [o.key, o.value])
        .concat(v ? [["x-target-endpoint", w]] : []),
    );
  if (
    messages.some(
      (o) =>
        Array.isArray(o.content) &&
        o.content.some(
          (o) => "image_url" === o.type || "tm_image_file" === o.type,
        ),
    ) &&
    !modelInfo.visionSupported
  )
    return {
      error: `The model you are using (${modelInfo.title}) doesn't support image input. Please select a different model and try again.`,
    };
  let I = messages.filter((o) => "clear-context" !== o.type);
  I.length !== messages.length &&
    console.warn("Some messages have been filtered out due to invalid role.");
  let C = (f = I.filter(
    (o) =>
      ("tool" !== o.role || !!o.tool_call_id) &&
      (!o.tool_call_id ||
        I.some(
          (s) =>
            s.tool_calls &&
            s.tool_calls.some((s) => s && s.id === o.tool_call_id),
        )),
  ))
    .map((o) => {
      let { tool_calls, ...l } = o;
      if (tool_calls && tool_calls.length > 0) {
        let u = tool_calls.filter(
          (o) => o && f.some((s) => s.tool_call_id === o.id),
        );
        return u.length > 0
          ? {
              ...l,
              tool_calls: u,
            }
          : (
                Array.isArray(o.content)
                  ? o.content.length > 0
                  : o.content?.trim()
              )
            ? l
            : null;
      }
      return o;
    })
    .filter(Boolean);
  C.length !== I.length &&
    console.warn(
      "Some messages have been filtered out due to having invalid format.",
      messages.filter((o) => !C.includes(o)).length,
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
      ...G
    } = options,
    W =
      modelInfo.supportedParameters ||
      y?.supportedParameters ||
      parameterGroups[_] ||
      parameterGroups.global,
    z = pickAllowedParameters(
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
      W,
    );
  return await b({
    ...G,
    ...z,
    functions: sortToolDefinitions(functions),
    model: model2,
    modelInfo,
    runInBackground: options.runInBackground && modelInfo.backgroundSupported,
    messages: (({ messages: o, providerID, modelID }) =>
      providerID || modelID
        ? o.map((o) => {
            if (
              o?.role !== "assistant" ||
              !o.provider ||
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
                messageProviderID: o.provider,
                messageModelID: o.model,
                currentProviderID: providerID,
                currentModelID: modelID,
              })
            )
              return o;
            let u = {
              ...o,
            };
            for (let o of reasoningFieldNames) delete u[o];
            delete u.otherOutputs;
            delete u.outputOrder;
            Array.isArray(u.content) &&
              (u.content = u.content
                .map((o) =>
                  o && "object" == typeof o
                    ? "thinking" === o.type
                      ? null
                      : omitKeysDeep(o, signatureFieldNames)
                    : o,
                )
                .filter(Boolean));
            Array.isArray(u.tool_calls) &&
              (u.tool_calls = u.tool_calls.map((o) =>
                o && "object" == typeof o
                  ? omitKeysDeep(o, signatureFieldNames)
                  : o,
              ));
            delete u.otherGeminiOutputs;
            delete u.geminiOutputOrder;
            delete u.metaBlobs;
            return u;
          })
        : o)({
      messages: C,
      providerID: providerInfo?.id || CUSTOM_PROVIDER.id,
      modelID: modelInfo?.id,
    }),
    endpoint: E,
    headers: A,
    proxyEnabled: v,
    orgID: modelInfo.connectionParams?.openAIOrgID,
    parameterDefinitions: mergeByName(
      (({ providerInfo: o, apiType }) => {
        let l = o ? null : reasoningEffortParamPaths[apiType];
        return l
          ? [
              {
                name: "reasoningEffort",
                keyName: l,
                type: "enum",
                options: reasoningEffortLevels,
              },
            ]
          : [];
      })({
        providerInfo,
        apiType: _,
      }),
      y?.supportedParameters || [],
      modelInfo.supportedParameters || [],
    ),
    providerToolDefinitions: y?.providerToolDefinitions || [],
    thinkingOptions,
    extras: {
      ...options.extras,
      ...(modelInfo.bodyParams || {}),
      ...Object.fromEntries(
        [...(providerInfo?.bodyRows || []), ...(modelInfo?.bodyRows || [])].map(
          (o) => {
            let value = o.value;
            "number" === o.type && (value = Number(value));
            "boolean" === o.type && (value = "true" === value.trim());
            if ("object" === o.type)
              try {
                value = JSON.parse(value);
              } catch (error) {
                throw Error("Custom model body parsing error: ", error.message);
              }
            return [o.key, value];
          },
        ) || [],
      ),
    },
    customLLMDependencies,
  });
};
