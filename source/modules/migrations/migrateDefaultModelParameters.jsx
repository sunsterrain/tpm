import { tryParseJson, StorageApi } from "../ChatUtilities.jsx";
export const migrateDefaultModelParameters = async () => {
  if (tryParseJson((0, StorageApi.o)().getItem("TM_useDefaultModelParameters"))) return;
  let e = {};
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
    contextLimit: "TM_useDefaultContextLimit"
  }).forEach(([t, r]) => {
    let o = (0, StorageApi.o)().getItem(r) ? tryParseJson((0, StorageApi.o)().getItem(r)) : void 0;
    void 0 !== o && (e[t] = o);
  }), (0, StorageApi.o)().setItem("TM_useDefaultModelParameters", JSON.stringify(e));
};
