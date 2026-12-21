import { k, K, et, X, Z, Q, er, en } from "../GeminiRequestAdapter.jsx";
import { ClaudeRequestAdapter_G } from "../ClaudeRequestAdapter.jsx";
import { OpenAIChatCompletionsAdapter_$, W as OpenAIChatCompletionsAdapter_W } from "../OpenAIChatCompletionsAdapter.jsx";
import { parameterGroups } from "../../ChatUtilities.jsx";
import { requestOpenAICompletion } from "../OpenAIChatCompletionsAdapter.jsx";
import { requestClaudeCompletion } from "../ClaudeRequestAdapter.jsx";
import { ProviderCatalog_D, ProviderCatalog_T } from "../../ProviderCatalog.jsx";
export const readOVERRIDEHOSTEDCOMPLETIONENDPOINT = async ({
  model: model2,
  modelInfo,
  providerInfo,
  messages,
  proxyEndpoint,
  options = {},
  customLLMDependencies = {}
}) => {
  let f,
    y = ProviderCatalog_D({
      providerInfo,
      apiType: modelInfo.apiType
    }),
    _ = modelInfo.apiType || y?.type,
    b = "claude" === _ || "bedrock-claude" === _ ? requestClaudeCompletion : "gemini" === _ ? k : "openai" === _ || "setapp" === _ ? requestOpenAICompletion : "openai-response-api" === _ ? K : null;
  if (!b) throw Error("Unsupported API Type");
  let w = window.localStorage.getItem("__OVERRIDE_HOSTED_COMPLETION_ENDPOINT__") || proxyEndpoint || modelInfo.endpoint || y?.endpoint || ("bedrock-claude" === _ ? "tm_internal_bedrock_sdk://" : "");
  if (!w) throw Error("No target API endpoint found");
  let x = modelInfo?.useTypingMindProxy && (modelInfo?.expireTypingMindProxyAt === null || Date.now() < modelInfo?.expireTypingMindProxyAt),
    v = providerInfo?.useTypingMindProxy || x,
    E = v ? et : w,
    A = Object.fromEntries([...(providerInfo?.headerRows || []), ...(modelInfo?.headerRows || [])].map(o => [o.key, o.value]).concat(v ? [["x-target-endpoint", w]] : []));
  if (messages.some(o => Array.isArray(o.content) && o.content.some(o => "image_url" === o.type || "tm_image_file" === o.type)) && !modelInfo.visionSupported) return {
    error: `The model you are using (${modelInfo.title}) doesn't support image input. Please select a different model and try again.`
  };
  let I = messages.filter(o => "clear-context" !== o.type);
  I.length !== messages.length && console.warn("Some messages have been filtered out due to invalid role.");
  let C = (f = I.filter(o => ("tool" !== o.role || !!o.tool_call_id) && (!o.tool_call_id || I.some(s => s.tool_calls && s.tool_calls.some(s => s && s.id === o.tool_call_id))))).map(o => {
    let {
      tool_calls,
      ...l
    } = o;
    if (tool_calls && tool_calls.length > 0) {
      let u = tool_calls.filter(o => o && f.some(s => s.tool_call_id === o.id));
      return u.length > 0 ? {
        ...l,
        tool_calls: u
      } : (Array.isArray(o.content) ? o.content.length > 0 : o.content?.trim()) ? l : null;
    }
    return o;
  }).filter(Boolean);
  C.length !== I.length && console.warn("Some messages have been filtered out due to having invalid format.", messages.filter(o => !C.includes(o)).length);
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
    W = modelInfo.supportedParameters || y?.supportedParameters || parameterGroups[_] || parameterGroups.global,
    z = OpenAIChatCompletionsAdapter_$({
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
      imageSize
    }, W);
  return await b({
    ...G,
    ...z,
    functions: ClaudeRequestAdapter_G(functions),
    model: model2,
    modelInfo,
    runInBackground: options.runInBackground && modelInfo.backgroundSupported,
    messages: (({
      messages: o,
      providerID,
      modelID
    }) => providerID || modelID ? o.map(o => {
      if (o?.role !== "assistant" || !o.provider || (({
        messageProviderID,
        messageModelID,
        currentProviderID,
        currentModelID
      }) => messageProviderID === ProviderCatalog_T.id && currentProviderID === ProviderCatalog_T.id ? messageModelID === currentModelID : messageProviderID === currentProviderID)({
        messageProviderID: o.provider,
        messageModelID: o.model,
        currentProviderID: providerID,
        currentModelID: modelID
      })) return o;
      let u = {
        ...o
      };
      for (let o of X) delete u[o];
      return delete u.otherOutputs, delete u.outputOrder, Array.isArray(u.content) && (u.content = u.content.map(o => o && "object" == typeof o ? "thinking" === o.type ? null : Z(o, Q) : o).filter(Boolean)), Array.isArray(u.tool_calls) && (u.tool_calls = u.tool_calls.map(o => o && "object" == typeof o ? Z(o, Q) : o)), delete u.otherGeminiOutputs, delete u.geminiOutputOrder, delete u.metaBlobs, u;
    }) : o)({
      messages: C,
      providerID: providerInfo?.id || ProviderCatalog_T.id,
      modelID: modelInfo?.id
    }),
    endpoint: E,
    headers: A,
    proxyEnabled: v,
    orgID: modelInfo.connectionParams?.openAIOrgID,
    parameterDefinitions: OpenAIChatCompletionsAdapter_W((({
      providerInfo: o,
      apiType
    }) => {
      let l = o ? null : er[apiType];
      return l ? [{
        name: "reasoningEffort",
        keyName: l,
        type: "enum",
        options: en
      }] : [];
    })({
      providerInfo,
      apiType: _
    }), y?.supportedParameters || [], modelInfo.supportedParameters || []),
    providerToolDefinitions: y?.providerToolDefinitions || [],
    thinkingOptions,
    extras: {
      ...options.extras,
      ...(modelInfo.bodyParams || {}),
      ...Object.fromEntries([...(providerInfo?.bodyRows || []), ...(modelInfo?.bodyRows || [])].map(o => {
        let value = o.value;
        if ("number" === o.type && (value = Number(value)), "boolean" === o.type && (value = "true" === value.trim()), "object" === o.type) try {
          value = JSON.parse(value);
        } catch (error) {
          throw Error("Custom model body parsing error: ", error.message);
        }
        return [o.key, value];
      }) || [])
    },
    customLLMDependencies
  });
};
