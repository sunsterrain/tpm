import {
  useUserInstalledModelIDs,
  useDefaultModel,
  useStreaming,
} from "../models/modelPreferences.ts";
import { useCharacterSettings } from "../agents/agentPreferences.ts";
import { useActionButtonsLabel, useHiddenButtons } from "../settings/appearancePreferences.ts";
import { useKeyboardShortcuts } from "../settings/appPreferences.ts";
import {
  useSuggestKeywords,
  useDefaultSystemMessage,
  useAutomaticTitle,
} from "../chat/chatPreferences.ts";
import { usePromptSettings } from "../prompts/promptPreferences.ts";
import {
  useCustomSearchEngineID,
  useCustomSearchAPIKey,
  usePluginPresets,
  useSearchEngine,
  useUserPluginSettings,
} from "../plugins/pluginPreferences.ts";
import { keyboardShortcuts } from "../settings/settingsDefaults.ts";
import { defaultModelId, suggestedModelIds } from "../models/modelDefaults.ts";
import { defaultSystemPrompt } from "../chat/generation/prompts.ts";
import { defaultUnpinnedActions } from "../../shared/constants/defaultUnpinnedActions.ts";
import { useDefaultModelParameterSettings } from "../models/useDefaultModelParameterSettings.ts";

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
  return (allData: any) => {
    const applySetting: Record<string, any> = {
      customSearchEngineID: setCustomSearchEngineID,
      customSearchAPIKey: setCustomSearchAPIKey,
      userPluginSettings: (settings: Record<string, any>) => {
        setUserPluginSettings((previousUserPluginSettings: any) => ({
          ...previousUserPluginSettings,
          ...settings,
        }));
      },
      pluginPresets: (presets: any) => {
        if (Array.isArray(presets)) {
          setPluginPresets((previousPluginPresets: any) => [
            ...previousPluginPresets.filter(
              (previousPluginPreset: any) =>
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
      defaultModelParameters: (parameters: any) => {
        setDefaultModelParameters((previousDefaultModelParameters: any) => ({
          ...previousDefaultModelParameters,
          ...parameters,
        }));
      },
      keyboardShortcuts: setKeyboardShortcuts,
      characterSettings: (settings: Record<string, any>) => {
        setCharacterSettings((previousCharacterSettings: any) => ({
          ...previousCharacterSettings,
          ...settings,
        }));
      },
      promptSettings: (settings: Record<string, any>) => {
        setPromptSettings((previousPromptSettings: any) => ({
          ...previousPromptSettings,
          ...settings,
        }));
      },
      userInstalledModelIDs: (modelIDs: string[]) => {
        setUserInstalledModelIDs((previousUserInstalledModelIDs: any) =>
          Array.from(new Set([...previousUserInstalledModelIDs, ...modelIDs])),
        );
      },
    };
    Object.entries(modelParameterNames).forEach(([dataKey, parameterName]) => {
      applySetting[dataKey] = (value: any) => {
        setDefaultModelParameters((previousDefaultModelParameters: any) => ({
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
