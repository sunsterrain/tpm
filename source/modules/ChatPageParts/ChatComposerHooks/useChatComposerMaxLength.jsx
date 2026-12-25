import {
  isChatFeatureEnabled,
  defaultExportSelections,
  countOutputSettingsChars,
} from "../../ChatUtilities.jsx";
import { useCallback, useEffect, useMemo } from "react";
import Cookies from "js-cookie";
import { ATTACHMENT_REF_TYPE } from "../../chat/AttachmentReferenceResolver.jsx";
import { LIMIT_BY } from "../../providers/UsageLimitUtilities.jsx";
import { getProviderApiType } from "../../ProviderCatalog.jsx";
import { mergeByName } from "../../providers/OpenAIChatCompletionsAdapter.jsx";
import * as Lodash from "lodash";
import "../useKeyboardShortcut.jsx";
import "../../ChatPage.jsx";
export function useChatComposerMaxLength({
  _ViewlSRef,
  activatePlugins,
  allPlugins,
  attachmentRegistry,
  charactersByMessageLimits,
  chatFeatures,
  enabledPluginsMap,
  fallbackCharacter,
  getProviderInfoByID,
  numberOfMessagesToLoad: int,
  usesManagedKeysOnly,
  isNewChat,
  isOpen: showOutputSettings,
  isTemporaryChat,
  messages,
  modelInfo,
  modelParameters,
  outputCustomInstructions,
  outputFormat,
  outputLanguage,
  outputStyle,
  outputTone,
  overrideBotAvatarURL,
  preloadChatData,
  chatUploadsRef,
  searchTarget,
  setDefaultModelParameters,
  setModelParameters,
  setActiveThinkingOptions,
  setThinkingOptions,
  draftAttachments,
  pendingUploads,
  failedUploads,
  activeThinkingOptions,
  isStreaming: streaming,
  syncSettingsEnabledMap,
  syncStats,
  activeSystemMessage: systemMessage,
}) {
  const thinkingSupported =
    modelInfo?.thinkingSupported &&
    isChatFeatureEnabled("showThinkingProcess", chatFeatures);
  useEffect(() => {
    if (!thinkingSupported) {
      setActiveThinkingOptions(null);
    }
  }, [thinkingSupported, setActiveThinkingOptions]);
  useEffect(() => {
    if (!modelParameters.reasoningEffort && activeThinkingOptions) {
      setActiveThinkingOptions(null);
    }
  }, [modelParameters.reasoningEffort, activeThinkingOptions]);
  const attachments =
    syncSettingsEnabledMap.attachments ?? defaultExportSelections.attachments;
  useEffect(() => {
    if (
      (!isTemporaryChat || usesManagedKeysOnly) &&
      syncStats?.apis?.blobv2 &&
      attachments &&
      Cookies.get("typingmindcloud_token")
    ) {
      draftAttachments
        .filter(
          (draftAttachment) =>
            !draftAttachment.sync &&
            draftAttachment.type !== ATTACHMENT_REF_TYPE &&
            !attachmentRegistry[draftAttachment.id] &&
            !pendingUploads.has(draftAttachment.id) &&
            !failedUploads.has(draftAttachment.id),
        )
        .forEach((draftAttachment) => {
          chatUploadsRef.current.queueUpload(draftAttachment, {
            temporary: true,
          });
        });
    }
  }, [
    draftAttachments,
    attachmentRegistry,
    attachments,
    syncStats,
    pendingUploads,
    failedUploads,
    isTemporaryChat,
    usesManagedKeysOnly,
  ]);
  const messageIndex = searchTarget?.messageIndex ?? -1;
  useEffect(() => {
    if (int && preloadChatData?.messages && messageIndex !== -1) {
      const messages = preloadChatData.messages;
      _ViewlSRef.current?.setVisibleMessagesRange({
        start: Math.max(messageIndex - parseInt(int / 2), 0),
        end: Math.min(messageIndex + parseInt(int / 2), messages.length - 1),
      });
      setTimeout(() => {
        document.getElementById("highlighted-message")?.scrollIntoView({
          behavior: "smooth",
        });
      }, 100);
    }
  }, [preloadChatData, messageIndex, int]);
  const activeBotAvatarURL = useMemo(
    () =>
      fallbackCharacter?.avatarURL ||
      modelInfo.iconUrl ||
      overrideBotAvatarURL ||
      undefined,
    [fallbackCharacter?.avatarURL, modelInfo.iconUrl, overrideBotAvatarURL],
  );
  const messageCharacterLimit = useMemo(() => {
    const mapped = charactersByMessageLimits
      .filter(
        (charactersByMessageLimit) =>
          charactersByMessageLimit.entity === LIMIT_BY.MODEL &&
          charactersByMessageLimit.entityID === modelInfo.id,
      )
      .map(
        (charactersByMessageLimit) => charactersByMessageLimit.rule.quantity,
      );
    const mapped2 = charactersByMessageLimits
      .filter(
        (charactersByMessageLimit) =>
          charactersByMessageLimit.entity === LIMIT_BY.CHARACTER &&
          charactersByMessageLimit.entityID === fallbackCharacter?.id,
      )
      .map(
        (charactersByMessageLimit) => charactersByMessageLimit.rule.quantity,
      );
    const mapped3 = charactersByMessageLimits
      .filter(
        (charactersByMessageLimit) =>
          charactersByMessageLimit.entity === LIMIT_BY.USER,
      )
      .map(
        (charactersByMessageLimit) => charactersByMessageLimit.rule.quantity,
      );
    const list = [
      ...mapped,
      ...mapped2,
      ...charactersByMessageLimits
        .filter(
          (charactersByMessageLimit) =>
            charactersByMessageLimit.entity === LIMIT_BY.ORG,
        )
        .map(
          (charactersByMessageLimit) => charactersByMessageLimit.rule.quantity,
        ),
      ...mapped3,
    ];
    return list.length ? Math.min(...list) : 0;
  }, [fallbackCharacter, charactersByMessageLimits, modelInfo]);
  const hasCharacterLimit = messageCharacterLimit > 0;
  const maxLength = hasCharacterLimit
    ? Math.max(
        messageCharacterLimit -
          countOutputSettingsChars({
            outputTone,
            outputLanguage,
            outputStyle,
            outputFormat,
            outputCustomInstructions,
          }),
        0,
      )
    : undefined;
  const enabledPlugins = useMemo(
    () =>
      Object.keys(enabledPluginsMap)
        .filter((pluginKey) => enabledPluginsMap[pluginKey]?.enabled)
        .filter(Boolean)
        .map((item) => allPlugins.find((plugin) => plugin.id === item))
        .filter(Boolean),
    [enabledPluginsMap, allPlugins],
  );
  const supportedReasoningEfforts = useMemo(() => {
    const providerInfoByID = getProviderInfoByID(modelInfo?.providerID);
    const providerApiType = getProviderApiType({
      providerInfo: providerInfoByID,
      apiType: modelInfo?.apiType,
    });
    const found = mergeByName(
      providerApiType?.supportedParameters || [],
      modelInfo?.supportedParameters || [],
    ).find((item) => item.name === "reasoningEffort");
    return Array.isArray(found?.options) ? found.options : null;
  }, [getProviderInfoByID, modelInfo]);
  const canToggleThinking =
    thinkingSupported &&
    (!supportedReasoningEfforts ||
      supportedReasoningEfforts.some((foundOption) => foundOption !== "none"));
  const updateThinkingOptions = useCallback(
    (options) => {
      const reasoningEffort = options?.reasoningEffort || null;
      const thinkingOptions = options?.enabled
        ? {
            enabled: true,
          }
        : null;
      setActiveThinkingOptions(thinkingOptions);
      setModelParameters((previousModelParameters) => ({
        ...previousModelParameters,
        reasoningEffort,
      }));
      if (isNewChat) {
        setThinkingOptions(thinkingOptions);
        setDefaultModelParameters((previousDefaultModelParameters) => ({
          ...previousDefaultModelParameters,
          reasoningEffort,
        }));
      }
    },
    [isNewChat, setDefaultModelParameters, setThinkingOptions],
  );
  const getEnabledPlugins = useMemo(
    () => (modelInfo.pluginSupported && activatePlugins ? enabledPlugins : []),
    [modelInfo, activatePlugins, enabledPlugins],
  );
  const usedToolNames = useMemo(
    () =>
      messages
        .filter((message) => message.tool_calls?.length)
        .map((message) => message.tool_calls)
        .flat()
        .map((item) => item?.function?.name)
        .filter(Boolean)
        .map((item) => allPlugins.find((plugin) => plugin.id === item))
        .map((item) =>
          Lodash.default.pick(item, [
            "id",
            "uuid",
            "title",
            "emoji",
            "iconURL",
          ]),
        ),
    [messages, allPlugins],
  );
  const activeModelParameters = useMemo(
    () => ({
      ...modelParameters,
      streaming,
      outputTone,
      outputLanguage,
      outputStyle,
      outputFormat,
      outputCustomInstructions,
      showOutputSettings,
      systemMessage,
      thinkingOptions: activeThinkingOptions,
    }),
    [
      modelParameters,
      streaming,
      outputTone,
      outputLanguage,
      outputStyle,
      outputFormat,
      outputCustomInstructions,
      showOutputSettings,
      systemMessage,
      activeThinkingOptions,
    ],
  );
  return {
    canToggleThinking,
    supportedReasoningEfforts,
    pluginsInUse: getEnabledPlugins,
    hasCharacterLimit,
    maxLength,
    messageIndex,
    activeBotAvatarURL,
    messageCharacterLimit,
    updateThinkingOptions,
    usedToolNames,
    activeModelParameters,
  };
}
