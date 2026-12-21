import {
  useFolderList,
  useDefaultModel,
  useDefaultSystemMessage,
  useCustomModels2,
  useCharacterSettings2,
  useStreaming,
  useModelsSettings2,
  useThinkingOptions,
  useUserProfiles,
  useEnterToSend,
  useSoundMode,
  useVoiceAutoSend,
  useAutomaticTitle,
  useContextSummarySettings,
  useEnhancedRendering,
  useFinalizeResponseSettings2,
  useSearchEngine,
  useKeyboardShortcuts6,
  useShowPlayButton,
  useAutoSpeech,
  useEnabledPluginsMap2,
  useActivatePlugins,
  useUserPluginSettings,
  useFontSize2,
  getAttachmentFiles,
  useOpenEditorClicked,
  useSyncSettingsEnabledMap,
  useShowEstimatedCost2,
  usePinArtifacts,
} from "../../ChatPage.jsx";
import {
  isChatFeatureEnabled,
  defaultModelId,
  defaultSystemPrompt,
  isAgentPinned,
  getOutputCustomInstructions,
  keyboardShortcuts,
} from "../../ChatUtilities.jsx";
import * as React from "react";
import { InstalledModelsHook } from "../../providers/InstalledModelsHook.jsx";
import { ProviderSettingsHook } from "../../providers/ProviderSettingsHook.jsx";
import { DefaultModelParametersHook } from "../../providers/DefaultModelParametersHook.jsx";
import { OpenAIChatCompletionsAdapter } from "../../providers/OpenAIChatCompletionsAdapter.jsx";
import {
  CONTEXT_LIMIT_SUMMARY_PROMPT,
  FINALIZE_RESPONSES_PROMPT,
} from "../../state/ApplicationConstants.jsx";
import { useSession } from "../../Session.jsx";
import { useChatRuntimeContext } from "../../chat/ChatRuntimeContext.jsx";
import { handleContentAttachments } from "../../chat/AttachmentReferenceResolver.jsx";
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
  let [folderList] = useFolderList([]);
  let currentFolder =
    preloadChatData &&
    folderList.find((item) => item.id === preloadChatData.folderID);
  let model2 = isChatFeatureEnabled("modelSettings", chatFeatures)
    ? currentFolder?.settings?.model
    : null;
  let isMissing = isNewChat && !model2;
  let [defaultModel, setDefaultModel] = useDefaultModel(defaultModelId);
  let [defaultSystemMessage] = useDefaultSystemMessage(defaultSystemPrompt);
  let [customModels2] = useCustomModels2([]);
  let [characterSettings2] = useCharacterSettings2({});
  let userCharacters = preloadUserData?.userCharacters;
  let text4 =
    0 ===
    React.useMemo(
      () =>
        [...(userCharacters || []), ...(systemCharacters || [])]
          .filter(Boolean)
          .filter((item) =>
            isAgentPinned({
              character: item,
              characterSettings: characterSettings2,
            }),
          ),
      [userCharacters, systemCharacters, characterSettings2],
    ).length
      ? "center"
      : "top";
  let findCharacterByID = React.useCallback(
    (value6) =>
      [...(userCharacters || []), ...(systemCharacters || [])].find(
        (item) => item.id === value6,
      ),
    [userCharacters, systemCharacters],
  );
  let {
    getModelInfo,
    getAvailableDefaultModel,
    installedModels,
    setUserInstalledModelIDs,
  } = InstalledModelsHook();
  let {
    getProviderInfoByID,
    getProviderWithSettingsByID,
    checkProviderConfigured,
  } = ProviderSettingsHook();
  let [fallbackCharacter, setFallbackCharacter] = React.useState(() => {
    if (preloadChatData) {
      let characterByID = findCharacterByID(preloadChatData.character?.id);
      return !characterByID && isNewChat
        ? currentFolder?.settings?.assignedAgentID
          ? findCharacterByID(currentFolder?.settings?.assignedAgentID)
          : null
        : characterByID;
    }
    return defaultSelectedCharacter || null;
  });
  let callback2 = () =>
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
          : model2
            ? {
                model: model2,
              }
            : {
                model: getAvailableDefaultModel(),
                multiModels: Array.isArray(defaultModel) ? defaultModel : null,
              }
        : {
            model: orgDefaultModel,
          };
  let [fallbackModel, setFallbackModel] = React.useState(
    () => callback2().model,
  );
  let value7 = React.useMemo(
    () => customModels2.find((item) => item.id === fallbackModel),
    [customModels2, fallbackModel],
  );
  let modelInfo = React.useMemo(
    () =>
      value7 ||
      getModelInfo(fallbackModel) || {
        ...getModelInfo(getAvailableDefaultModel()),
        isUsingFallbackModel: true,
      },
    [fallbackModel, getModelInfo, value7, getAvailableDefaultModel],
  );
  let [selectedMultimodelIDs, setSelectedMultimodelIDs] = React.useState(() => {
    let { multiModels } = callback2(),
      filtered = (Array.isArray(multiModels) ? multiModels : []).filter(
        (item) => getModelInfo(item),
      );
    return filtered.length ? filtered : [modelInfo.id];
  });
  let { defaultModelParameters, setDefaultModelParameters } =
    DefaultModelParametersHook();
  let [streaming] = useStreaming(true);
  let [modelsSettings2] = useModelsSettings2({});
  let [thinkingOptions, setThinkingOptions] = useThinkingOptions(null);
  let value8 = React.useMemo(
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
  let callback3 = React.useCallback(
    (value6) => {
      let modelInfo2 = getModelInfo(value6),
        reasoningSupported =
          modelInfo2?.reasoningSupported || modelInfo2?.thinkingSupported;
      return {
        ...(modelInfo2?.streamOutputSupported === false
          ? {
              streaming: false,
            }
          : {}),
        ...(!reasoningSupported
          ? {
              reasoningEffort: null,
            }
          : {}),
        ...(!modelInfo2?.thinkingSupported
          ? {
              thinkingOptions: null,
            }
          : {}),
      };
    },
    [getModelInfo],
  );
  let callback4 = React.useCallback(
    ({ model: model3, character: character2 }) => {
      let chatParams = preloadChatData?.chatParams,
        OpenAIChatCompletionsAdapterResult =
          OpenAIChatCompletionsAdapter(character2),
        modelParameters2 = modelsSettings2[model3]?.overrideGlobalParams
          ? modelsSettings2[model3].modelParameters
          : null,
        callback3Result = callback3(model3);
      return {
        ...value8,
        ...(chatParams ||
          OpenAIChatCompletionsAdapterResult ||
          modelParameters2),
        ...callback3Result,
      };
    },
    [value8, callback3, modelsSettings2, preloadChatData],
  );
  return {
    callback3,
    callback4,
    checkProviderConfigured,
    currentFolder,
    customModels2,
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
    modelsSettings2,
    selectedMultimodelIDs,
    setDefaultModel,
    setDefaultModelParameters,
    setFallbackCharacter,
    setFallbackModel,
    setSelectedMultimodelIDs,
    setThinkingOptions,
    setUserInstalledModelIDs,
    text4,
    userCharacters,
    value7,
  };
}
