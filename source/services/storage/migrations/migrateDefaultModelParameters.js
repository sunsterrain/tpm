import { tryParseJson } from "../../../shared/utils/data.js";
import { getLocalStorage } from "../Storage.js";

export const migrateDefaultModelParameters = async () => {
  if (tryParseJson(getLocalStorage().getItem("TM_useDefaultModelParameters")))
    return;
  const modelParameters = {};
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
    const tryParseJsonResult = getLocalStorage().getItem(parameterStorageKey)
      ? tryParseJson(getLocalStorage().getItem(parameterStorageKey))
      : undefined;
    if (tryParseJsonResult !== undefined) {
      modelParameters[key] = tryParseJsonResult;
    }
  });
  getLocalStorage().setItem(
    "TM_useDefaultModelParameters",
    JSON.stringify(modelParameters),
  );
};
