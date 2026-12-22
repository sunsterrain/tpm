import "../ui/ConfirmationButton.jsx";
import "../icons/InfoCircleIcon.jsx";
import "../icons/EditPencilIcon.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import "./ChatComposerViews/ChatHeader.jsx";
import "./ChatComposerViews/ConversationBody.jsx";
import "./ChatComposerViews/ComposerTextArea.jsx";
import "./ChatComposerViews/ComposerActions.jsx";
import "./ChatComposerViews/SendControls.jsx";
import { replaceFirstTextPart } from "../ChatPage.jsx";
import { AttachmentViewerProvider } from "../chat/AttachmentAndImageViewer.jsx";
import "../chat/AttachmentAndImageViewer.jsx";
import "../providers/ModelAndProviderIcons.jsx";
import "../attachments/PresignedResourceFetch.jsx";
import "../chat/AttachmentAndImageViewer.jsx";
import "../icons/ReactIconsMediumPack.jsx";
import "../MessageContent.jsx";
import "../Dialog.jsx";
import "../ChatStorage.jsx";
import "../data/BuiltInPluginCatalog.jsx";
import "../agents/MemoryCommandRuntime.jsx";
import "../ChatUtilities.jsx";
import ExampleChatData from "../data/ExampleChatData.jsx";
import "../data/SupportedLocaleCatalog.jsx";
import "../LocaleCookie.jsx";
import "../Account.jsx";
import "../ChatStorage.jsx";
import "../ModelResponse.jsx";
import "../attachments/SyncBlobPresigning.jsx";
import "../ModelResponse.jsx";
import "../ModelResponse.jsx";
import "../state/ClientCache.jsx";
import "../ModelResponse.jsx";
import "../agents/MemoryCommandRuntime.jsx";
import "../state/UuidUtilities.jsx";
import "../ProviderCatalog.jsx";
import "../providers/UsageLimitUtilities.jsx";
import "../ChatStorage.jsx";
import "../attachments/AttachmentContentBuilders.jsx";
import "../ui/InteractionHooks.jsx";
import "../plugins/OAuthClient.jsx";
import "../Session.jsx";
import "../agents/MemoryCommandRuntime.jsx";
import "../agents/SkillArchiveUtilities.jsx";
import "../plugins/PluginIdentity.jsx";
import "../attachments/FileFormatAndMimeUtilities.jsx";
import "../chat/AttachmentReferenceResolver.jsx";
import "../chat/ChatRuntimeContext.jsx";
import "../Session.jsx";
import "../state/ApplicationConstants.jsx";
import { OpenAIChatCompletionsAdapter } from "../providers/OpenAIChatCompletionsAdapter.jsx";
import "../providers/DefaultModelParametersHook.jsx";
import "../providers/ProviderSettingsHook.jsx";
import "../providers/InstalledModelsHook.jsx";
import {
  isChatFeatureEnabled,
  defaultSystemPrompt,
  defaultModelParameters as ChatUtilities_defaultModelParameters,
  getToolCallsFromMessage,
} from "../ChatUtilities.jsx";
import { ActivePromotionHook } from "../marketing/ActivePromotionHook.jsx";
import "react-hot-toast";
import { i18n as CoreI18n } from "@lingui/core";
import "@lingui/react";
import "js-cookie";
import "@sentry/browser";
import "react-tooltip";
import * as React from "react";
import "lodash";
import "next/router";
import "./useKeyboardShortcut.jsx";
import "./MessageUserAvatarButtonView.jsx";
import "react/jsx-runtime";
import "./ProjectInfo.jsx";
import "./ChatTitleMenuContainerView.jsx";
import "./PinnedCharacters.jsx";
import "./CurrentCharacter.jsx";
import "./DynamicContextResultsExpandButtonView.jsx";
import "./ContextLengthLimitButtonView.jsx";
import "./BingSearchIcon.jsx";
import "./FallbackSearchIcon.jsx";
import "./ApiKeyProviders.jsx";
import "./CorsErrorEnableProxyButtonView.jsx";
import "./BulkChatActions.jsx";
import "./DelayEnterView.jsx";
import "./EnabledPlugins.jsx";
import "./ChatSearch.jsx";
import "./AgentCombobox.jsx";
import "./PromptCombobox.jsx";
import "./VoiceInputButtonView.jsx";
import "./ToggleKbButtonView.jsx";
import "./ThinkingEffortButton.jsx";
import "./BackgroundModeButton.jsx";
import "./ChatRightPanelView.jsx";
import "./ModelSettingsDialog.jsx";
import "./ChatLimitsDialog.jsx";
import "./OutputSettingsDialogView.jsx";
import "./ToolCallDetails.jsx";
import "./SelectionPanel.jsx";
import "./SideChat.jsx";
import "./ChatSnapshotViewerDialogView.jsx";
import "./ShareArtifact.jsx";
import "./ResponseStatsDialog.jsx";
import "../components/ui/ContainerBox.jsx";
import "../components/ui/Stack.jsx";
import "../components/ui/Button.jsx";
import "../components/ui/Text.jsx";
import "../components/common/GrayCaption.jsx";
import "./ChatComposerHandlers/chatComposerHandler.jsx";
import "./ChatComposerHandlers/chatComposerCallback.jsx";
import { chatComposerMountEffect } from "./ChatComposerHandlers/chatComposerMountEffect.jsx";
import { chatComposerCallback2 } from "./ChatComposerHandlers/chatComposerCallback2.jsx";
import { chatComposerCallback3 } from "./ChatComposerHandlers/chatComposerCallback3.jsx";
import { chatComposerCallback4 } from "./ChatComposerHandlers/chatComposerCallback4.jsx";
import { chatComposerCallback5 } from "./ChatComposerHandlers/chatComposerCallback5.jsx";
import "./ChatComposerHandlers/chatComposerCallback6.jsx";
import { chatComposerHandler2 } from "./ChatComposerHandlers/chatComposerHandler2.jsx";
import "./ChatComposerHandlers/chatComposerHandler3.jsx";
import "./ChatComposerHandlers/appendReplyAndSubmit2.jsx";
import { chatComposerHandler4 } from "./ChatComposerHandlers/chatComposerHandler4.jsx";
import { chatComposerCallback7 } from "./ChatComposerHandlers/chatComposerCallback7.jsx";
import "./ChatComposerHandlers/chatComposerCallback8.jsx";
import "./ChatComposerHandlers/chatComposerCallback9.jsx";
import "./ChatComposerHandlers/chatComposerCallback10.jsx";
import "./ChatComposerHandlers/chatComposerCallback11.jsx";
import "./ChatComposerHandlers/chatComposerHandler5.jsx";
import "./ChatComposerSections/ChatConversationStarterItem.jsx";
import "./ChatComposerSections/ChatInputAttachmentList.jsx";
import "./ChatComposerSections/ChatComposerStack.jsx";
import "./ChatComposerSections/ChatInputActions.jsx";
import "./ChatComposerSections/InputRow.jsx";
import "./ChatComposerSections/ChatSpaceEndPart.jsx";
import "./ChatComposerSections/ChatComposerSection.jsx";
import "./ChatComposerSections/ChatComposerStack2.jsx";
import "./ChatComposerSections/ChatComposerChatRightPanelView.jsx";
import "./ChatComposerSections/ChatComposerStack3.jsx";
import "./ChatComposerSections/ChatModelInfoDialog.jsx";
import "./ChatComposerSections/ChatSpaceBackground.jsx";
import "./ChatComposerHooks/useChatComposerRenderAvatar.jsx";
import { useChatComposerPart } from "./ChatComposerHooks/useChatComposerPart.jsx";
import { useChatComposerPart2 } from "./ChatComposerHooks/useChatComposerPart2.jsx";
import { useChatComposerHandleExcludeFromContext } from "./ChatComposerHooks/useChatComposerHandleExcludeFromContext.jsx";
import "./ChatComposerHooks/useChatComposerClosePanel.jsx";
import "./ChatComposerHooks/useChatComposerPart3.jsx";
import "./ChatComposerHooks/useChatComposerFallbackCharacter.jsx";
import { useChatComposerPart4 } from "./ChatComposerHooks/useChatComposerPart4.jsx";
import { useChatComposerMaxLength } from "./ChatComposerHooks/useChatComposerMaxLength.jsx";
import { useChatComposerPart5 } from "./ChatComposerHooks/useChatComposerPart5.jsx";
import "./ChatComposerHooks/useChatComposerHandleMessageContentUpdate.jsx";
import "./ChatComposerHooks/useChatComposerHandleModelsSelected.jsx";
import "./ChatComposerHooks/useChatComposerIsDragActive.jsx";
import { useChatComposerAppendReplyAndSubmit } from "./ChatComposerHooks/useChatComposerAppendReplyAndSubmit.jsx";
import "./ChatComposerHooks/useChatComposerCharactersByMessageLimits.jsx";
import { useChatComposerSelectArtifact } from "./ChatComposerHooks/useChatComposerSelectArtifact.jsx";
import "./ChatComposerHooks/useChatComposerRenderAvatarResult.jsx";
import { useChatComposerPart6 } from "./ChatComposerHooks/useChatComposerPart6.jsx";
export function ChatComposer({
  chatID,
  overrideBotAvatarURL,
  setOpenBuy,
  onMessagesCountChanged,
  onTemporaryChatStarted = async () => {},
  onNewChatPersisted = async () => {},
  onNewChatRequested = () => {},
  onCreateNewChatInFolder = () => {},
  onNotification = () => {},
  onUnauthorized = () => {},
  sidebarOpen = true,
  sidebarWidth = 0,
  customBrandSection,
  useClientSideModel = true,
  preloadChatData,
  preloadUserData,
  defaultEdittingIndex = -1,
  onChatSelected,
  allowChangeModel,
  orgDefaultModel,
  welcomeMessage,
  showWelcomeMessage,
  chatFeatures,
  orgPrompts,
  footerMessage,
  onSpeechSettingClick,
  allowCustomModel,
  showBuyButton,
  onSidebarMenuClick,
  onCloseDesktopSidebar,
  orgModelSettings,
  systemCharacters,
  systemModels,
  searchTarget,
  authenticated,
  onUserProfileClick,
  defaultSelectedCharacter,
  allowResetCharacter = true,
  requireSelectCharacterBeforeChat,
  onGlobalModelSettingsClick,
  onOpenPluginsSetings,
  onForkChat,
  setOpenCharacterList,
  showNavBar = true,
  onOpenShareChatPopup,
  onExportChat,
  allowToShowCostEstimation,
  showFirstMsgTooltip,
  setShowFirstMsgTooltip,
  orgForcedCharacter,
  initialChatSystemMessage,
  chatController,
  setKBWelcomePopup,
  onRequestCloudLogin,
  onRestoreToNewChat,
  onOpenProjectSettings,
  onEditChatTitle,
  onDeleteChat,
  setCloudStorageExceedPopupData,
  onOpenManageSharedLinks,
}) {
  let value;
  let value2;
  let matches;
  let total_tokens;
  let matches2;
  let ActivePromotionHookResult = ActivePromotionHook();
  let { percentOff, endDateShort } = ActivePromotionHookResult || {};
  let [loading, setLoading] = React.useState(!!chatController?.getIsLoading());
  let [text, setText] = React.useState("");
  let [text2, setText2] = React.useState("");
  const selectArtifactResult = useChatComposerSelectArtifact({
    allowChangeModel,
    chatController,
    chatFeatures,
    chatID,
    defaultEdittingIndex,
    defaultSelectedCharacter,
    initialChatSystemMessage,
    onCloseDesktopSidebar,
    onUnauthorized,
    orgDefaultModel,
    preloadChatData,
    preloadUserData,
    sidebarOpen,
    sidebarWidth,
    systemCharacters,
  });
  MountEffectHook(() =>
    chatComposerMountEffect({
      _ViewlSRef: selectArtifactResult._ViewlSRef,
      callback11: selectArtifactResult.callback11,
      callback17: selectArtifactResult.isDragActiveResult.callback17,
      callback18,
      callback23,
      callback26,
      callback28,
      callback47,
      callback5: selectArtifactResult.charactersByMessageLimitsResult.callback5,
      chatController,
      content: selectArtifactResult.content,
      customModels2: selectArtifactResult.fallbackCharacterResult.customModels2,
      defaultModel: selectArtifactResult.fallbackCharacterResult.defaultModel,
      divRef5: selectArtifactResult.isDragActiveResult.divRef5,
      divRef6: selectArtifactResult.isDragActiveResult.divRef6,
      id: selectArtifactResult.id,
      isMissing7: selectArtifactResult.isDragActiveResult.isMissing7,
      messages: selectArtifactResult.messages,
      orgDefaultModel,
      orgModelSettings,
      preloadChatData,
      ref2: selectArtifactResult.charactersByMessageLimitsResult.ref2,
      ref4: selectArtifactResult.ref4,
      ref6: selectArtifactResult.isDragActiveResult.ref6,
      ref7: selectArtifactResult.isDragActiveResult.ref7,
      setAttachmentRegistry: selectArtifactResult.setAttachmentRegistry,
      setChatTitle: selectArtifactResult.setChatTitle,
      setCloudStorageExceedPopupData,
      setDefaultModel:
        selectArtifactResult.fallbackCharacterResult.setDefaultModel,
      setEstimatedCost: selectArtifactResult.setEstimatedCost,
      setLoading,
      setMessages: selectArtifactResult.setMessages,
      setState3: selectArtifactResult.charactersByMessageLimitsResult.setState3,
      setState4: selectArtifactResult.charactersByMessageLimitsResult.setState4,
      setState5: selectArtifactResult.charactersByMessageLimitsResult.setState5,
      setState6: selectArtifactResult.setState6,
    }),
  );
  React.useEffect(() => {
    if (selectArtifactResult.isDragActiveResult.query.message && chatID) {
      selectArtifactResult.handleMessageContentUpdateResult.handleMessageContentUpdate(
        selectArtifactResult.isDragActiveResult.query.message,
      );
      selectArtifactResult.isDragActiveResult.text6.replace(
        {
          pathname: "/",
        },
        undefined,
        {
          shallow: true,
        },
      );
    }
  }, [
    chatID,
    selectArtifactResult.isDragActiveResult.query.message,
    selectArtifactResult.isDragActiveResult.text6,
    selectArtifactResult.handleMessageContentUpdateResult
      .handleMessageContentUpdate,
  ]);
  const maxLengthResult = useChatComposerMaxLength({
    _ViewlSRef: selectArtifactResult._ViewlSRef,
    ...selectArtifactResult.charactersByMessageLimitsResult,
    allPlugins: selectArtifactResult.allPlugins,
    attachmentRegistry: selectArtifactResult.attachmentRegistry,
    chatFeatures,
    ...selectArtifactResult.fallbackCharacterResult,
    int: selectArtifactResult.int,
    isMissing5: selectArtifactResult.isDragActiveResult.isMissing5,
    isNewChat: selectArtifactResult.isNewChat,
    isTemporaryChat: selectArtifactResult.isTemporaryChat,
    messages: selectArtifactResult.messages,
    modelParameters: selectArtifactResult.modelParameters,
    overrideBotAvatarURL,
    preloadChatData,
    ref4: selectArtifactResult.ref4,
    searchTarget,
    setModelParameters: selectArtifactResult.setModelParameters,
    setState9: selectArtifactResult.setState9,
    state6: selectArtifactResult.state6,
    state9: selectArtifactResult.state9,
    streaming3: selectArtifactResult.streaming3,
    syncSettingsEnabledMap: selectArtifactResult.syncSettingsEnabledMap,
    systemMessage2: selectArtifactResult.systemMessage2,
  });
  let callback18 = () => {
    let elements = document.querySelectorAll(
      ".dynamic-chat-content-container > *",
    );
    if (elements.length === 0)
      return void selectArtifactResult.charactersByMessageLimitsResult.setCount(
        1,
      );
    let offsetHeight =
        selectArtifactResult.isDragActiveResult.divRef6.current?.offsetHeight ||
        0,
      clientHeight = selectArtifactResult.divRef3.current?.clientHeight || 0,
      element = elements[elements.length - 1];
    selectArtifactResult.charactersByMessageLimitsResult.setCount(
      Math.max(
        1,
        Math.min(
          clientHeight - offsetHeight - (element?.offsetHeight || 0) - 100,
          window.innerHeight,
        ),
      ),
    );
  };
  useChatComposerPart5({
    ...selectArtifactResult.isDragActiveResult,
    callback9: selectArtifactResult.handleMessageContentUpdateResult.callback9,
    canUseTemporaryChats: selectArtifactResult.canUseTemporaryChats,
    chatController,
    chatID,
    ...selectArtifactResult.fallbackCharacterResult,
    inert: selectArtifactResult.charactersByMessageLimitsResult.inert,
    isTemporaryChat: selectArtifactResult.isTemporaryChat,
    persisted: selectArtifactResult.persisted,
    setActivatePlugins:
      selectArtifactResult.charactersByMessageLimitsResult.setActivatePlugins,
    setFlag12: selectArtifactResult.setFlag12,
    setIsTemporaryChat: selectArtifactResult.setIsTemporaryChat,
    state9: selectArtifactResult.state9,
    value25: maxLengthResult.value25,
    value26: maxLengthResult.value26,
  });
  let callback19 = React.useCallback(() => {
    selectArtifactResult.int &&
      selectArtifactResult._ViewlSRef.current?.setVisibleMessagesRange({
        start: Math.max(
          selectArtifactResult.messages.length - selectArtifactResult.int,
          0,
        ),
        end: 1 / 0,
      });
  }, [selectArtifactResult.int, selectArtifactResult.messages]);
  let callback20 = (value6) =>
    !!value6 &&
    !!selectArtifactResult.fallbackCharacterResult.installedModels.find(
      (installedModel) => installedModel.id === value6.id,
    ) &&
    (!orgModelSettings || !!orgModelSettings[value6.id]);
  let value27 = callback20(
    (value = selectArtifactResult.fallbackCharacterResult.getModelInfo(
      selectArtifactResult.fallbackCharacterResult.modelInfo.fastCheapFallback,
    )),
  )
    ? value
    : selectArtifactResult.fallbackCharacterResult.modelInfo;
  let value28 =
    ((value2 = selectArtifactResult.fallbackCharacterResult.getModelInfo(
      selectArtifactResult.charactersByMessageLimitsResult.metadata
        ?.chatTitleGenerationModel ||
        selectArtifactResult.titleGenerationSettings?.model,
    )),
    selectArtifactResult.isDragActiveResult.isMissing5
      ? callback20(value2)
        ? value2
        : value27
      : value2 || value27);
  let showModelPicker =
    isChatFeatureEnabled("showSideChatModel", chatFeatures) &&
    isChatFeatureEnabled("modelSettings", chatFeatures);
  let value29 = (() => {
    if (!showModelPicker)
      return selectArtifactResult.fallbackCharacterResult.modelInfo;
    let modelInfo2 = selectArtifactResult.fallbackCharacterResult.getModelInfo(
      selectArtifactResult.value19?.model,
    );
    return selectArtifactResult.isDragActiveResult.isMissing5
      ? callback20(modelInfo2)
        ? modelInfo2
        : selectArtifactResult.fallbackCharacterResult.modelInfo
      : modelInfo2 || selectArtifactResult.fallbackCharacterResult.modelInfo;
  })();
  let handleGetAIResponse = async ({ prompt, content: content2 }) => {
    let items;
    if (
      -1 === selectArtifactResult.charactersByMessageLimitsResult.edittingIndex
    )
      items = selectArtifactResult.messages.concat({
        role: "user",
        content: content2,
      });
    else {
      let message =
        selectArtifactResult.messages[
          selectArtifactResult.charactersByMessageLimitsResult.edittingIndex
        ];
      if (!message) return;
      items = selectArtifactResult.messages
        .slice(
          0,
          selectArtifactResult.charactersByMessageLimitsResult.edittingIndex,
        )
        .concat({
          ...message,
          content: replaceFirstTextPart(message.content, content2),
        });
    }
    items = items.concat({
      role: "user",
      content: prompt,
    });
    return await callback23({
      metadata: {
        type: "GEN_CANVAS_RESPONSE",
      },
    }).getFirstResponseMessage({
      model: selectArtifactResult.fallbackCharacterResult.modelInfo.id,
      historyMessages: items,
    });
  };
  const part2 = useChatComposerPart2({
    fallbackCharacter:
      selectArtifactResult.fallbackCharacterResult.fallbackCharacter,
    fallbackModel: selectArtifactResult.fallbackCharacterResult.fallbackModel,
    firstAssistantMessage:
      selectArtifactResult.charactersByMessageLimitsResult
        .firstAssistantMessage,
    getLatestUserMemories: selectArtifactResult.getLatestUserMemories,
    systemCharacters,
    userCharacters: selectArtifactResult.fallbackCharacterResult.userCharacters,
  });
  let value31 = React.useCallback(
    (items) =>
      chatComposerCallback2(
        {
          chatController,
        },
        items,
      ),
    [chatController],
  );
  let isMissing9 = !!selectArtifactResult.fallbackCharacterResult.value7;
  let value32 = useClientSideModel || isMissing9;
  let callback23 = React.useCallback(
    (...args) =>
      chatComposerCallback3(
        {
          allPlugins: selectArtifactResult.allPlugins,
          callback22: part2.callback22,
          chatController,
          chatID,
          contextSummarySettings:
            selectArtifactResult.charactersByMessageLimitsResult
              .contextSummarySettings,
          findCharacterByID:
            selectArtifactResult.fallbackCharacterResult.findCharacterByID,
          getClientSideMCPClient: selectArtifactResult.getClientSideMCPClient,
          getModelInfo:
            selectArtifactResult.fallbackCharacterResult.getModelInfo,
          getProviderWithSettingsByID:
            selectArtifactResult.fallbackCharacterResult
              .getProviderWithSettingsByID,
          helper: part2.helper,
          helper2: part2.helper2,
          helper3: part2.helper3,
          mcpConnections: selectArtifactResult.mcpConnections,
          modelsSettings2:
            selectArtifactResult.fallbackCharacterResult.modelsSettings2,
          pluginOAuthTokens: selectArtifactResult.pluginOAuthTokens,
          userPluginSettings:
            selectArtifactResult.charactersByMessageLimitsResult
              .userPluginSettings,
          value26: maxLengthResult.value26,
          value30: part2.value30,
          value31,
          value32,
        },
        ...args,
      ),
    [
      selectArtifactResult.getClientSideMCPClient,
      selectArtifactResult.mcpConnections,
      chatID,
      selectArtifactResult.allPlugins,
      selectArtifactResult.fallbackCharacterResult.findCharacterByID,
      part2.callback22,
      selectArtifactResult.fallbackCharacterResult.getModelInfo,
      selectArtifactResult.pluginOAuthTokens,
      selectArtifactResult.charactersByMessageLimitsResult.userPluginSettings,
      value31,
      chatController,
      maxLengthResult.value26.systemMessage,
      value32,
      selectArtifactResult.fallbackCharacterResult.getProviderWithSettingsByID,
      selectArtifactResult.fallbackCharacterResult.modelsSettings2,
      selectArtifactResult.charactersByMessageLimitsResult
        .contextSummarySettings,
      part2.value30,
    ],
  );
  let callback24 = React.useCallback(
    ({ modelID }) => {
      if (
        OpenAIChatCompletionsAdapter(
          selectArtifactResult.fallbackCharacterResult.fallbackCharacter,
        )
      )
        return maxLengthResult.value26;
      let modelsSettings2Entry =
        selectArtifactResult.fallbackCharacterResult.modelsSettings2[modelID];
      if (modelsSettings2Entry?.overrideGlobalParams) {
        let modelParameters2 = modelsSettings2Entry.modelParameters || {};
        return {
          ...ChatUtilities_defaultModelParameters,
          ...modelParameters2,
          outputTone: maxLengthResult.value26.outputTone,
          outputLanguage: maxLengthResult.value26.outputLanguage,
          outputStyle: maxLengthResult.value26.outputStyle,
          outputFormat: maxLengthResult.value26.outputFormat,
          outputCustomInstructions:
            maxLengthResult.value26.outputCustomInstructions,
          streaming: modelParameters2.streaming ?? true,
          systemMessage: modelParameters2.systemMessage ?? defaultSystemPrompt,
        };
      }
      return maxLengthResult.value26;
    },
    [
      selectArtifactResult.fallbackCharacterResult.fallbackCharacter,
      maxLengthResult.value26,
      selectArtifactResult.fallbackCharacterResult.modelsSettings2,
    ],
  );
  let callback25 = React.useCallback(() => {
    selectArtifactResult.callback((items) => {
      let value6 = items.findLastIndex(
        (item) => item.role === "user" || item.role === "tool",
      );
      return items.slice(0, value6 + 1);
    });
  }, [selectArtifactResult.callback]);
  let callback26 = React.useCallback(
    (value6) =>
      value6.code === "model_not_found"
        ? selectArtifactResult.isDragActiveResult.isMissing5
          ? CoreI18n._({
              id: "U3Uwvd",
            })
          : CoreI18n._({
              id: "wzJYHg",
            })
        : value6.message,
    [selectArtifactResult.isDragActiveResult.isMissing5],
  );
  let callback27 = React.useCallback(
    (...args) =>
      chatComposerCallback4(
        {
          callback23,
          callback24,
          callback26,
          chatController,
          chatID,
          currentFolder:
            selectArtifactResult.fallbackCharacterResult.currentFolder,
          enableBackgroundMode: selectArtifactResult.enableBackgroundMode,
          enableKB: selectArtifactResult.enableKB,
          enhancedRendering:
            selectArtifactResult.charactersByMessageLimitsResult
              .enhancedRendering,
          fallbackCharacter:
            selectArtifactResult.fallbackCharacterResult.fallbackCharacter,
          isMissing6: selectArtifactResult.isDragActiveResult.isMissing6,
          items5: maxLengthResult.items5,
          queueDelaySeconds: selectArtifactResult.queueDelaySeconds,
          state9: selectArtifactResult.state9,
          value10: selectArtifactResult.charactersByMessageLimitsResult.value10,
          value20:
            selectArtifactResult.handleMessageContentUpdateResult.value20,
        },
        ...args,
      ),
    [
      selectArtifactResult.isDragActiveResult.isMissing6,
      selectArtifactResult.fallbackCharacterResult.fallbackCharacter,
      chatID,
      callback23,
      selectArtifactResult.fallbackCharacterResult.currentFolder,
      selectArtifactResult.charactersByMessageLimitsResult.value10,
      selectArtifactResult.enableKB,
      maxLengthResult.items5,
      callback24,
      callback26,
      selectArtifactResult.state9,
      selectArtifactResult.enableBackgroundMode,
      chatController,
      selectArtifactResult.queueDelaySeconds,
      selectArtifactResult.handleMessageContentUpdateResult.value20,
      selectArtifactResult.charactersByMessageLimitsResult.enhancedRendering,
    ],
  );
  let callback28 = React.useCallback(
    (...args) =>
      chatComposerCallback5(
        {
          autoSpeech:
            selectArtifactResult.charactersByMessageLimitsResult.autoSpeech,
          callback13: selectArtifactResult.callback13,
          callback25,
          callback26,
          callback41,
          chatID,
          id: selectArtifactResult.id,
          onMessagesCountChanged,
          onNotification,
          ref: selectArtifactResult.ref,
          setDeltaMessage: selectArtifactResult.setDeltaMessage,
          setInputQueue: selectArtifactResult.setInputQueue,
          setPlugin: selectArtifactResult.setPlugin,
          setPluginOAuthTokens: selectArtifactResult.setPluginOAuthTokens,
          setResults: selectArtifactResult.setResults,
          setSkippedMessagesCount:
            selectArtifactResult.charactersByMessageLimitsResult
              .setSkippedMessagesCount,
          setState11: selectArtifactResult.setState11,
          setText,
          setText2,
          showNextLatestArtifact: selectArtifactResult.showNextLatestArtifact,
          soundMode:
            selectArtifactResult.charactersByMessageLimitsResult.soundMode,
        },
        ...args,
      ),
    [
      selectArtifactResult.charactersByMessageLimitsResult.autoSpeech,
      callback25,
      onMessagesCountChanged,
      onNotification,
      selectArtifactResult.setPluginOAuthTokens,
      selectArtifactResult.showNextLatestArtifact,
      selectArtifactResult.charactersByMessageLimitsResult.soundMode,
      selectArtifactResult.callback13,
      chatID,
      callback26,
    ],
  );
  const part4 = useChatComposerPart4({
    authenticated,
    callback: selectArtifactResult.callback,
    callback10: selectArtifactResult.callback10,
    callback23,
    callback27,
    callback28,
    chatController,
    chatID,
    ...selectArtifactResult.charactersByMessageLimitsResult,
    ...selectArtifactResult.fallbackCharacterResult,
    enableBackgroundMode: selectArtifactResult.enableBackgroundMode,
    enableKB: selectArtifactResult.enableKB,
    i18n: selectArtifactResult.isDragActiveResult.i18n,
    inputQueue: selectArtifactResult.inputQueue,
    isMissing6: selectArtifactResult.isDragActiveResult.isMissing6,
    items5: maxLengthResult.items5,
    onUnauthorized,
    queueDelaySeconds: selectArtifactResult.queueDelaySeconds,
    setInputQueue: selectArtifactResult.setInputQueue,
    setPlugin: selectArtifactResult.setPlugin,
    setText,
    setText2,
    state9: selectArtifactResult.state9,
    value20: selectArtifactResult.handleMessageContentUpdateResult.value20,
    value26: maxLengthResult.value26,
  });
  let callback37 = (...args) =>
    chatComposerHandler2(
      {
        callback: selectArtifactResult.callback,
        callback44,
        chatController,
        handleMessageContentUpdate:
          selectArtifactResult.handleMessageContentUpdateResult
            .handleMessageContentUpdate,
        messages: selectArtifactResult.messages,
        setEdittingIndex:
          selectArtifactResult.charactersByMessageLimitsResult.setEdittingIndex,
        setState3:
          selectArtifactResult.charactersByMessageLimitsResult.setState3,
      },
      ...args,
    );
  const { appendReplyAndSubmit, callback38, callback40 } =
    useChatComposerAppendReplyAndSubmit({
      ...selectArtifactResult.charactersByMessageLimitsResult,
      callback: selectArtifactResult.callback,
      callback10: selectArtifactResult.callback10,
      callback13: selectArtifactResult.callback13,
      ...selectArtifactResult.isDragActiveResult,
      callback19,
      callback21: part2.callback21,
      callback22: part2.callback22,
      callback23,
      ...part4,
      callback37,
      callback9:
        selectArtifactResult.handleMessageContentUpdateResult.callback9,
      character: selectArtifactResult.character,
      chatController,
      chatID,
      chatTitle: selectArtifactResult.chatTitle,
      content: selectArtifactResult.content,
      enableBackgroundMode: selectArtifactResult.enableBackgroundMode,
      ...selectArtifactResult.fallbackCharacterResult,
      flag11: selectArtifactResult.flag11,
      handleMessageContentUpdate:
        selectArtifactResult.handleMessageContentUpdateResult
          .handleMessageContentUpdate,
      isTemporaryChat: selectArtifactResult.isTemporaryChat,
      loading,
      matches4: selectArtifactResult.closePanelResult.matches4,
      messages: selectArtifactResult.messages,
      onNewChatPersisted,
      onTemporaryChatStarted,
      persisted: selectArtifactResult.persisted,
      ref4: selectArtifactResult.ref4,
      setPersisted: selectArtifactResult.setPersisted,
      setShowFirstMsgTooltip,
      setState: selectArtifactResult.setState,
      streaming3: selectArtifactResult.streaming3,
      titleGenerationSettings: selectArtifactResult.titleGenerationSettings,
      value26: maxLengthResult.value26,
      value28,
      value32,
    });
  let callback41 = () => {
    setTimeout(() => {
      let elements = document.querySelectorAll(".tts-play-button");
      if (!elements.length) return;
      let element = elements[elements.length - 1];
      element && element.click();
    }, 200);
  };
  let os = async () => {
    selectArtifactResult.isDragActiveResult.callback15(null);
  };
  let handleRegenerate = async () => {
    part4.callback33() &&
      selectArtifactResult.messages.length !== 0 &&
      callback44({
        index: selectArtifactResult.messages.length - 1,
      });
  };
  React.useEffect(() => {
    setTimeout(() => {
      callback18();
    }, 0);
  }, [selectArtifactResult.messages]);
  let helper4 = () => {
    if (!selectArtifactResult.charactersByMessageLimitsResult.ref2.current) {
      selectArtifactResult.handleMessageContentUpdateResult.handleMessageContentUpdate(
        "",
      );
      selectArtifactResult.charactersByMessageLimitsResult.setState3([]);
      selectArtifactResult.charactersByMessageLimitsResult.setEdittingIndex(-1);
    }
  };
  let helper5 = async () => {
    try {
      chatController.stopAllGenerators();
    } catch (error) {}
    chatController.setLoading(false);
  };
  let value34 = React.useCallback(() => {
    chatController.clearContext();
    selectArtifactResult.charactersByMessageLimitsResult.setSkippedMessagesCount(
      0,
    );
    selectArtifactResult.callback13();
    callback19();
    setTimeout(() => {
      selectArtifactResult.isDragActiveResult.callback17();
    }, 200);
  }, [
    chatController,
    selectArtifactResult.isDragActiveResult.callback17,
    callback19,
    selectArtifactResult.callback13,
  ]);
  let callback42 = (value6) =>
    chatComposerHandler4(
      {
        callback17: selectArtifactResult.isDragActiveResult.callback17,
        callback43,
        content: selectArtifactResult.content,
        handleMessageContentUpdate:
          selectArtifactResult.handleMessageContentUpdateResult
            .handleMessageContentUpdate,
        ref6: selectArtifactResult.isDragActiveResult.ref6,
      },
      value6,
    );
  let callback43 = ({ promptRange } = {}) => {
    let value6 =
        selectArtifactResult.isDragActiveResult.ref6.current?.value || "",
      start = promptRange
        ? promptRange.start
        : (selectArtifactResult.isDragActiveResult.ref6.current
            ?.selectionStart || 0) + 1,
      end = promptRange ? promptRange.end : value6.length,
      index = value6.indexOf("{{", start),
      value14 = -1 === index ? -1 : value6.indexOf("}}", index);
    return (
      -1 !== index &&
      -1 !== value14 &&
      value14 + 2 <= end &&
      (selectArtifactResult.isDragActiveResult.ref6.current.setSelectionRange(
        index,
        value14 + 2,
        "forward",
      ),
      true)
    );
  };
  let value35 = React.useCallback(
    (value6) => {
      chatController.deleteMessageByUUID(value6);
    },
    [chatController],
  );
  let callback44 = React.useCallback(
    (...args) =>
      chatComposerCallback7(
        {
          callback: selectArtifactResult.callback,
          callback31: part4.callback31,
          callback32: part4.callback32,
          loading,
          matches7: selectArtifactResult.isDragActiveResult.matches7,
          messages: selectArtifactResult.messages,
          value26: maxLengthResult.value26,
        },
        ...args,
      ),
    [
      part4.callback32,
      selectArtifactResult.isDragActiveResult.matches7,
      part4.callback31,
      selectArtifactResult.messages,
      loading,
      selectArtifactResult.callback,
      maxLengthResult.value26,
    ],
  );
  let value36 = React.useCallback(
    (value6) => {
      let index = selectArtifactResult.messages.findIndex(
        (message) => message.uuid === value6.uuid,
      );
      -1 !== index &&
        callback44({
          index: index,
        });
    },
    [callback44, selectArtifactResult.messages],
  );
  let value37 = React.useCallback(
    ({ messageUUID, exclude }) => {
      chatController.excludeMessagesFromContext({
        messageUUIDs: [messageUUID],
        exclude,
      });
    },
    [chatController],
  );
  const { callback45, value38 } = useChatComposerPart({
    attachmentRegistry: selectArtifactResult.attachmentRegistry,
    callback: selectArtifactResult.callback,
    callback17: selectArtifactResult.isDragActiveResult.callback17,
    ref2: selectArtifactResult.charactersByMessageLimitsResult.ref2,
    ref6: selectArtifactResult.isDragActiveResult.ref6,
    setContent: selectArtifactResult.setContent,
    setEdittingIndex:
      selectArtifactResult.charactersByMessageLimitsResult.setEdittingIndex,
    setState3: selectArtifactResult.charactersByMessageLimitsResult.setState3,
  });
  let value39 = React.useCallback(() => {
    callback45(
      selectArtifactResult.messages.findIndex(
        (message) => message.role === "user",
      ),
    );
    selectArtifactResult.callback12();
  }, [
    selectArtifactResult.messages,
    callback45,
    selectArtifactResult.callback12,
  ]);
  let handlePluginClick = React.useCallback(
    (value6) => {
      onOpenPluginsSetings(value6);
    },
    [onOpenPluginsSetings],
  );
  let value40 = React.useCallback(({ toolCall, message }) => {
    selectArtifactResult.setIsOpen5({
      toolCall,
      message,
    });
  }, []);
  let value41 = React.useCallback((response2) => {
    selectArtifactResult.setResponse(response2);
  }, []);
  const handleExcludeFromContextResult =
    useChatComposerHandleExcludeFromContext({
      callback: selectArtifactResult.callback,
      chatController,
      messages: selectArtifactResult.messages,
      selectedMessageUUIDs: selectArtifactResult.selectedMessageUUIDs,
      setIsOpen3:
        selectArtifactResult.charactersByMessageLimitsResult.setIsOpen3,
      setSelectMode: selectArtifactResult.setSelectMode,
      setSelectedMessageUUIDs: selectArtifactResult.setSelectedMessageUUIDs,
    });
  let helper6 = (items) => {
    selectArtifactResult.charactersByMessageLimitsResult.setState3([
      ...selectArtifactResult.charactersByMessageLimitsResult.state3,
      ...items,
    ]);
    selectArtifactResult.isDragActiveResult.callback17();
  };
  let callback47 = () =>
    (selectArtifactResult.charactersByMessageLimitsResult.exampleChats?.length
      ? selectArtifactResult.charactersByMessageLimitsResult.exampleChats
      : ExampleChatData.chats
    )
      .map((item) => item.chatID)
      .includes(chatID);
  let value43 = React.useCallback(() => {
    setTimeout(() => {
      part4.callback34();
      selectArtifactResult.isDragActiveResult.callback17();
    }, 500);
  }, [selectArtifactResult.isDragActiveResult.callback17]);
  let dy = React.useMemo(
    () =>
      isChatFeatureEnabled("textToSpeech", chatFeatures) &&
      selectArtifactResult.fallbackCharacterResult.fallbackCharacter
        ?.speechSettings?.speechSource !== "disabled",
    [
      chatFeatures,
      selectArtifactResult.fallbackCharacterResult.fallbackCharacter,
    ],
  );
  let helper7 = async (value6, value14) => {
    if (value6?.type === "model") {
      selectArtifactResult.isDragActiveResult.callback16(value6.id);
      selectArtifactResult.fallbackCharacterResult.setSelectedMultimodelIDs([
        value6.id,
      ]);
      setTimeout(() => {
        selectArtifactResult.isDragActiveResult.callback17();
      }, 400);
      return;
    }
    if (value6?.action) {
      selectArtifactResult.content === "/" &&
        selectArtifactResult.handleMessageContentUpdateResult.handleMessageContentUpdate(
          "",
        );
      value6.action === "open-prompt-library"
        ? selectArtifactResult.charactersByMessageLimitsResult.setFlag6(true)
        : value6.action === "open-ai-characters"
          ? selectArtifactResult.charactersByMessageLimitsResult.setFlag4(true)
          : value6.action === "open-output-settings"
            ? selectArtifactResult.charactersByMessageLimitsResult.setIsOpen(
                true,
              )
            : value6.action === "upload-files"
              ? selectArtifactResult.ref5.current?.click()
              : value6.action === "voice-input"
                ? selectArtifactResult.setFlag12(true)
                : value6.action === "open-editor" &&
                  selectArtifactResult.closePanelResult.callback7();
      return;
    }
    value6.type === "prompt"
      ? callback42(value6)
      : value6.type === "character"
        ? onNewChatRequested({
            character: value6,
          })
        : setTimeout(() => {
            onChatSelected(value6, {
              search: value14,
            });
          }, 100);
  };
  let callback48 = React.useCallback(
    (value6) => {
      let message = selectArtifactResult.messages[value6];
      message &&
        selectArtifactResult._ViewlSRef.current?.scrollToMessageUUID(
          message.uuid,
        );
    },
    [selectArtifactResult.messages],
  );
  let content3 =
    selectArtifactResult.deltaMessage?.content ||
    selectArtifactResult.deltaMessage?.reasoning_content ||
    selectArtifactResult.deltaMessage?.function_call ||
    selectArtifactResult.deltaMessage?.tool_calls;
  let value44 =
    ((matches =
      selectArtifactResult.isDragActiveResult.message2?.role === "assistant" &&
      selectArtifactResult.isDragActiveResult.message2.finish === "length" &&
      !getToolCallsFromMessage(selectArtifactResult.isDragActiveResult.message2)
        ?.length),
    (matches2 =
      (total_tokens =
        selectArtifactResult.isDragActiveResult.message2?.usage?.total_tokens) >
        0 &&
      selectArtifactResult.fallbackCharacterResult.modelInfo.contextLength >
        0 &&
      total_tokens <
        selectArtifactResult.fallbackCharacterResult.modelInfo.contextLength),
    !loading && !content3 && matches && matches2);
  const { value58 } = useChatComposerPart6({
    ActivePromotionHookResult,
    allowChangeModel,
    allowCustomModel,
    allowResetCharacter,
    allowToShowCostEstimation,
    appendReplyAndSubmit,
    callback23,
    callback24,
    callback26,
    callback27,
    callback37,
    callback38,
    callback40,
    callback42,
    callback43,
    callback45,
    callback47,
    callback48,
    chatController,
    chatFeatures,
    chatID,
    content3,
    customBrandSection,
    dy,
    endDateShort,
    footerMessage,
    handleExcludeFromContextResult,
    handleGetAIResponse,
    handlePluginClick,
    handleRegenerate,
    helper4,
    helper5,
    helper6,
    helper7,
    initialChatSystemMessage,
    loading,
    maxLengthResult,
    onCreateNewChatInFolder,
    onDeleteChat,
    onEditChatTitle,
    onExportChat,
    onForkChat,
    onGlobalModelSettingsClick,
    onNewChatRequested,
    onNotification,
    onOpenManageSharedLinks,
    onOpenPluginsSetings,
    onOpenProjectSettings,
    onOpenShareChatPopup,
    onRequestCloudLogin,
    onRestoreToNewChat,
    onSidebarMenuClick,
    onSpeechSettingClick,
    onUserProfileClick,
    orgForcedCharacter,
    orgModelSettings,
    orgPrompts,
    os,
    part2,
    part4,
    percentOff,
    preloadChatData,
    requireSelectCharacterBeforeChat,
    searchTarget,
    selectArtifactResult,
    setKBWelcomePopup,
    setOpenBuy,
    setOpenCharacterList,
    showBuyButton,
    showFirstMsgTooltip,
    showModelPicker,
    showNavBar,
    showWelcomeMessage,
    sidebarOpen,
    systemCharacters,
    systemModels,
    text,
    text2,
    useClientSideModel,
    value29,
    value32,
    value34,
    value35,
    value36,
    value37,
    value38,
    value39,
    value40,
    value41,
    value43,
    value44,
    welcomeMessage,
  });
  return (
    <AttachmentViewerProvider
      attachmentRegistry={selectArtifactResult.attachmentRegistry}
      onViewAttachment={
        selectArtifactResult.closePanelResult.handleViewAttachment
      }
      onViewImage={selectArtifactResult.closePanelResult.handleViewImage}
    >
      {value58}
    </AttachmentViewerProvider>
  );
}
