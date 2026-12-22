import { tryParseJson } from "../ChatUtilities.jsx";
import { getLocalStorage } from "../Storage.jsx";
export const migrateDefaultModelParameters = async () => {
  if (tryParseJson(getLocalStorage().getItem("TM_useDefaultModelParameters")))
    return;
  const value = {};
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
  }).forEach(([key, value3]) => {
    const tryParseJsonResult = getLocalStorage().getItem(value3)
      ? tryParseJson(getLocalStorage().getItem(value3))
      : undefined;
    if (tryParseJsonResult !== undefined) {
      value[key] = tryParseJsonResult;
    }
  });
  getLocalStorage().setItem(
    "TM_useDefaultModelParameters",
    JSON.stringify(value),
  );
};
