import type { Agent, CustomModel, Model } from "../../../../shared/types";
import {
  useDefaultModel,
  useStreaming,
  useThinkingOptions,
  useCustomModels,
  useModelsSettings,
} from "../../../models/modelPreferences.ts";
import { useCharacterSettings } from "../../../agents/agentPreferences.ts";
import { useDefaultSystemMessage } from "../../chatPreferences.ts";
import { useFolderList } from "../../history/chatListPreferences.ts";
import { defaultModelId } from "../../../models/modelDefaults.ts";
import { defaultSystemPrompt } from "../../generation/prompts.ts";
import { isAgentPinned } from "../../../agents/agents.ts";
import { isChatFeatureEnabled } from "../../chatFeatures.ts";
import { useCallback, useMemo, useState } from "react";
import { useInstalledModels } from "../../../models/useInstalledModels.ts";
import { useProviders } from "../../../providers/useProviders.ts";
import { useDefaultModelParameterSettings } from "../../../models/useDefaultModelParameterSettings.ts";
import { getEnforcedModelParameters } from "../../../providers/openai/OpenAIChatCompletionsAdapter.ts";
import type { Folder } from "../../../../shared/types";

export function useChatModel({
  allowChangeModel,
  chatFeatures,
  defaultSelectedCharacter,
  initialChatSystemMessage,
  isNewChat,
  orgDefaultModel,
  preloadChatData,
  preloadUserData,
  systemCharacters,
}: {
  allowChangeModel: boolean;
  chatFeatures: Record<string, any> | null | undefined;
  defaultSelectedCharacter: boolean;
  initialChatSystemMessage: string;
  isNewChat: boolean;
  orgDefaultModel: any;
  preloadChatData: any;
  preloadUserData: any;
  systemCharacters: Agent[];
}) {
  const [folderList] = useFolderList([]);
  const currentFolder =
    preloadChatData && folderList.find((folder: Folder) => folder.id === preloadChatData.folderID);
  const model = isChatFeatureEnabled("modelSettings", chatFeatures)
    ? currentFolder?.settings?.model
    : null;
  const needsDefaultModel = isNewChat && !model;
  const [defaultModel, setDefaultModel] = useDefaultModel(defaultModelId);
  const [defaultSystemMessage] = useDefaultSystemMessage(defaultSystemPrompt);
  const [customModels] = useCustomModels([]);
  const [characterSettings] = useCharacterSettings({});
  const userCharacters = preloadUserData?.userCharacters;
  const logoAlign =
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
    (id: string) =>
      [...(userCharacters || []), ...(systemCharacters || [])].find((item) => item.id === id),
    [userCharacters, systemCharacters],
  );
  const { getModelInfo, getAvailableDefaultModel, installedModels, setUserInstalledModelIDs } =
    useInstalledModels();
  const { getProviderInfoByID, getProviderWithSettingsByID, checkProviderConfigured } =
    useProviders();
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
  const [fallbackModel, setFallbackModel] = useState(() => getEnforcedModel().model);
  const activeCustomModel = useMemo(
    () => customModels.find((customModel: CustomModel) => customModel.id === fallbackModel),
    [customModels, fallbackModel],
  );
  const modelInfo = useMemo(
    (): Model & { isUsingFallbackModel?: boolean } =>
      (activeCustomModel as Model | undefined) ||
      getModelInfo(fallbackModel) || {
        ...getModelInfo(getAvailableDefaultModel())!,
        isUsingFallbackModel: true,
      },
    [fallbackModel, getModelInfo, activeCustomModel, getAvailableDefaultModel],
  );
  const [selectedMultimodelIDs, setSelectedMultimodelIDs] = useState(() => {
    const { multiModels } = getEnforcedModel();
    const knownModels = (Array.isArray(multiModels) ? multiModels : []).filter((multiModel) =>
      getModelInfo(multiModel),
    );
    return knownModels.length ? knownModels : [modelInfo.id];
  });
  const { defaultModelParameters, setDefaultModelParameters } = useDefaultModelParameterSettings();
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
    (model: string) => {
      const modelInfo = getModelInfo(model);
      const reasoningSupported = modelInfo?.reasoningSupported || modelInfo?.thinkingSupported;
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
    ({ model, character }: { model: string; character: Agent | null }) => {
      const chatParams = preloadChatData?.chatParams;
      const enforcedModelParameters = getEnforcedModelParameters(character);
      const modelParameters = modelsSettings[model]?.overrideGlobalParams
        ? modelsSettings[model].modelParameters
        : null;
      const modelDefaults = getModelDefaults(model);
      return {
        ...baseModelParameters,
        ...(chatParams || enforcedModelParameters || modelParameters),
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
    logoAlign,
    userCharacters,
    activeCustomModel,
  };
}
