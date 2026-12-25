import {
  useUserInstalledModelIDs,
  useDefaultModel,
  useStreaming,
} from "../models/modelPreferences.js";
import { useCharacterSettings } from "../agents/agentPreferences.js";
import { useActionButtonsLabel, useHiddenButtons } from "../settings/appearancePreferences.js";
import { useKeyboardShortcuts } from "../settings/appPreferences.js";
import {
  useSuggestKeywords,
  useDefaultSystemMessage,
  useAutomaticTitle,
} from "../chat/chatPreferences.js";
import { usePromptSettings } from "../prompts/promptPreferences.js";
import {
  useCustomSearchEngineID,
  useCustomSearchAPIKey,
  usePluginPresets,
  useSearchEngine,
  useUserPluginSettings,
} from "../plugins/pluginPreferences.js";
import { keyboardShortcuts } from "../settings/settingsDefaults.js";
import { defaultModelId, suggestedModelIds } from "../models/modelDefaults.js";
import { defaultSystemPrompt } from "../chat/generation/prompts.js";
import { defaultUnpinnedActions } from "../../shared/constants/defaultUnpinnedActions.js";
import { useDefaultModelParameterSettings } from "../models/useDefaultModelParameterSettings.js";

/** Default model parameters that older exports saved one by one. */
const modelParameterNames = {
  defaultTemperature: "temperature",
  defaultPresencePenalty: "presencePenalty",
  defaultFrequencyPenalty: "frequencyPenalty",
  defaultTopP: "topP",
  defaultTopK: "topK",
  defaultMaxTokens: "maxTokens",
  defaultSafetySettings: "safetySettings",
  defaultPromptCachingEnabled: "promptCachingEnabled",
  defaultContextLimit: "contextLimit",
  defaultReasoningEffort: "reasoningEffort",
};

/** Returns a function that applies the settings found in an import. */
export function useImportedSettings() {
  const [, setKeyboardShortcuts] = useKeyboardShortcuts(keyboardShortcuts);
  const [, setDefaultModel] = useDefaultModel(defaultModelId);
  const [, setDefaultSystemMessage] = useDefaultSystemMessage(defaultSystemPrompt);
  const { setDefaultModelParameters } = useDefaultModelParameterSettings();
  const [, setStreaming] = useStreaming(true);
  const [, setAutomaticTitle] = useAutomaticTitle(true);
  const [, setSuggestKeywords] = useSuggestKeywords(true);
  const [, setSearchEngine] = useSearchEngine("google");
  const [, setHiddenButtons] = useHiddenButtons(defaultUnpinnedActions);
  const [, setActionButtonsLabel] = useActionButtonsLabel(true);
  const [, setCustomSearchEngineID] = useCustomSearchEngineID("");
  const [, setCustomSearchAPIKey] = useCustomSearchAPIKey("");
  const [, setUserPluginSettings] = useUserPluginSettings({});
  const [, setPluginPresets] = usePluginPresets([]);
  const [, setCharacterSettings] = useCharacterSettings({});
  const [, setPromptSettings] = usePromptSettings({});
  const [, setUserInstalledModelIDs] = useUserInstalledModelIDs(suggestedModelIds);
  return (allData) => {
    const applySetting = {
      customSearchEngineID: setCustomSearchEngineID,
      customSearchAPIKey: setCustomSearchAPIKey,
      userPluginSettings: (settings) => {
        setUserPluginSettings((previousUserPluginSettings) => ({
          ...previousUserPluginSettings,
          ...settings,
        }));
      },
      pluginPresets: (presets) => {
        if (Array.isArray(presets)) {
          setPluginPresets((previousPluginPresets) => [
            ...previousPluginPresets.filter(
              (previousPluginPreset) =>
                !presets.some((preset) => preset.id === previousPluginPreset.id),
            ),
            ...presets,
          ]);
        }
      },
      hiddenButtons: setHiddenButtons,
      actionButtonsLabel: setActionButtonsLabel,
      streaming: setStreaming,
      automaticTitle: setAutomaticTitle,
      suggestKeywords: setSuggestKeywords,
      searchEngine: setSearchEngine,
      defaultModel: setDefaultModel,
      defaultSystemMessage: setDefaultSystemMessage,
      defaultModelParameters: (parameters) => {
        setDefaultModelParameters((previousDefaultModelParameters) => ({
          ...previousDefaultModelParameters,
          ...parameters,
        }));
      },
      keyboardShortcuts: setKeyboardShortcuts,
      characterSettings: (settings) => {
        setCharacterSettings((previousCharacterSettings) => ({
          ...previousCharacterSettings,
          ...settings,
        }));
      },
      promptSettings: (settings) => {
        setPromptSettings((previousPromptSettings) => ({
          ...previousPromptSettings,
          ...settings,
        }));
      },
      userInstalledModelIDs: (modelIDs) => {
        setUserInstalledModelIDs((previousUserInstalledModelIDs) =>
          Array.from(new Set([...previousUserInstalledModelIDs, ...modelIDs])),
        );
      },
    };
    Object.entries(modelParameterNames).forEach(([dataKey, parameterName]) => {
      applySetting[dataKey] = (value) => {
        setDefaultModelParameters((previousDefaultModelParameters) => ({
          ...previousDefaultModelParameters,
          [parameterName]: value,
        }));
      };
    });
    Object.keys(allData).forEach((dataKey) => {
      if (applySetting[dataKey]) {
        applySetting[dataKey](allData[dataKey]);
      }
    });
  };
}
