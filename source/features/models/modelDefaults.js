// @ts-check
/** @typedef {import("../../shared/types").ModelApiType} ModelApiType */
/** @typedef {import("../../shared/types").ModelParameterName} ModelParameterName */
/** @typedef {import("../../shared/types").ModelParameters} ModelParameters */

export const defaultModelId = "gpt-6.1-sol";
/** @type {ModelParameters} */
export const defaultModelParameters = {
  temperature: null,
  presencePenalty: null,
  frequencyPenalty: null,
  topP: null,
  topK: null,
  maxTokens: null,
  safetySettings: null,
  reasoningEffort: null,
  promptCachingEnabled: true,
  contextLimit: 0,
  extraModelParamsEnabled: false,
  imageSize: null,
};

export const suggestedModelIds = ["gpt-6.1-sol", "claude-sonnet-5-5", "gemini-4-argon"];

/** The parameters each API accepts. @type {Record<ModelApiType | "global", ModelParameterName[]>} */
export const parameterGroups = {
  global: [
    "temperature",
    "presencePenalty",
    "frequencyPenalty",
    "topP",
    "topK",
    "maxTokens",
    "contextLimit",
    "safetySettings",
    "promptCachingEnabled",
    "reasoningEffort",
    "imageSize",
  ],
  openai: [
    "temperature",
    "presencePenalty",
    "frequencyPenalty",
    "topP",
    "maxTokens",
    "contextLimit",
    "reasoningEffort",
  ],
  "openai-response-api": [
    "temperature",
    "presencePenalty",
    "frequencyPenalty",
    "topP",
    "maxTokens",
    "contextLimit",
    "reasoningEffort",
  ],
  claude: [
    "temperature",
    "topP",
    "topK",
    "maxTokens",
    "contextLimit",
    "promptCachingEnabled",
    "reasoningEffort",
  ],
  "bedrock-claude": [
    "temperature",
    "topP",
    "topK",
    "maxTokens",
    "contextLimit",
    "promptCachingEnabled",
    "reasoningEffort",
  ],
  gemini: [
    "temperature",
    "topP",
    "topK",
    "maxTokens",
    "safetySettings",
    "contextLimit",
    "promptCachingEnabled",
    "reasoningEffort",
  ],
};
