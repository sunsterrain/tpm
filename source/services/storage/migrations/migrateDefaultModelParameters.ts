import { tryParseJson } from "../../../shared/utils/data.ts";
import { getLocalStorage } from "../Storage.ts";

export const migrateDefaultModelParameters = async () => {
  if (tryParseJson(getLocalStorage().getItem("TM_useDefaultModelParameters"))) return;
  const modelParameters: Record<string, any> = {};
  Object.entries({
    temperature: "TM_useDefaultTemperatureV2",
    presencePenalty: "TM_useDefaultPresencePenalty",
    frequencyPenalty: "TM_useDefaultFrequencyPenalty",
    topP: "TM_useDefaultTopP",
    topK: "TM_useDefaultTopK",
    maxTokens: "TM_useDefaultMaxTokens",
    safetySettings: "TM_useDefaultSafetySettings",
    promptCachingEnabled: "TM_useDefaultPromptCachingEnabled",
    reasoningEffort: "TM_useDefaultReasoningEffort",
    contextLimit: "TM_useDefaultContextLimit",
  }).forEach(([key, parameterStorageKey]) => {
    const parsedJson = getLocalStorage().getItem(parameterStorageKey)
      ? tryParseJson(getLocalStorage().getItem(parameterStorageKey))
      : undefined;
    if (parsedJson !== undefined) {
      modelParameters[key] = parsedJson;
    }
  });
  getLocalStorage().setItem("TM_useDefaultModelParameters", JSON.stringify(modelParameters));
};
