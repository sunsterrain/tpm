import {
  useDefaultModel,
  useStreaming,
  useThinkingOptions,
  useCustomModels,
  useModelsSettings,
} from "../../../models/modelPreferences.js";
import { useCharacterSettings } from "../../../agents/agentPreferences.js";
import { useDefaultSystemMessage } from "../../chatPreferences.js";
import { useFolderList } from "../../history/chatListPreferences.js";
import { defaultModelId } from "../../../models/modelDefaults.js";
import { defaultSystemPrompt } from "../../generation/prompts.js";
import { isAgentPinned } from "../../../agents/agents.js";
import { isChatFeatureEnabled } from "../../chatFeatures.js";
import { useCallback, useMemo, useState } from "react";
import { useInstalledModels } from "../../../models/useInstalledModels.js";
import { useProviders } from "../../../providers/useProviders.js";
import { useDefaultModelParameterSettings } from "../../../models/useDefaultModelParameterSettings.js";
import { OpenAIChatCompletionsAdapter } from "../../../providers/openai/OpenAIChatCompletionsAdapter.js";

export function useChatComposerFallbackCharacter({
  allowChangeModel,
  chatFeatures,
  defaultSelectedCharacter,
  initialChatSystemMessage,
  isNewChat,
  orgDefaultModel,
  preloadChatData,
  preloadUserData,
  systemCharacters,
}) {
  const [folderList] = useFolderList([]);
  const currentFolder =
    preloadChatData &&
    folderList.find((folder) => folder.id === preloadChatData.folderID);
  const model = isChatFeatureEnabled("modelSettings", chatFeatures)
    ? currentFolder?.settings?.model
    : null;
  const needsDefaultModel = isNewChat && !model;
  const [defaultModel, setDefaultModel] = useDefaultModel(defaultModelId);
  const [defaultSystemMessage] = useDefaultSystemMessage(defaultSystemPrompt);
  const [customModels] = useCustomModels([]);
  const [characterSettings] = useCharacterSettings({});
  const userCharacters = preloadUserData?.userCharacters;
  const pinnedAgents =
    useMemo(
      () =>
        [...(userCharacters || []), ...(systemCharacters || [])]
          .filter(Boolean)
          .filter((character) =>
            isAgentPinned({
              character,
              characterSettings,
            }),
          ),
      [userCharacters, systemCharacters, characterSettings],
    ).length === 0
      ? "center"
      : "top";
  const findCharacterByID = useCallback(
    (id) =>
      [...(userCharacters || []), ...(systemCharacters || [])].find(
        (item) => item.id === id,
      ),
    [userCharacters, systemCharacters],
  );
  const {
    getModelInfo,
    getAvailableDefaultModel,
    installedModels,
    setUserInstalledModelIDs,
  } = useInstalledModels();
  const {
    getProviderInfoByID,
    getProviderWithSettingsByID,
    checkProviderConfigured,
  } = useProviders();
  const [fallbackCharacter, setFallbackCharacter] = useState(() => {
    if (preloadChatData) {
      const characterByID = findCharacterByID(preloadChatData.character?.id);
      if (!(!characterByID && isNewChat)) {
        return characterByID;
      }
      if (currentFolder?.settings?.assignedAgentID) {
        return findCharacterByID(currentFolder?.settings?.assignedAgentID);
      }
      return null;
    }
    return defaultSelectedCharacter || null;
  });
  const getEnforcedModel = () =>
    fallbackCharacter?.isEnforceDefaultModel && fallbackCharacter?.defaultModel
      ? {
          model: fallbackCharacter.defaultModel,
        }
      : allowChangeModel
        ? preloadChatData?.model
          ? {
              model: preloadChatData.model,
              multiModels: preloadChatData?.selectedMultimodelIDs,
            }
          : model
            ? {
                model,
              }
            : {
                model: getAvailableDefaultModel(),
                multiModels: Array.isArray(defaultModel) ? defaultModel : null,
              }
        : {
            model: orgDefaultModel,
          };
  const [fallbackModel, setFallbackModel] = useState(
    () => getEnforcedModel().model,
  );
  const activeCustomModel = useMemo(
    () => customModels.find((customModel) => customModel.id === fallbackModel),
    [customModels, fallbackModel],
  );
  const modelInfo = useMemo(
    () =>
      activeCustomModel ||
      getModelInfo(fallbackModel) || {
        ...getModelInfo(getAvailableDefaultModel()),
        isUsingFallbackModel: true,
      },
    [fallbackModel, getModelInfo, activeCustomModel, getAvailableDefaultModel],
  );
  const [selectedMultimodelIDs, setSelectedMultimodelIDs] = useState(() => {
    const { multiModels } = getEnforcedModel();
    const filtered = (Array.isArray(multiModels) ? multiModels : []).filter(
      (multiModel) => getModelInfo(multiModel),
    );
    return filtered.length ? filtered : [modelInfo.id];
  });
  const { defaultModelParameters, setDefaultModelParameters } =
    useDefaultModelParameterSettings();
  const [streaming] = useStreaming(true);
  const [modelsSettings] = useModelsSettings({});
  const [thinkingOptions, setThinkingOptions] = useThinkingOptions(null);
  const baseModelParameters = useMemo(
    () => ({
      ...defaultModelParameters,
      streaming,
      systemMessage: initialChatSystemMessage || defaultSystemMessage,
      thinkingOptions: thinkingOptions?.enabled
        ? {
            enabled: true,
          }
        : null,
    }),
    [
      defaultModelParameters,
      streaming,
      defaultSystemMessage,
      initialChatSystemMessage,
      thinkingOptions,
    ],
  );
  const getModelDefaults = useCallback(
    (model) => {
      const modelInfo = getModelInfo(model);
      const reasoningSupported =
        modelInfo?.reasoningSupported || modelInfo?.thinkingSupported;
      return {
        ...(modelInfo?.streamOutputSupported === false
          ? {
              streaming: false,
            }
          : {}),
        ...(!reasoningSupported
          ? {
              reasoningEffort: null,
            }
          : {}),
        ...(!modelInfo?.thinkingSupported
          ? {
              thinkingOptions: null,
            }
          : {}),
      };
    },
    [getModelInfo],
  );
  const getInitialChatParams = useCallback(
    ({ model, character }) => {
      const chatParams = preloadChatData?.chatParams;
      const OpenAIChatCompletionsAdapterResult =
        OpenAIChatCompletionsAdapter(character);
      const modelParameters = modelsSettings[model]?.overrideGlobalParams
        ? modelsSettings[model].modelParameters
        : null;
      const modelDefaults = getModelDefaults(model);
      return {
        ...baseModelParameters,
        ...(chatParams ||
          OpenAIChatCompletionsAdapterResult ||
          modelParameters),
        ...modelDefaults,
      };
    },
    [baseModelParameters, getModelDefaults, modelsSettings, preloadChatData],
  );
  return {
    getModelDefaults,
    getInitialChatParams,
    checkProviderConfigured,
    currentFolder,
    customModels,
    defaultModel,
    fallbackCharacter,
    fallbackModel,
    findCharacterByID,
    getModelInfo,
    getProviderInfoByID,
    getProviderWithSettingsByID,
    installedModels,
    needsDefaultModel,
    modelInfo,
    modelsSettings,
    selectedMultimodelIDs,
    setDefaultModel,
    setDefaultModelParameters,
    setFallbackCharacter,
    setFallbackModel,
    setSelectedMultimodelIDs,
    setThinkingOptions,
    setUserInstalledModelIDs,
    pinnedAgents,
    userCharacters,
    activeCustomModel,
  };
}
