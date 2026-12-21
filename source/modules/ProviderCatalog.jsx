import { replaceWithVariables } from "./plugins/PluginVariableInterpolation.jsx";
import { fetchUrl } from "./state/PublicNetworkAddressValidation.jsx";
import XaiModels from "./models/XaiModels.jsx";
import DeepSeekModels from "./models/DeepSeekModels.jsx";
import GroqModels from "./models/GroqModels.jsx";
import MistralModels from "./models/MistralModels.jsx";
import ZaiModels from "./models/ZaiModels.jsx";
import DeepInfraModels from "./models/DeepInfraModels.jsx";
import NovitaModels from "./models/NovitaModels.jsx";
import ChutesModels from "./models/ChutesModels.jsx";
import FireworksModels from "./models/FireworksModels.jsx";
import MiniMaxModels from "./models/MiniMaxModels.jsx";
import XiaomiModels from "./models/XiaomiModels.jsx";
import MoonshotModels from "./models/MoonshotModels.jsx";
import PerplexityModels from "./models/PerplexityModels.jsx";
import OpenRouterModels from "./models/OpenRouterModels.jsx";
import VercelGatewayModels from "./models/VercelGatewayModels.jsx";
import SakanaModels from "./models/SakanaModels.jsx";
import AlibabaCloudModels from "./models/AlibabaCloudModels.jsx";
import OllamaCloudModels from "./models/OllamaCloudModels.jsx";
import OpenCodeGoModels from "./models/OpenCodeGoModels.jsx";
import MetaModels from "./models/MetaModels.jsx";
import AmazonBedrockModels from "./models/AmazonBedrockModels.jsx";
import { isKnownProviderApiUrl } from "./state/ApplicationConstants.jsx";
import { getCorsProxyPath } from "./state/RuntimeEnvironment.jsx";
let ProviderCatalogApi;
let providerModels = OpenRouterModels.concat(
  XaiModels,
  DeepSeekModels,
  MistralModels,
  MoonshotModels,
  ZaiModels,
  GroqModels,
  PerplexityModels,
  FireworksModels,
  DeepInfraModels,
  VercelGatewayModels,
  ChutesModels,
  AlibabaCloudModels,
  OllamaCloudModels,
  OpenCodeGoModels,
  MiniMaxModels,
  XiaomiModels,
  NovitaModels,
  SakanaModels,
  MetaModels,
  AmazonBedrockModels,
);
import { createBuiltInModels } from "./ProviderCatalogParts/builtInModels.jsx";
let builtInModels = createBuiltInModels();
let MODEL_CATALOG = [
  "gpt-6.2-astra",
  "gpt-6.2-sol",
  "gpt-6-astra-pro",
  "gpt-6-astra",
  "gpt-6.1-sol-pro",
  "gpt-6.1-sol",
  "gpt-6.1-terra",
  "gpt-6-sol",
  "gpt-6-luna",
  "gpt-5.6-sol",
  "gpt-5.6-sol-fast",
  "gpt-5.6-terra",
  "gpt-5.6-luna",
  "gpt-5.5-pro",
  "gpt-5.5",
  "gpt-5.4-pro-2026-03-05",
  "gpt-5.4-2026-03-05",
  "gpt-5.4-mini",
  "gpt-5.4-nano",
  "gpt-5.3-chat-latest",
  "gpt-5.3-codex",
  "gpt-5.2-codex",
  "gpt-5.2",
  "gpt-5.2-chat-latest",
  "gpt-5.2-pro",
  "gpt-5.1-codex-max",
  "gpt-5.1-chat-latest",
  "gpt-5.1",
  "gpt-5.1-codex",
  "gpt-5-pro",
  "gpt-5-codex",
  "gpt-5",
  "gpt-5-mini",
  "gpt-5-nano",
  "gpt-5-chat-latest",
  "o3-pro",
  "codex-mini-latest",
  "o1-pro",
  "o3",
  "o4-mini",
  "gpt-4.1",
  "gpt-4.1-mini",
  "gpt-4.1-nano",
  "gpt-4o-search-preview",
  "gpt-4o-mini-search-preview",
  "gpt-4.5-preview",
  "o3-mini",
  "o1",
  "o1-preview",
  "o1-mini",
  "chatgpt-4o-latest",
  "gpt-4o-2024-05-13",
  "gpt-4o-2024-08-06",
  "gpt-4o-2024-11-20",
  "gpt-4o-mini",
  "gpt-4o",
  "gpt-4",
  "gpt-4-turbo",
  "gpt-4-1106-preview",
  "gpt-4-0125-preview",
  "gpt-4-turbo-preview",
  "gemini-4-neon",
  "gemini-4-hydrogen",
  "gemini-4-carbon",
  "gemini-4-argon",
  "gemini-nano-banana-2.1",
  "gemini-3.8-flash",
  "gemini-3.7-flash",
  "gemini-3.6-flash",
  "gemini-3.5-flash-lite",
  "gemini-3.5-flash",
  "gemini-3.1-flash-lite",
  "gemini-3.1-flash-lite-image",
  "gemini-3.1-flash-lite-preview",
  "gemini-3.1-pro-preview",
  "gemini-3.1-flash-image",
  "gemini-3.1-flash-image-preview",
  "gemini-3-flash-preview",
  "gemini-3-pro-image",
  "gemini-3-pro-image-preview",
  "gemini-3-pro-preview",
  "gemma-4-31b-it",
  "gemma-4-26b-a4b-it",
  "gemini-2.5-flash-image-preview",
  "gemini-2.0-flash",
  "gemini-2.0-flash-lite-preview",
  "gemini-2.0-flash-lite",
  "gemini-2.0-pro-exp-02-05",
  "gemini-exp-1114",
  "gemini-exp-1121",
  "gemini-exp-1206",
  "gemini-2.0-flash-exp",
  "gemini-2.0-flash-thinking-exp",
  "gemini-2.5-flash-preview-04-17",
  "gemini-2.5-flash-preview-05-20",
  "gemini-2.5-flash",
  "gemini-2.5-flash-preview-09-2025",
  "gemini-2.5-flash-lite-preview-06-17",
  "gemini-2.5-flash-lite-preview-09-2025",
  "gemini-2.5-pro-preview-03-25",
  "gemini-2.5-pro-preview-05-06",
  "gemini-2.5-pro-preview-06-05",
  "gemini-2.5-pro",
  "gemini-2.5-pro-exp-03-25",
  "gemini-1.5-pro-002",
  "gemini-1.5-flash-002",
  "gemini-1.5-flash-8b-exp-0924",
  "gemini-1.5-flash-exp-0827",
  "gemini-1.5-flash-8b-exp-0827",
  "gemini-1.5-pro-exp-0827",
  "gemini-1.5-pro-exp-0801",
  "gemini-1.5-pro",
  "gemini-1.5-flash-latest",
  "gemini-ultra",
  "gemini-pro",
  "gpt-3.5-turbo",
  "gpt-3.5-turbo-16k",
  "gpt-3.5-turbo-1106",
  "gpt-3.5-turbo-0125",
  "claude-fable-5-2",
  "claude-opus-5-5",
  "claude-fable-5-1",
  "claude-opus-5",
  "claude-fable-5",
  "claude-opus-4-8",
  "claude-sonnet-5-5",
  "claude-sonnet-5",
  "claude-opus-4-7",
  "claude-sonnet-4-6",
  "claude-sonnet-4-6-1m",
  "claude-opus-4-6",
  "claude-opus-4-6-1m",
  "claude-opus-4-5-20251101",
  "claude-haiku-5-5",
  "claude-haiku-4-5-20251001",
  "claude-sonnet-4-5",
  "claude-sonnet-4-5-1m",
  "claude-opus-4-1",
  "claude-sonnet-4-0",
  "claude-sonnet-4-0-1m",
  "claude-opus-4-0",
  "claude-3-7-sonnet-latest",
  "claude-3-5-sonnet-20241022",
  "claude-3-5-sonnet-20240620",
  "claude-3-opus-20240229",
  "claude-3-sonnet-20240229",
  "claude-3-haiku-20240307",
  "claude-3-5-haiku-20241022",
  ...providerModels.map((providerModel) => providerModel.id),
]
  .map((item) => builtInModels[item])
  .filter(Boolean);
let callback = (value) =>
  String(value || "")
    .toLowerCase()
    .trim()
    .replace(/^.*anthropic[./]/, "")
    .replace(/-v\d+(:\d+)?$/, "")
    .replace(/@\d{8}$/, "")
    .replace(/\./g, "-")
    .replace(/-\d{8}$/, "");
let total = MODEL_CATALOG.filter(
  (item) =>
    "anthropic" === item.providerID &&
    "claude" === item.apiType &&
    item.maxOutputTokens,
).reduce((accumulator, item) => {
  let callbackResult = callback(item.modelID);
  accumulator.has(callbackResult) ||
    accumulator.set(callbackResult, item.maxOutputTokens);
  return accumulator;
}, new Map());
import { createProviders } from "./ProviderCatalogParts/providers.jsx";
let providers = createProviders();
providers.map(({ useTypingMindProxy, ...rest }) => ({
  ...rest,
  settingDefinitions: (rest.settingDefinitions || []).filter(
    (item) => "useTypingMindProxy" !== item.name,
  ),
}));
import "./ProviderCatalogParts/calculateTokenCost.jsx";
import { createModelPricing } from "./ProviderCatalogParts/modelPricing.jsx";
let modelPricing = createModelPricing();
let splitProviderSettings = (value) => {
  let settingDefinitions = value?.settingDefinitions || [];
  return {
    optionalSettings: settingDefinitions.filter(
      (settingDefinition) =>
        !settingDefinition.required || settingDefinition.defaultValue,
    ),
    requiredSettings: settingDefinitions.filter(
      (settingDefinition) =>
        settingDefinition.required && !settingDefinition.defaultValue,
    ),
  };
};
let callback2 = (text) => ("string" == typeof text ? text.trim() : text);
async function callback3(providerInfoWithSettings) {
  let fetchResult;
  if (!providerInfoWithSettings.testAPIKeyEndpoint)
    throw Error("No test endpoint defined for this provider");
  let origin = new URL(providerInfoWithSettings.testAPIKeyEndpoint).origin;
  if (
    null != origin &&
    (providerInfoWithSettings?.apiTypes || []).some((item) => {
      try {
        return item?.endpoint && new URL(item.endpoint).origin !== origin;
      } catch {
        return false;
      }
    })
  )
    return true;
  let total2 = providerInfoWithSettings?.headerRows?.reduce(
    (accumulator, item) => {
      accumulator[item.key] = item.value;
      return accumulator;
    },
    {},
  );
  try {
    fetchResult = await fetchUrl(providerInfoWithSettings.testAPIKeyEndpoint, {
      method: "GET",
      headers: total2,
    });
  } catch (error) {
    if (!isKnownProviderApiUrl(providerInfoWithSettings.testAPIKeyEndpoint))
      throw error;
    let corsProxyPath = getCorsProxyPath();
    fetchResult = await fetch(corsProxyPath, {
      method: "GET",
      headers: {
        ...total2,
        "x-target-endpoint": providerInfoWithSettings.testAPIKeyEndpoint,
      },
    });
  }
  if (404 === fetchResult.status)
    throw Error("API key test endpoint not found");
  return 200 === fetchResult.status;
}
async function handleProviderInfoWithSettingsTestModel({
  providerInfoWithSettings,
  testModel,
}) {
  if (
    !providerInfoWithSettings?.testAPIKeyEndpoint &&
    !providerInfoWithSettings?.testModelID
  )
    throw Error("No test method defined for this provider");
  if (providerInfoWithSettings?.testAPIKeyEndpoint)
    try {
      if (await callback3(providerInfoWithSettings)) return true;
      throw Error("Invalid API key or the API key has been revoked.");
    } catch (error) {
      if (!providerInfoWithSettings?.testModelID || !testModel) throw error;
    }
  await testModel({
    modelID: providerInfoWithSettings.testModelID,
  });
  return true;
}
const CUSTOM_PROVIDER = {
  id: "custom",
  title: "Others",
  iconURL: "/assets/providers/others.svg",
  system: true,
  apiTypes: [
    {
      type: "openai",
    },
    {
      type: "claude",
    },
    {
      type: "gemini",
    },
    {
      type: "openai-response-api",
    },
  ],
};
const SETAPP_HOSTED_MODELS = [
  {
    id: "setapp-gpt-5.5",
    providerID: "setapp",
    title: "Setapp GPT-5.5",
    source: "OpenAI via Setapp",
    apiType: "setapp",
    endpoint: "/api/hosted/setapp_proxy",
    modelID: "openai/gpt-5.5",
    useProxy: false,
    headerRows: [],
    details: "A new class of intelligence for coding and professional work.",
    contextLength: 105e4,
    pluginSupported: true,
    visionSupported: true,
    pdfSupported: true,
    systemMessageSupported: true,
    userIdentitySupported: true,
    hasStreamUsageReport: true,
    streamOutputSupported: true,
    promptCachingSupported: true,
    reasoningSupported: true,
    supportedParameters: [
      "maxTokens",
      "contextLimit",
      {
        name: "reasoningEffort",
        keyName: "reasoning_effort",
        type: "enum",
        options: ["none", "low", "medium", "high", "xhigh"],
      },
    ],
    releaseDate: "2026-04-24",
    knowledgeCutoffDate: "2025-12-01",
    thinkingSupported: true,
  },
  {
    id: "setapp-gpt-5.4",
    providerID: "setapp",
    title: "Setapp GPT-5.4",
    source: "OpenAI via Setapp",
    apiType: "setapp",
    endpoint: "/api/hosted/setapp_proxy",
    modelID: "openai/gpt-5.4",
    useProxy: false,
    headerRows: [],
    details: "OpenAI's frontier model for complex professional work.",
    contextLength: 105e4,
    pluginSupported: true,
    visionSupported: true,
    pdfSupported: true,
    systemMessageSupported: true,
    userIdentitySupported: true,
    hasStreamUsageReport: true,
    streamOutputSupported: true,
    promptCachingSupported: true,
    reasoningSupported: true,
    supportedParameters: [
      "maxTokens",
      "contextLimit",
      {
        name: "reasoningEffort",
        keyName: "reasoning_effort",
        type: "enum",
        options: ["none", "low", "medium", "high", "xhigh"],
      },
    ],
    releaseDate: "2026-03-05",
    knowledgeCutoffDate: "2025-08-31",
    thinkingSupported: true,
  },
  {
    id: "setapp-gpt-5.4-mini",
    providerID: "setapp",
    title: "Setapp GPT-5.4 Mini",
    source: "OpenAI via Setapp",
    apiType: "setapp",
    endpoint: "/api/hosted/setapp_proxy",
    modelID: "openai/gpt-5.4-mini",
    useProxy: false,
    headerRows: [],
    details:
      "The faster, more efficient version of GPT-5.4 designed for coding, computer use, and subagents.",
    contextLength: 4e5,
    pluginSupported: true,
    visionSupported: true,
    pdfSupported: true,
    systemMessageSupported: true,
    userIdentitySupported: true,
    hasStreamUsageReport: true,
    streamOutputSupported: true,
    promptCachingSupported: true,
    reasoningSupported: true,
    supportedParameters: [
      "maxTokens",
      "contextLimit",
      {
        name: "reasoningEffort",
        keyName: "reasoning_effort",
        type: "enum",
        options: ["none", "low", "medium", "high", "xhigh"],
      },
    ],
    releaseDate: "2026-03-17",
    knowledgeCutoffDate: "2025-08-31",
    thinkingSupported: true,
  },
  {
    id: "setapp-gpt-5.2",
    providerID: "setapp",
    title: "Setapp GPT-5.2",
    source: "OpenAI via Setapp",
    apiType: "setapp",
    endpoint: "/api/hosted/setapp_proxy",
    modelID: "openai/gpt-5.2",
    useProxy: false,
    headerRows: [],
    details:
      "OpenAI's flagship model for coding and agentic tasks across industries. Note: This model always includes a thinking step, which uses additional thinking tokens.",
    contextLength: 4e5,
    pluginSupported: true,
    visionSupported: true,
    pdfSupported: true,
    systemMessageSupported: true,
    userIdentitySupported: true,
    hasStreamUsageReport: true,
    streamOutputSupported: true,
    promptCachingSupported: true,
    reasoningSupported: true,
    supportedParameters: [
      "maxTokens",
      "contextLimit",
      {
        name: "reasoningEffort",
        keyName: "reasoning_effort",
        type: "enum",
        options: ["none", "low", "medium", "high", "xhigh"],
      },
    ],
    releaseDate: "2025-12-11",
    knowledgeCutoffDate: "2025-08-31",
    thinkingSupported: true,
  },
  {
    id: "setapp-gpt-5.2-chat-latest",
    providerID: "setapp",
    title: "Setapp GPT-5.2 Chat",
    source: "OpenAI via Setapp",
    apiType: "setapp",
    endpoint: "/api/hosted/setapp_proxy",
    modelID: "openai/gpt-5.2-chat-latest",
    useProxy: false,
    headerRows: [],
    details:
      "GPT-5.2 Chat points to the GPT-5.2 snapshot currently used in ChatGPT. Note: This model always includes a thinking step, which uses additional thinking tokens.",
    contextLength: 128e3,
    pluginSupported: true,
    visionSupported: true,
    pdfSupported: true,
    systemMessageSupported: true,
    userIdentitySupported: true,
    hasStreamUsageReport: true,
    streamOutputSupported: true,
    promptCachingSupported: true,
    reasoningSupported: true,
    supportedParameters: ["maxTokens", "contextLimit"],
    releaseDate: "2025-12-11",
    knowledgeCutoffDate: "2025-08-31",
    thinkingSupported: true,
    deprecated: true,
  },
  {
    id: "setapp-gpt-5.2-pro",
    providerID: "setapp",
    title: "Setapp GPT-5.2 Pro",
    source: "OpenAI via Setapp",
    apiType: "setapp",
    endpoint: "/api/hosted/setapp_proxy",
    modelID: "openai/gpt-5.2-pro",
    useProxy: false,
    headerRows: [],
    details:
      "A version of GPT-5.2 that produces smarter and more precise responses.",
    contextLength: 4e5,
    pluginSupported: true,
    visionSupported: true,
    pdfSupported: true,
    systemMessageSupported: true,
    userIdentitySupported: true,
    hasStreamUsageReport: true,
    streamOutputSupported: true,
    promptCachingSupported: true,
    reasoningSupported: true,
    supportedParameters: [
      "maxTokens",
      "contextLimit",
      {
        name: "reasoningEffort",
        keyName: "reasoning_effort",
        type: "enum",
        options: ["medium", "high", "xhigh"],
      },
    ],
    releaseDate: "2025-12-11",
    knowledgeCutoffDate: "2025-08-31",
    thinkingSupported: true,
  },
  {
    id: "setapp-gpt-5.1",
    providerID: "setapp",
    title: "Setapp GPT-5.1",
    source: "OpenAI via Setapp",
    apiType: "setapp",
    endpoint: "/api/hosted/setapp_proxy",
    modelID: "openai/gpt-5.1",
    useProxy: false,
    headerRows: [],
    details:
      "OpenAI's flagship model for coding, reasoning, and agentic tasks across domains. Note: This model always includes a thinking step, which uses additional thinking tokens.",
    contextLength: 4e5,
    pluginSupported: true,
    visionSupported: true,
    pdfSupported: true,
    systemMessageSupported: true,
    userIdentitySupported: true,
    hasStreamUsageReport: true,
    streamOutputSupported: true,
    promptCachingSupported: true,
    reasoningSupported: true,
    supportedParameters: ["maxTokens", "contextLimit", "reasoningEffort"],
    releaseDate: "2025-11-13",
    knowledgeCutoffDate: "2024-09-30",
    thinkingSupported: true,
  },
  {
    id: "setapp-gpt-5.1-codex",
    providerID: "setapp",
    title: "Setapp GPT-5.1 Codex",
    source: "OpenAI via Setapp",
    apiType: "setapp",
    endpoint: "/api/hosted/setapp_proxy",
    modelID: "openai/gpt-5.1-codex",
    useProxy: false,
    headerRows: [],
    details:
      "A version of GPT-5.1 optimized for agentic coding tasks in Codex or similar environments.",
    contextLength: 4e5,
    pluginSupported: true,
    visionSupported: true,
    pdfSupported: true,
    systemMessageSupported: true,
    userIdentitySupported: true,
    hasStreamUsageReport: true,
    streamOutputSupported: true,
    promptCachingSupported: true,
    reasoningSupported: true,
    supportedParameters: ["maxTokens", "contextLimit", "reasoningEffort"],
    releaseDate: "2025-11-13",
    knowledgeCutoffDate: "2024-09-30",
    thinkingSupported: true,
    deprecated: true,
  },
  {
    id: "setapp-gpt-5.1-chat-latest",
    providerID: "setapp",
    title: "Setapp GPT-5.1 Chat",
    source: "OpenAI via Setapp",
    apiType: "setapp",
    endpoint: "/api/hosted/setapp_proxy",
    modelID: "openai/gpt-5.1-chat-latest",
    useProxy: false,
    headerRows: [],
    details:
      "GPT-5.1 Chat points to the GPT-5.1 snapshot currently used in ChatGPT. Note: This model always includes a thinking step, which uses additional thinking tokens.",
    contextLength: 128e3,
    pluginSupported: true,
    visionSupported: true,
    pdfSupported: true,
    systemMessageSupported: true,
    userIdentitySupported: true,
    hasStreamUsageReport: true,
    streamOutputSupported: true,
    promptCachingSupported: true,
    reasoningSupported: true,
    supportedParameters: ["maxTokens", "contextLimit"],
    releaseDate: "2025-11-13",
    knowledgeCutoffDate: "2024-09-30",
    thinkingSupported: true,
    deprecated: true,
  },
  {
    id: "setapp-gpt-5",
    providerID: "setapp",
    title: "Setapp GPT-5",
    source: "OpenAI via Setapp",
    apiType: "setapp",
    endpoint: "/api/hosted/setapp_proxy",
    modelID: "openai/gpt-5",
    useProxy: false,
    headerRows: [],
    details:
      "OpenAI's flagship model for coding, reasoning, and agentic tasks across domains. Note: This model always includes a thinking step, which uses additional thinking tokens.",
    contextLength: 4e5,
    pluginSupported: true,
    visionSupported: true,
    pdfSupported: true,
    systemMessageSupported: true,
    userIdentitySupported: true,
    hasStreamUsageReport: true,
    streamOutputSupported: true,
    promptCachingSupported: true,
    reasoningSupported: true,
    supportedParameters: ["maxTokens", "contextLimit", "reasoningEffort"],
    releaseDate: "2025-08-07",
    knowledgeCutoffDate: "2024-09-30",
    thinkingSupported: true,
  },
  {
    id: "setapp-gpt-5-chat-latest",
    providerID: "setapp",
    title: "Setapp GPT-5 Chat",
    source: "OpenAI via Setapp",
    apiType: "setapp",
    endpoint: "/api/hosted/setapp_proxy",
    modelID: "openai/gpt-5-chat-latest",
    useProxy: false,
    headerRows: [],
    details:
      "GPT-5 Chat points to the GPT-5 snapshot currently used in ChatGPT. Note: This model always includes a thinking step, which uses additional thinking tokens.",
    contextLength: 128e3,
    pluginSupported: true,
    visionSupported: true,
    pdfSupported: true,
    systemMessageSupported: true,
    userIdentitySupported: true,
    hasStreamUsageReport: true,
    streamOutputSupported: true,
    promptCachingSupported: true,
    reasoningSupported: true,
    supportedParameters: ["temperature", "topP", "maxTokens", "contextLimit"],
    releaseDate: "2025-08-07",
    knowledgeCutoffDate: "2024-09-30",
    thinkingSupported: true,
    deprecated: true,
  },
  {
    id: "setapp-gpt-5-mini",
    providerID: "setapp",
    title: "Setapp GPT-5 Mini",
    source: "OpenAI via Setapp",
    apiType: "setapp",
    endpoint: "/api/hosted/setapp_proxy",
    modelID: "openai/gpt-5-mini",
    useProxy: false,
    headerRows: [],
    details:
      "The faster, more cost-efficient version of GPT-5. It's great for well-defined tasks and precise prompts. Note: This model always includes a thinking step, which uses additional thinking tokens.",
    contextLength: 4e5,
    pluginSupported: true,
    visionSupported: true,
    pdfSupported: true,
    systemMessageSupported: true,
    userIdentitySupported: true,
    hasStreamUsageReport: true,
    streamOutputSupported: true,
    promptCachingSupported: true,
    reasoningSupported: true,
    supportedParameters: ["maxTokens", "contextLimit", "reasoningEffort"],
    releaseDate: "2025-08-07",
    knowledgeCutoffDate: "2024-05-31",
    thinkingSupported: true,
  },
  {
    id: "setapp-gpt-5-nano",
    providerID: "setapp",
    title: "Setapp GPT-5 Nano",
    source: "OpenAI via Setapp",
    apiType: "setapp",
    endpoint: "/api/hosted/setapp_proxy",
    modelID: "openai/gpt-5-nano",
    useProxy: false,
    headerRows: [],
    details:
      "The fastest, cheapest version of GPT-5. It's great for summarization and classification tasks. Note: This model always includes a thinking step, which uses additional thinking tokens.",
    contextLength: 4e5,
    pluginSupported: true,
    visionSupported: true,
    pdfSupported: true,
    systemMessageSupported: true,
    userIdentitySupported: true,
    hasStreamUsageReport: true,
    streamOutputSupported: true,
    promptCachingSupported: true,
    reasoningSupported: true,
    supportedParameters: ["maxTokens", "contextLimit", "reasoningEffort"],
    releaseDate: "2025-08-07",
    knowledgeCutoffDate: "2024-05-31",
    thinkingSupported: true,
  },
  {
    id: "setapp-gpt-4.1",
    providerID: "setapp",
    title: "Setapp GPT-4.1",
    source: "OpenAI via Setapp",
    apiType: "setapp",
    endpoint: "/api/hosted/setapp_proxy",
    modelID: "openai/gpt-4.1",
    useProxy: false,
    headerRows: [],
    details: "Flagship GPT model for complex tasks",
    contextLength: 1047576,
    pluginSupported: true,
    visionSupported: true,
    pdfSupported: true,
    userIdentitySupported: true,
    hasStreamUsageReport: true,
    promptCachingSupported: true,
    releaseDate: "2025-04-14",
    knowledgeCutoffDate: "2024-06-01",
  },
  {
    id: "setapp-gpt-4.1-mini",
    providerID: "setapp",
    title: "Setapp GPT-4.1 Mini",
    source: "OpenAI via Setapp",
    apiType: "setapp",
    endpoint: "/api/hosted/setapp_proxy",
    modelID: "openai/gpt-4.1-mini",
    useProxy: false,
    headerRows: [],
    details: "Balanced for intelligence, speed, and cost",
    contextLength: 1047576,
    pluginSupported: true,
    visionSupported: true,
    pdfSupported: true,
    userIdentitySupported: true,
    hasStreamUsageReport: true,
    promptCachingSupported: true,
    releaseDate: "2025-04-14",
    knowledgeCutoffDate: "2024-06-01",
  },
  {
    id: "setapp-o4-mini",
    providerID: "setapp",
    title: "Setapp O4 Mini",
    source: "OpenAI via Setapp",
    apiType: "setapp",
    endpoint: "/api/hosted/setapp_proxy",
    modelID: "openai/o4-mini",
    useProxy: false,
    headerRows: [],
    details:
      "A faster, more affordable reasoning model with exceptionally efficient performance in coding and visual tasks. Note: This model always includes a thinking step, which uses additional thinking tokens.",
    contextLength: 128e3,
    pluginSupported: true,
    visionSupported: true,
    pdfSupported: true,
    systemMessageSupported: true,
    userIdentitySupported: true,
    hasStreamUsageReport: true,
    streamOutputSupported: true,
    promptCachingSupported: true,
    reasoningSupported: true,
    supportedParameters: ["maxTokens", "contextLimit", "reasoningEffort"],
    releaseDate: "2025-04-16",
    knowledgeCutoffDate: "2024-06-01",
    thinkingSupported: true,
    deprecated: true,
  },
  {
    id: "setapp-o3",
    providerID: "setapp",
    title: "Setapp O3",
    source: "OpenAI via Setapp",
    apiType: "setapp",
    endpoint: "/api/hosted/setapp_proxy",
    modelID: "openai/o3",
    useProxy: false,
    headerRows: [],
    details:
      "A powerful model for math, science, coding, and visual reasoning, excelling in technical writing and multi-step analytical problems. Note: This model always includes a thinking step, which uses additional thinking tokens.",
    contextLength: 2e5,
    pluginSupported: true,
    visionSupported: true,
    pdfSupported: true,
    systemMessageSupported: true,
    userIdentitySupported: true,
    hasStreamUsageReport: true,
    streamOutputSupported: true,
    promptCachingSupported: true,
    reasoningSupported: true,
    supportedParameters: ["maxTokens", "contextLimit", "reasoningEffort"],
    thinkingSupported: true,
  },
  {
    id: "setapp-o3-mini",
    providerID: "setapp",
    title: "Setapp O3 Mini",
    source: "OpenAI via Setapp",
    apiType: "setapp",
    endpoint: "/api/hosted/setapp_proxy",
    modelID: "openai/o3-mini",
    useProxy: false,
    headerRows: [],
    details:
      "The new cost-efficient reasoning model that's optimized for coding, math, and science. Note: This model always includes a thinking step, which uses additional thinking tokens.",
    contextLength: 2e5,
    pluginSupported: true,
    visionSupported: false,
    systemMessageSupported: true,
    userIdentitySupported: true,
    hasStreamUsageReport: false,
    streamOutputSupported: true,
    promptCachingSupported: true,
    reasoningSupported: true,
    supportedParameters: ["maxTokens", "contextLimit", "reasoningEffort"],
    releaseDate: "2025-01-31",
    knowledgeCutoffDate: "2023-10-01",
    thinkingSupported: true,
    deprecated: true,
  },
  {
    id: "setapp-gpt-4o-mini",
    providerID: "setapp",
    title: "Setapp GPT-4o Mini",
    source: "OpenAI via Setapp",
    apiType: "setapp",
    modelID: "openai/gpt-4o-mini",
    useProxy: false,
    headerRows: [],
    details:
      "OpenAI's most cost-efficient small model that’s smarter and cheaper than GPT-3.5 Turbo, and has vision capabilities.",
    contextLength: 128e3,
    pluginSupported: true,
    visionSupported: true,
  },
  {
    id: "setapp-gpt-4o",
    providerID: "setapp",
    title: "Setapp GPT-4o",
    source: "OpenAI via Setapp",
    apiType: "setapp",
    modelID: "openai/gpt-4o",
    useProxy: false,
    headerRows: [],
    details:
      "OpenAI's new flagship model that can reason across audio, vision, and text in real time.",
    contextLength: 128e3,
    pluginSupported: true,
    visionSupported: true,
  },
  {
    id: "setapp-gpt-4-turbo",
    providerID: "setapp",
    title: "Setapp GPT-4 Turbo",
    source: "OpenAI via Setapp",
    apiType: "setapp",
    modelID: "openai/gpt-4-turbo",
    useProxy: false,
    headerRows: [],
    details:
      "A free version of OpenAI's GPT-4 Turbo (latest update) provided by Setapp.",
    contextLength: 128e3,
    pluginSupported: true,
    visionSupported: true,
    deprecated: true,
  },
  {
    id: "setapp-gpt-4",
    providerID: "setapp",
    title: "Setapp GPT-4",
    source: "OpenAI via Setapp",
    apiType: "setapp",
    modelID: "openai/gpt-4",
    useProxy: false,
    headerRows: [],
    details: "A free version of OpenAI's GPT-4 provided by Setapp.",
    contextLength: 8192,
    pluginSupported: true,
    deprecated: true,
  },
  {
    id: "setapp-gpt-4-turbo-preview",
    providerID: "setapp",
    title: "Setapp GPT-4 Turbo Preview",
    source: "OpenAI via Setapp",
    apiType: "setapp",
    modelID: "openai/gpt-4-turbo-preview",
    useProxy: false,
    headerRows: [],
    details:
      "A free version of OpenAI's GPT-4 Turbo Preview provided by Setapp.",
    contextLength: 128e3,
    pluginSupported: true,
    deprecated: true,
  },
  {
    id: "setapp-gpt-4-vision-preview",
    providerID: "setapp",
    title: "Setapp GPT-4 Vision",
    source: "OpenAI via Setapp",
    apiType: "setapp",
    modelID: "openai/gpt-4-vision-preview",
    useProxy: false,
    bodyParams: {
      max_tokens: 1e3,
    },
    headerRows: [],
    details:
      "A free version of OpenAI's GPT-4 Vision (latest update) provided by Setapp.",
    contextLength: 128e3,
    pluginSupported: false,
    visionSupported: true,
    deprecated: true,
  },
  {
    id: "setapp-gpt-4-1106-preview",
    providerID: "setapp",
    new: false,
    old: true,
    title: "Setapp GPT-4 Turbo (1106)",
    source: "OpenAI via Setapp",
    apiType: "setapp",
    modelID: "openai/gpt-4-1106-preview",
    useProxy: false,
    headerRows: [],
    details: "A free version of OpenAI's GPT-4 Turbo provided by Setapp.",
    contextLength: 128e3,
    pluginSupported: true,
    deprecated: true,
  },
  {
    id: "setapp-gpt-3.5-turbo-0125",
    providerID: "setapp",
    new: false,
    old: true,
    title: "Setapp GPT-3.5 (1125)",
    source: "OpenAI via Setapp",
    apiType: "setapp",
    modelID: "openai/gpt-3.5-turbo-0125",
    useProxy: false,
    headerRows: [],
    details: "A free version of OpenAI's GPT-3.5 provided by Setapp.",
    contextLength: 16384,
    pluginSupported: true,
    deprecated: true,
  },
  {
    id: "setapp-gpt-3.5-turbo",
    providerID: "setapp",
    title: "Setapp GPT-3.5",
    source: "OpenAI via Setapp",
    apiType: "setapp",
    modelID: "openai/gpt-3.5-turbo",
    useProxy: false,
    headerRows: [],
    details: "A free version of OpenAI's GPT-3.5 provided by Setapp.",
    contextLength: 16384,
    pluginSupported: true,
    deprecated: true,
  },
  {
    id: "setapp-gpt-3.5-turbo-16k",
    providerID: "setapp",
    title: "Setapp GPT-3.5 16K",
    source: "OpenAI via Setapp",
    apiType: "setapp",
    modelID: "openai/gpt-3.5-turbo-16k",
    useProxy: false,
    headerRows: [],
    details: "A free version of OpenAI's GPT-3.5 provided by Setapp.",
    contextLength: 16384,
    pluginSupported: false,
    deprecated: true,
  },
];
const SETAPP_PROVIDER = {
  id: "setapp",
  title: "OpenAI via Setapp",
  iconURL: "/assets/providers/setapp.svg",
  apiTypes: [
    {
      type: "setapp",
      endpoint: "/api/hosted/setapp_proxy",
    },
  ],
  settingDefinitions: [],
  headerRows: [],
  modelIcon: "setapp",
};
const findProviderInfo = (value) => total.get(callback(value)) || null;
const getProvidedRequiredSettings = ({ provider, draftSettings }) =>
  splitProviderSettings(provider).requiredSettings.filter(
    (requiredSetting) =>
      Object.prototype.hasOwnProperty.call(
        draftSettings || {},
        requiredSetting.name,
      ) && !callback2(draftSettings[requiredSetting.name]),
  );
const getProviderApiType = ({ providerInfo, apiType }) =>
  apiType
    ? providerInfo?.apiTypes?.find((item) => item.type === apiType)
    : providerInfo?.apiTypes?.[0];
const normalizeDraftSettings = ({ provider, draftSettings }) =>
  Object.fromEntries(
    Object.entries(draftSettings || {})
      .map(([value, text]) => [value, callback2(text)])
      .filter(([value, value2]) => {
        let found = provider?.settingDefinitions?.find(
          (item) => item.name === value,
        );
        return found?.type !== "password" || !!value2;
      }),
  );
const maskSecret = (value) => {
  let StringResult = String(value || "");
  return StringResult.length <= 3
    ? StringResult
    : `${"*".repeat(Math.min(StringResult.length - 3, 20))}${StringResult.slice(-3)}`;
};
const getDefaultProviderSettings = ({
  settingDefinitions = [],
  settingsValues = {},
}) => {
  let value = Object.fromEntries(
    settingDefinitions
      .filter((settingDefinition) => "defaultValue" in settingDefinition)
      .filter((item) => {
        let text = settingsValues[item.name];
        return (
          void 0 == text || ("string" == typeof text && "" === text.trim())
        );
      })
      .map((item) => [item.name, item.defaultValue]),
  );
  return {
    ...settingsValues,
    ...value,
  };
};
const resolveProviderEndpoints = ({ providerInfo, settingValues }) => {
  if (!providerInfo) return null;
  let mapped = providerInfo.apiTypes?.map((apiType) => ({
    ...apiType,
    endpoint: apiType.endpoint
      ? replaceWithVariables(apiType.endpoint, settingValues)
      : apiType.endpoint,
  }));
  return {
    ...providerInfo,
    apiTypes: mapped,
    ...(void 0 !== providerInfo.useTypingMindProxy
      ? {
          useTypingMindProxy:
            "true" ===
            replaceWithVariables(
              String(providerInfo.useTypingMindProxy),
              settingValues,
            )
              .trim()
              .toLowerCase(),
        }
      : {}),
    testAPIKeyEndpoint: providerInfo.testAPIKeyEndpoint
      ? replaceWithVariables(providerInfo.testAPIKeyEndpoint, settingValues)
      : null,
    headerRows: providerInfo.headerRows
      ?.map((headerRow) => {
        let replaceWithVariablesResult = replaceWithVariables(
          headerRow.value,
          settingValues,
        );
        return replaceWithVariablesResult || headerRow.required
          ? {
              ...headerRow,
              value: replaceWithVariablesResult,
            }
          : null;
      })
      .filter(Boolean),
    bodyRows: providerInfo.bodyRows
      ?.map((bodyRow) => {
        let flag =
          "string" == typeof bodyRow.value
            ? replaceWithVariables(bodyRow.value, settingValues)
            : bodyRow.value;
        return "boolean" == typeof flag || flag || bodyRow.required
          ? {
              ...bodyRow,
              value: flag,
            }
          : null;
      })
      .filter(Boolean),
  };
};
ProviderCatalogApi = {
  Q: MODEL_CATALOG,
  f: providers,
  x: builtInModels,
  O: modelPricing,
  T: CUSTOM_PROVIDER,
  M: SETAPP_HOSTED_MODELS,
  R: SETAPP_PROVIDER,
  P: findProviderInfo,
  y: getProvidedRequiredSettings,
  D: getProviderApiType,
  b: splitProviderSettings,
  Z: normalizeDraftSettings,
  C: maskSecret,
  N: getDefaultProviderSettings,
  e: resolveProviderEndpoints,
  h: handleProviderInfoWithSettingsTestModel,
};
export { ProviderCatalogApi };
export { providerModels, MODEL_CATALOG as R };
export {
  builtInModels,
  modelPricing,
  CUSTOM_PROVIDER,
  resolveProviderEndpoints,
  getDefaultProviderSettings,
  handleProviderInfoWithSettingsTestModel,
  MODEL_CATALOG,
  getProviderApiType,
  splitProviderSettings,
  maskSecret,
  normalizeDraftSettings,
  getProvidedRequiredSettings,
  SETAPP_HOSTED_MODELS,
  providers,
  SETAPP_PROVIDER,
  findProviderInfo,
};
