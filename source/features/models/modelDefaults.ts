import type { ModelParameters } from "../../shared/types";
export const defaultModelId = "gpt-6.1-sol";

export const defaultModelParameters: ModelParameters = {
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

/** The parameters each API accepts. */
export const parameterGroups: Record<string, any> = {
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
