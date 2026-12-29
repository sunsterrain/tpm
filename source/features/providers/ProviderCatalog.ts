import type { BodyRow, HeaderRow, Provider, PluginSettingDefinition } from "../../shared/types";
import { replaceWithVariables } from "../plugins/PluginVariableInterpolation.ts";
import { fetchUrl } from "../../shared/utils/PublicNetworkAddressValidation.ts";
import { isKnownProviderApiUrl } from "../../shared/constants/ApplicationConstants.ts";
import { getCorsProxyPath } from "../../services/browser/RuntimeEnvironment.ts";
import { MODEL_CATALOG } from "./providerCatalogConstants.ts";
import type { ModelResponseGenerator } from "../chat/generation/ModelResponseGenerator.ts";

const normalizeAnthropicModelID = (modelID: string) =>
  String(modelID || "")
    .toLowerCase()
    .trim()
    .replace(/^.*anthropic[./]/, "")
    .replace(/-v\d+(:\d+)?$/, "")
    .replace(/@\d{8}$/, "")
    .replace(/\./g, "-")
    .replace(/-\d{8}$/, "");

const total = MODEL_CATALOG.filter(
  (item) => item.providerID === "anthropic" && item.apiType === "claude" && item.maxOutputTokens,
).reduce((accumulator, item) => {
  const normalizedAnthropicModelID = normalizeAnthropicModelID(item.modelID);
  if (!accumulator.has(normalizedAnthropicModelID)) {
    accumulator.set(normalizedAnthropicModelID, item.maxOutputTokens);
  }
  return accumulator;
}, new Map<any, any>());

export const splitProviderSettings = (provider: Provider) => {
  const settingDefinitions = provider?.settingDefinitions || [];
  return {
    optionalSettings: settingDefinitions.filter(
      (settingDefinition) => !settingDefinition.required || settingDefinition.defaultValue,
    ),
    requiredSettings: settingDefinitions.filter(
      (settingDefinition) => settingDefinition.required && !settingDefinition.defaultValue,
    ),
  };
};

const trimIfString = (text: string) => (typeof text == "string" ? text.trim() : text);
async function testProviderAPIKey(providerInfoWithSettings: any) {
  let response;
  if (!providerInfoWithSettings.testAPIKeyEndpoint)
    throw Error("No test endpoint defined for this provider");
  const origin = new URL(providerInfoWithSettings.testAPIKeyEndpoint).origin;
  if (
    origin != null &&
    (providerInfoWithSettings?.apiTypes || []).some((apiType: any) => {
      try {
        return apiType?.endpoint && new URL(apiType.endpoint).origin !== origin;
      } catch {
        return false;
      }
    })
  )
    return true;
  const customHeaders = providerInfoWithSettings?.headerRows?.reduce(
    (accumulator: any, headerRow: HeaderRow) => {
      accumulator[headerRow.key] = headerRow.value;
      return accumulator;
    },
    {},
  );
  try {
    response = await fetchUrl(providerInfoWithSettings.testAPIKeyEndpoint, {
      method: "GET",
      headers: customHeaders,
    });
  } catch (error) {
    if (!isKnownProviderApiUrl(providerInfoWithSettings.testAPIKeyEndpoint)) throw error;
    const corsProxyPath = getCorsProxyPath();
    response = await fetch(corsProxyPath, {
      method: "GET",
      headers: {
        ...customHeaders,
        "x-target-endpoint": providerInfoWithSettings.testAPIKeyEndpoint,
      },
    });
  }
  if (response.status === 404) throw Error("API key test endpoint not found");
  return response.status === 200;
}

export async function testProviderConnection({
  providerInfoWithSettings,
  generator,
}: {
  providerInfoWithSettings: any;
  generator: Pick<ModelResponseGenerator, "getFirstResponseMessage">;
}) {
  if (!providerInfoWithSettings?.testAPIKeyEndpoint && !providerInfoWithSettings?.testModelID)
    throw Error("No test method defined for this provider");
  if (providerInfoWithSettings?.testAPIKeyEndpoint) {
    try {
      if (await testProviderAPIKey(providerInfoWithSettings)) return true;
      throw Error("Invalid API key or the API key has been revoked.");
    } catch (error) {
      if (!providerInfoWithSettings?.testModelID) throw error;
    }
  }
  await generator.getFirstResponseMessage({
    model: providerInfoWithSettings.testModelID,
    historyMessages: [{ role: "user", content: "Hello" }],
  });
  return true;
}

export const CUSTOM_PROVIDER = {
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

export const SETAPP_HOSTED_MODELS = [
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
    contextLength: 1_050_000,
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
    contextLength: 1_050_000,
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
    contextLength: 400_000,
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
    contextLength: 400_000,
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
    contextLength: 128_000,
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
    details: "A version of GPT-5.2 that produces smarter and more precise responses.",
    contextLength: 400_000,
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
    contextLength: 400_000,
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
    contextLength: 400_000,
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
    contextLength: 128_000,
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
    contextLength: 400_000,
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
    contextLength: 128_000,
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
    contextLength: 400_000,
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
    contextLength: 400_000,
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
    contextLength: 128_000,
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
    contextLength: 200_000,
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
    contextLength: 200_000,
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
    contextLength: 128_000,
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
    contextLength: 128_000,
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
    details: "A free version of OpenAI's GPT-4 Turbo (latest update) provided by Setapp.",
    contextLength: 128_000,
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
    details: "A free version of OpenAI's GPT-4 Turbo Preview provided by Setapp.",
    contextLength: 128_000,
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
      max_tokens: 1000,
    },
    headerRows: [],
    details: "A free version of OpenAI's GPT-4 Vision (latest update) provided by Setapp.",
    contextLength: 128_000,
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
    contextLength: 128_000,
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

export const SETAPP_PROVIDER = {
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

export const findProviderInfo = (model: string) =>
  total.get(normalizeAnthropicModelID(model)) || null;

export const getProvidedRequiredSettings = ({
  provider,
  draftSettings,
}: {
  provider: Provider;
  draftSettings: Record<string, any>;
}) =>
  splitProviderSettings(provider).requiredSettings.filter(
    (requiredSetting) =>
      Object.hasOwn(draftSettings || {}, requiredSetting.name) &&
      !trimIfString(draftSettings[requiredSetting.name]),
  );

export const getProviderApiType = ({
  providerInfo,
  apiType,
}: {
  providerInfo: Provider | undefined;
  apiType: string;
}) =>
  apiType
    ? providerInfo?.apiTypes?.find((candidate) => candidate.type === apiType)
    : providerInfo?.apiTypes?.[0];

export const normalizeDraftSettings = ({
  provider,
  draftSettings,
}: {
  provider: Provider;
  draftSettings: Record<string, any>;
}) =>
  Object.fromEntries(
    Object.entries(draftSettings || {})
      .map(([key, text]) => [key, trimIfString(text)])
      .filter(([settingName, settingValue]) => {
        const matchingSettingDefinition = provider?.settingDefinitions?.find(
          (settingDefinition: PluginSettingDefinition) => settingDefinition.name === settingName,
        );
        return matchingSettingDefinition?.type !== "password" || !!settingValue;
      }),
  );

export const maskSecret = (savedValue: boolean) => {
  const savedText = String(savedValue || "");
  return savedText.length <= 3
    ? savedText
    : `${"*".repeat(Math.min(savedText.length - 3, 20))}${savedText.slice(-3)}`;
};

export const getDefaultProviderSettings = ({
  settingDefinitions = [],
  settingsValues = {},
}: {
  settingDefinitions?: any[];
  settingsValues?: Record<string, any>;
}) => {
  const defaultValues = Object.fromEntries(
    settingDefinitions
      .filter((settingDefinition) => "defaultValue" in settingDefinition)
      .filter((settingDefinition) => {
        const settingValue = settingsValues[settingDefinition.name];
        return (
          settingValue == undefined ||
          (typeof settingValue == "string" && settingValue.trim() === "")
        );
      })
      .map((settingDefinition) => [settingDefinition.name, settingDefinition.defaultValue]),
  );
  return {
    ...settingsValues,
    ...defaultValues,
  };
};

export const resolveProviderEndpoints = ({
  providerInfo,
  settingValues,
}: {
  providerInfo: any;
  settingValues: any;
}) => {
  if (!providerInfo) return null;
  const apiTypesWithProviderIcon = providerInfo.apiTypes?.map((apiType: any) => ({
    ...apiType,
    endpoint: apiType.endpoint
      ? replaceWithVariables(apiType.endpoint, settingValues)
      : apiType.endpoint,
  }));
  return {
    ...providerInfo,
    apiTypes: apiTypesWithProviderIcon,
    ...(providerInfo.useTypingMindProxy !== undefined
      ? {
          useTypingMindProxy:
            replaceWithVariables(String(providerInfo.useTypingMindProxy), settingValues)
              .trim()
              .toLowerCase() === "true",
        }
      : {}),
    testAPIKeyEndpoint: providerInfo.testAPIKeyEndpoint
      ? replaceWithVariables(providerInfo.testAPIKeyEndpoint, settingValues)
      : null,
    headerRows: providerInfo.headerRows
      ?.map((headerRow: HeaderRow) => {
        const filledTemplate = replaceWithVariables(headerRow.value, settingValues);
        return filledTemplate || headerRow.required
          ? {
              ...headerRow,
              value: filledTemplate,
            }
          : null;
      })
      .filter(Boolean),
    bodyRows: providerInfo.bodyRows
      ?.map((bodyRow: any) => {
        const bodyRowValue =
          typeof bodyRow.value == "string"
            ? replaceWithVariables(bodyRow.value, settingValues)
            : bodyRow.value;
        return typeof bodyRowValue == "boolean" || bodyRowValue || bodyRow.required
          ? {
              ...bodyRow,
              value: bodyRowValue,
            }
          : null;
      })
      .filter(Boolean),
  };
};
