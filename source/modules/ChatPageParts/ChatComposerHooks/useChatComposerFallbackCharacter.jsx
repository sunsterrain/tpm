import {
  useFolderList,
  useDefaultModel,
  useDefaultSystemMessage,
  useCustomModels2,
  useCharacterSettings2,
  useStreaming,
  useModelsSettings2,
  useThinkingOptions,
} from "../../ChatPage.jsx";
import {
  isChatFeatureEnabled,
  defaultModelId,
  defaultSystemPrompt,
  isAgentPinned,
} from "../../ChatUtilities.jsx";
import { useCallback, useMemo, useState } from "react";
import { useInstalledModels } from "../../providers/InstalledModelsHook.jsx";
import { useProviders } from "../../providers/ProviderSettingsHook.jsx";
import { useDefaultModelParameterSettings } from "../../providers/DefaultModelParametersHook.jsx";
import { OpenAIChatCompletionsAdapter } from "../../providers/OpenAIChatCompletionsAdapter.jsx";
import "../../state/ApplicationConstants.jsx";
import "../../Session.jsx";
import "../../chat/ChatRuntimeContext.jsx";
import "../../chat/AttachmentReferenceResolver.jsx";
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
  const isMissing = isNewChat && !model;
  const [defaultModel, setDefaultModel] = useDefaultModel(defaultModelId);
  const [defaultSystemMessage] = useDefaultSystemMessage(defaultSystemPrompt);
  const [customModels] = useCustomModels2([]);
  const [characterSettings] = useCharacterSettings2({});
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
  const [modelsSettings] = useModelsSettings2({});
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
    customModels2: customModels,
    defaultModel,
    fallbackCharacter,
    fallbackModel,
    findCharacterByID,
    getModelInfo,
    getProviderInfoByID,
    getProviderWithSettingsByID,
    installedModels,
    isMissing,
    modelInfo,
    modelsSettings2: modelsSettings,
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
