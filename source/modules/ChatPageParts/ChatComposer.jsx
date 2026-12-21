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
import "./ChatComposerHandlers/appendReplyAndSubmit.jsx";
import { chatComposerHandler4 } from "./ChatComposerHandlers/chatComposerHandler4.jsx";
import { chatComposerCallback7 } from "./ChatComposerHandlers/chatComposerCallback7.jsx";
import "./ChatComposerHandlers/chatComposerCallback8.jsx";
import "./ChatComposerHandlers/chatComposerCallback9.jsx";
import "./ChatComposerHandlers/chatComposerCallback10.jsx";
import "./ChatComposerHandlers/chatComposerCallback11.jsx";
import "./ChatComposerHandlers/chatComposerHandler5.jsx";
import "./ChatComposerSections/ChatConversationStarterItem.jsx";
import "./ChatComposerSections/ChatInputAttachmentList.jsx";
import "./ChatComposerSections/ChatComposerSection.jsx";
import "./ChatComposerSections/ChatInputActions.jsx";
import "./ChatComposerSections/InputRow.jsx";
import "./ChatComposerSections/ChatSpaceEndPart.jsx";
import "./ChatComposerSections/ChatComposerSection2.jsx";
import "./ChatComposerSections/ChatComposerStack.jsx";
import "./ChatComposerSections/ChatComposerChatRightPanelView.jsx";
import "./ChatComposerSections/ChatComposerSection3.jsx";
import "./ChatComposerSections/ChatModelInfoDialog.jsx";
import "./ChatComposerSections/ChatPromptPreviewDialog.jsx";
import "./ChatComposerSections/ChatSpaceBackground.jsx";
import "./ChatComposerHooks/useChatComposerRenderAvatar.jsx";
import { useChatComposerPart } from "./ChatComposerHooks/useChatComposerPart.jsx";
import { useChatComposerPart2 } from "./ChatComposerHooks/useChatComposerPart2.jsx";
import { useChatComposerHandleExcludeFromContext } from "./ChatComposerHooks/useChatComposerHandleExcludeFromContext.jsx";
import "./ChatComposerHooks/useChatComposerClosePanel.jsx";
import "./ChatComposerHooks/useChatComposerFallbackCharacter.jsx";
import { useChatComposerPart3 } from "./ChatComposerHooks/useChatComposerPart3.jsx";
import "./ChatComposerHooks/useChatComposerPart4.jsx";
import { useChatComposerMaxLength } from "./ChatComposerHooks/useChatComposerMaxLength.jsx";
import { useChatComposerPart5 } from "./ChatComposerHooks/useChatComposerPart5.jsx";
import "./ChatComposerHooks/useChatComposerHandleMessageContentUpdate.jsx";
import "./ChatComposerHooks/useChatComposerHandleModelsSelected.jsx";
import { useChatComposerAppendReplyAndSubmit } from "./ChatComposerHooks/useChatComposerAppendReplyAndSubmit.jsx";
import "./ChatComposerHooks/useChatComposerCharactersByMessageLimits.jsx";
import { useChatComposerIsDragActive } from "./ChatComposerHooks/useChatComposerIsDragActive.jsx";
import { useChatComposerSelectArtifact } from "./ChatComposerHooks/useChatComposerSelectArtifact.jsx";
import { useChatComposerRenderAvatarResult } from "./ChatComposerHooks/useChatComposerRenderAvatarResult.jsx";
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
  const {
    allPlugins,
    artifactVersions,
    artifactsGroupsMap,
    attachmentRegistry,
    callback,
    callback8,
    canUseTemporaryChats,
    character,
    charactersByMessageLimitsResult,
    chatTitle,
    closePanelResult,
    content,
    contentWidth3,
    deltaMessage,
    enableBackgroundMode,
    enableFloatingToolbar2,
    enableKB,
    estimatedCost,
    fallbackCharacterResult,
    flag,
    flag10,
    flag11,
    flag12,
    flag2,
    flag8,
    getClientSideMCPClient,
    getLatestUserMemories,
    handleMessageContentUpdateResult,
    hiddenInputActions,
    id,
    inputQueue,
    int,
    isChatFeatureEnabledResult,
    isMissing3,
    isNewChat,
    isOpen4,
    isOpen5,
    isOpen6,
    isOpen7,
    isTemporaryChat,
    items3,
    matches6,
    mcpConnections,
    messages,
    model,
    modelParameters,
    openEditorClicked,
    persisted,
    pinArtifacts,
    plugin,
    pluginOAuthTokens,
    queueDelaySeconds,
    ref,
    ref4,
    renderShortcut,
    response,
    results,
    selectArtifact,
    selectMode,
    selectedArtifact,
    selectedMessageUUIDs,
    setAttachmentRegistry,
    setCharacter,
    setChatTitle,
    setContent,
    setDeltaMessage,
    setEnableBackgroundMode,
    setEnableKB,
    setEstimatedCost,
    setFlag,
    setFlag10,
    setFlag11,
    setFlag12,
    setFlag2,
    setFlag8,
    setFlag9,
    setHiddenInputActions,
    setInputQueue,
    setIsOpen4,
    setIsOpen5,
    setIsOpen6,
    setIsOpen7,
    setIsTemporaryChat,
    setItems3,
    setMessages,
    setModel,
    setModelParameters,
    setOpenEditorClicked,
    setPersisted,
    setPinArtifacts,
    setPlugin,
    setPluginOAuthTokens,
    setResponse,
    setResults,
    setSelectMode,
    setSelectedMessageUUIDs,
    setSnapshotID,
    setState,
    setState10,
    setState11,
    setState2,
    setState6,
    setState9,
    setStreaming3,
    setSystemMessage2,
    showEstimatedCost2,
    showNextLatestArtifact,
    showOpenInCodePen,
    snapshotID,
    state10,
    state11,
    state2,
    state6,
    state9,
    streaming3,
    syncSettingsEnabledMap,
    systemMessage2,
    titleGenerationSettings,
    value19,
  } = useChatComposerSelectArtifact({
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
  const {
    _ViewlSRef,
    buttonRef,
    buttonRef2,
    callback17,
    divRef,
    divRef2,
    divRef3,
    divRef4,
    divRef5,
    divRef6,
    getRootProps,
    handleClose,
    i18n,
    isChatFeatureEnabledResult3,
    isDragActive,
    isFirstRender,
    isMissing5,
    isMissing6,
    isMissing7,
    matches7,
    matches8,
    message2,
    options,
    part4,
    query,
    ref5,
    ref6,
    ref7,
    text6,
  } = useChatComposerIsDragActive({
    canUseTemporaryChats,
    charactersByMessageLimitsResult,
    chatFeatures,
    closePanelResult,
    fallbackCharacterResult,
    isNewChat,
    messages,
    persisted,
    setIsTemporaryChat,
    setModelParameters,
    setState9,
    setStreaming3,
    setSystemMessage2,
  });
  MountEffectHook(() =>
    chatComposerMountEffect({
      _ViewlSRef,
      callback11: part4.callback11,
      callback17,
      callback18,
      callback23,
      callback26,
      callback28,
      callback47,
      callback5: charactersByMessageLimitsResult.callback5,
      chatController,
      content,
      customModels2: fallbackCharacterResult.customModels2,
      defaultModel: fallbackCharacterResult.defaultModel,
      divRef5,
      divRef6,
      id,
      isMissing7,
      messages,
      orgDefaultModel,
      orgModelSettings,
      preloadChatData,
      ref2: charactersByMessageLimitsResult.ref2,
      ref4,
      ref6,
      ref7,
      setAttachmentRegistry,
      setChatTitle,
      setCloudStorageExceedPopupData,
      setDefaultModel: fallbackCharacterResult.setDefaultModel,
      setEstimatedCost,
      setLoading,
      setMessages,
      setState3: charactersByMessageLimitsResult.setState3,
      setState4: charactersByMessageLimitsResult.setState4,
      setState5: charactersByMessageLimitsResult.setState5,
      setState6,
    }),
  );
  React.useEffect(() => {
    if (query.message && chatID) {
      handleMessageContentUpdateResult.handleMessageContentUpdate(
        query.message,
      );
      text6.replace(
        {
          pathname: "/",
        },
        void 0,
        {
          shallow: true,
        },
      );
    }
  }, [
    chatID,
    query.message,
    text6,
    handleMessageContentUpdateResult.handleMessageContentUpdate,
  ]);
  const maxLengthResult = useChatComposerMaxLength({
    _ViewlSRef,
    ...charactersByMessageLimitsResult,
    allPlugins,
    attachmentRegistry,
    chatFeatures,
    ...fallbackCharacterResult,
    int,
    isMissing5,
    isNewChat,
    isTemporaryChat,
    messages,
    modelParameters,
    overrideBotAvatarURL,
    preloadChatData,
    ref4,
    searchTarget,
    setModelParameters,
    setState9,
    state6,
    state9,
    streaming3,
    syncSettingsEnabledMap,
    systemMessage2,
  });
  let callback18 = () => {
    let elements = document.querySelectorAll(
      ".dynamic-chat-content-container > *",
    );
    if (0 === elements.length)
      return void charactersByMessageLimitsResult.setCount(1);
    let offsetHeight = divRef6.current?.offsetHeight || 0,
      clientHeight = divRef3.current?.clientHeight || 0,
      element = elements[elements.length - 1];
    charactersByMessageLimitsResult.setCount(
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
    callback17,
    callback9: handleMessageContentUpdateResult.callback9,
    canUseTemporaryChats,
    chatController,
    chatID,
    ...fallbackCharacterResult,
    inert: charactersByMessageLimitsResult.inert,
    isFirstRender,
    isTemporaryChat,
    message2,
    options,
    persisted,
    setActivatePlugins: charactersByMessageLimitsResult.setActivatePlugins,
    setFlag12,
    setIsTemporaryChat,
    state9,
    value25: maxLengthResult.value25,
    value26: maxLengthResult.value26,
  });
  let callback19 = React.useCallback(() => {
    int &&
      _ViewlSRef.current?.setVisibleMessagesRange({
        start: Math.max(messages.length - int, 0),
        end: 1 / 0,
      });
  }, [int, messages]);
  let callback20 = (value6) =>
    !!value6 &&
    !!fallbackCharacterResult.installedModels.find(
      (installedModel) => installedModel.id === value6.id,
    ) &&
    (!orgModelSettings || !!orgModelSettings[value6.id]);
  let value27 = callback20(
    (value = fallbackCharacterResult.getModelInfo(
      fallbackCharacterResult.modelInfo.fastCheapFallback,
    )),
  )
    ? value
    : fallbackCharacterResult.modelInfo;
  let value28 =
    ((value2 = fallbackCharacterResult.getModelInfo(
      charactersByMessageLimitsResult.metadata?.chatTitleGenerationModel ||
        titleGenerationSettings?.model,
    )),
    isMissing5 ? (callback20(value2) ? value2 : value27) : value2 || value27);
  let showModelPicker =
    isChatFeatureEnabled("showSideChatModel", chatFeatures) &&
    isChatFeatureEnabled("modelSettings", chatFeatures);
  let value29 = (() => {
    if (!showModelPicker) return fallbackCharacterResult.modelInfo;
    let modelInfo2 = fallbackCharacterResult.getModelInfo(value19?.model);
    return isMissing5
      ? callback20(modelInfo2)
        ? modelInfo2
        : fallbackCharacterResult.modelInfo
      : modelInfo2 || fallbackCharacterResult.modelInfo;
  })();
  let handleGetAIResponse = async ({ prompt, content: content2 }) => {
    let items;
    if (-1 === charactersByMessageLimitsResult.edittingIndex)
      items = messages.concat({
        role: "user",
        content: content2,
      });
    else {
      let message = messages[charactersByMessageLimitsResult.edittingIndex];
      if (!message) return;
      items = messages
        .slice(0, charactersByMessageLimitsResult.edittingIndex)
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
      model: fallbackCharacterResult.modelInfo.id,
      historyMessages: items,
    });
  };
  const part2 = useChatComposerPart2({
    fallbackCharacter: fallbackCharacterResult.fallbackCharacter,
    fallbackModel: fallbackCharacterResult.fallbackModel,
    firstAssistantMessage:
      charactersByMessageLimitsResult.firstAssistantMessage,
    getLatestUserMemories,
    systemCharacters,
    userCharacters: fallbackCharacterResult.userCharacters,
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
  let isMissing9 = !!fallbackCharacterResult.value7;
  let value32 = useClientSideModel || isMissing9;
  let callback23 = React.useCallback(
    (...args) =>
      chatComposerCallback3(
        {
          allPlugins,
          callback22: part2.callback22,
          chatController,
          chatID,
          contextSummarySettings:
            charactersByMessageLimitsResult.contextSummarySettings,
          findCharacterByID: fallbackCharacterResult.findCharacterByID,
          getClientSideMCPClient,
          getModelInfo: fallbackCharacterResult.getModelInfo,
          getProviderWithSettingsByID:
            fallbackCharacterResult.getProviderWithSettingsByID,
          helper: part2.helper,
          helper2: part2.helper2,
          helper3: part2.helper3,
          mcpConnections,
          modelsSettings2: fallbackCharacterResult.modelsSettings2,
          pluginOAuthTokens,
          userPluginSettings:
            charactersByMessageLimitsResult.userPluginSettings,
          value26: maxLengthResult.value26,
          value30: part2.value30,
          value31,
          value32,
        },
        ...args,
      ),
    [
      getClientSideMCPClient,
      mcpConnections,
      chatID,
      allPlugins,
      fallbackCharacterResult.findCharacterByID,
      part2.callback22,
      fallbackCharacterResult.getModelInfo,
      pluginOAuthTokens,
      charactersByMessageLimitsResult.userPluginSettings,
      value31,
      chatController,
      maxLengthResult.value26.systemMessage,
      value32,
      fallbackCharacterResult.getProviderWithSettingsByID,
      fallbackCharacterResult.modelsSettings2,
      charactersByMessageLimitsResult.contextSummarySettings,
      part2.value30,
    ],
  );
  let callback24 = React.useCallback(
    ({ modelID }) => {
      if (
        OpenAIChatCompletionsAdapter(fallbackCharacterResult.fallbackCharacter)
      )
        return maxLengthResult.value26;
      let modelsSettings2Entry =
        fallbackCharacterResult.modelsSettings2[modelID];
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
      fallbackCharacterResult.fallbackCharacter,
      maxLengthResult.value26,
      fallbackCharacterResult.modelsSettings2,
    ],
  );
  let callback25 = React.useCallback(() => {
    callback((items) => {
      let value6 = items.findLastIndex(
        (item) => "user" === item.role || "tool" === item.role,
      );
      return items.slice(0, value6 + 1);
    });
  }, [callback]);
  let callback26 = React.useCallback(
    (value6) =>
      "model_not_found" === value6.code
        ? isMissing5
          ? CoreI18n._({
              id: "U3Uwvd",
            })
          : CoreI18n._({
              id: "wzJYHg",
            })
        : value6.message,
    [isMissing5],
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
          currentFolder: fallbackCharacterResult.currentFolder,
          enableBackgroundMode,
          enableKB,
          enhancedRendering: charactersByMessageLimitsResult.enhancedRendering,
          fallbackCharacter: fallbackCharacterResult.fallbackCharacter,
          isMissing6,
          items5: maxLengthResult.items5,
          queueDelaySeconds,
          state9,
          value10: charactersByMessageLimitsResult.value10,
          value20: handleMessageContentUpdateResult.value20,
        },
        ...args,
      ),
    [
      isMissing6,
      fallbackCharacterResult.fallbackCharacter,
      chatID,
      callback23,
      fallbackCharacterResult.currentFolder,
      charactersByMessageLimitsResult.value10,
      enableKB,
      maxLengthResult.items5,
      callback24,
      callback26,
      state9,
      enableBackgroundMode,
      chatController,
      queueDelaySeconds,
      handleMessageContentUpdateResult.value20,
      charactersByMessageLimitsResult.enhancedRendering,
    ],
  );
  let callback28 = React.useCallback(
    (...args) =>
      chatComposerCallback5(
        {
          autoSpeech: charactersByMessageLimitsResult.autoSpeech,
          callback13: part4.callback13,
          callback25,
          callback26,
          callback41,
          chatID,
          id,
          onMessagesCountChanged,
          onNotification,
          ref,
          setDeltaMessage,
          setInputQueue,
          setPlugin,
          setPluginOAuthTokens,
          setResults,
          setSkippedMessagesCount:
            charactersByMessageLimitsResult.setSkippedMessagesCount,
          setState11,
          setText,
          setText2,
          showNextLatestArtifact,
          soundMode: charactersByMessageLimitsResult.soundMode,
        },
        ...args,
      ),
    [
      charactersByMessageLimitsResult.autoSpeech,
      callback25,
      onMessagesCountChanged,
      onNotification,
      setPluginOAuthTokens,
      showNextLatestArtifact,
      charactersByMessageLimitsResult.soundMode,
      part4.callback13,
      chatID,
      callback26,
    ],
  );
  const part3 = useChatComposerPart3({
    authenticated,
    callback,
    callback10: part4.callback10,
    callback23,
    callback27,
    callback28,
    chatController,
    chatID,
    ...charactersByMessageLimitsResult,
    ...fallbackCharacterResult,
    enableBackgroundMode,
    enableKB,
    i18n,
    inputQueue,
    isMissing6,
    items5: maxLengthResult.items5,
    onUnauthorized,
    queueDelaySeconds,
    setInputQueue,
    setPlugin,
    setText,
    setText2,
    state9,
    value20: handleMessageContentUpdateResult.value20,
    value26: maxLengthResult.value26,
  });
  let callback37 = (...args) =>
    chatComposerHandler2(
      {
        callback,
        callback44,
        chatController,
        handleMessageContentUpdate:
          handleMessageContentUpdateResult.handleMessageContentUpdate,
        messages,
        setEdittingIndex: charactersByMessageLimitsResult.setEdittingIndex,
        setState3: charactersByMessageLimitsResult.setState3,
      },
      ...args,
    );
  const { appendReplyAndSubmit, callback38, callback40 } =
    useChatComposerAppendReplyAndSubmit({
      ...charactersByMessageLimitsResult,
      callback,
      callback10: part4.callback10,
      callback13: part4.callback13,
      callback17,
      callback19,
      callback21: part2.callback21,
      callback22: part2.callback22,
      callback23,
      ...part3,
      callback37,
      callback9: handleMessageContentUpdateResult.callback9,
      character,
      chatController,
      chatID,
      chatTitle,
      content,
      enableBackgroundMode,
      ...fallbackCharacterResult,
      flag11,
      handleClose,
      handleMessageContentUpdate:
        handleMessageContentUpdateResult.handleMessageContentUpdate,
      isTemporaryChat,
      loading,
      matches4: closePanelResult.matches4,
      matches7,
      matches8,
      messages,
      onNewChatPersisted,
      onTemporaryChatStarted,
      persisted,
      ref4,
      setPersisted,
      setShowFirstMsgTooltip,
      setState,
      streaming3,
      titleGenerationSettings,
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
    part4.callback15(null);
  };
  let handleRegenerate = async () => {
    part3.callback33() &&
      0 !== messages.length &&
      callback44({
        index: messages.length - 1,
      });
  };
  React.useEffect(() => {
    setTimeout(() => {
      callback18();
    }, 0);
  }, [messages]);
  let helper4 = () => {
    if (!charactersByMessageLimitsResult.ref2.current) {
      handleMessageContentUpdateResult.handleMessageContentUpdate("");
      charactersByMessageLimitsResult.setState3([]);
      charactersByMessageLimitsResult.setEdittingIndex(-1);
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
    charactersByMessageLimitsResult.setSkippedMessagesCount(0);
    part4.callback13();
    callback19();
    setTimeout(() => {
      callback17();
    }, 200);
  }, [chatController, callback17, callback19, part4.callback13]);
  let callback42 = (value6) =>
    chatComposerHandler4(
      {
        callback17,
        callback43,
        content,
        handleMessageContentUpdate:
          handleMessageContentUpdateResult.handleMessageContentUpdate,
        ref6,
      },
      value6,
    );
  let callback43 = ({ promptRange } = {}) => {
    let value6 = ref6.current?.value || "",
      start = promptRange
        ? promptRange.start
        : (ref6.current?.selectionStart || 0) + 1,
      end = promptRange ? promptRange.end : value6.length,
      index = value6.indexOf("{{", start),
      value14 = -1 === index ? -1 : value6.indexOf("}}", index);
    return (
      -1 !== index &&
      -1 !== value14 &&
      value14 + 2 <= end &&
      (ref6.current.setSelectionRange(index, value14 + 2, "forward"), true)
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
          callback,
          callback31: part3.callback31,
          callback32: part3.callback32,
          loading,
          matches7,
          messages,
          value26: maxLengthResult.value26,
        },
        ...args,
      ),
    [
      part3.callback32,
      matches7,
      part3.callback31,
      messages,
      loading,
      callback,
      maxLengthResult.value26,
    ],
  );
  let value36 = React.useCallback(
    (value6) => {
      let index = messages.findIndex((message) => message.uuid === value6.uuid);
      -1 !== index &&
        callback44({
          index: index,
        });
    },
    [callback44, messages],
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
    attachmentRegistry,
    callback,
    callback17,
    ref2: charactersByMessageLimitsResult.ref2,
    ref6,
    setContent,
    setEdittingIndex: charactersByMessageLimitsResult.setEdittingIndex,
    setState3: charactersByMessageLimitsResult.setState3,
  });
  let value39 = React.useCallback(() => {
    callback45(messages.findIndex((message) => "user" === message.role));
    part4.callback12();
  }, [messages, callback45, part4.callback12]);
  let handlePluginClick = React.useCallback(
    (value6) => {
      onOpenPluginsSetings(value6);
    },
    [onOpenPluginsSetings],
  );
  let value40 = React.useCallback(({ toolCall, message }) => {
    setIsOpen5({
      toolCall,
      message,
    });
  }, []);
  let value41 = React.useCallback((response2) => {
    setResponse(response2);
  }, []);
  const handleExcludeFromContextResult =
    useChatComposerHandleExcludeFromContext({
      callback,
      chatController,
      messages,
      selectedMessageUUIDs,
      setIsOpen3: charactersByMessageLimitsResult.setIsOpen3,
      setSelectMode,
      setSelectedMessageUUIDs,
    });
  let helper6 = (items) => {
    charactersByMessageLimitsResult.setState3([
      ...charactersByMessageLimitsResult.state3,
      ...items,
    ]);
    callback17();
  };
  let callback47 = () =>
    (charactersByMessageLimitsResult.exampleChats?.length
      ? charactersByMessageLimitsResult.exampleChats
      : ExampleChatData.chats
    )
      .map((item) => item.chatID)
      .includes(chatID);
  let value43 = React.useCallback(() => {
    setTimeout(() => {
      part3.callback34();
      callback17();
    }, 500);
  }, [callback17]);
  let dy = React.useMemo(
    () =>
      isChatFeatureEnabled("textToSpeech", chatFeatures) &&
      fallbackCharacterResult.fallbackCharacter?.speechSettings
        ?.speechSource !== "disabled",
    [chatFeatures, fallbackCharacterResult.fallbackCharacter],
  );
  let helper7 = async (value6, value14) => {
    if (value6?.type === "model") {
      part4.callback16(value6.id);
      fallbackCharacterResult.setSelectedMultimodelIDs([value6.id]);
      setTimeout(() => {
        callback17();
      }, 400);
      return;
    }
    if (value6?.action) {
      "/" === content &&
        handleMessageContentUpdateResult.handleMessageContentUpdate("");
      "open-prompt-library" === value6.action
        ? charactersByMessageLimitsResult.setFlag6(true)
        : "open-ai-characters" === value6.action
          ? charactersByMessageLimitsResult.setFlag4(true)
          : "open-output-settings" === value6.action
            ? charactersByMessageLimitsResult.setIsOpen(true)
            : "upload-files" === value6.action
              ? ref5.current?.click()
              : "voice-input" === value6.action
                ? setFlag12(true)
                : "open-editor" === value6.action &&
                  closePanelResult.callback7();
      return;
    }
    "prompt" === value6.type
      ? callback42(value6)
      : "character" === value6.type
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
      let message = messages[value6];
      message && _ViewlSRef.current?.scrollToMessageUUID(message.uuid);
    },
    [messages],
  );
  let content3 =
    deltaMessage?.content ||
    deltaMessage?.reasoning_content ||
    deltaMessage?.function_call ||
    deltaMessage?.tool_calls;
  let value44 =
    ((matches =
      message2?.role === "assistant" &&
      "length" === message2.finish &&
      !getToolCallsFromMessage(message2)?.length),
    (matches2 =
      (total_tokens = message2?.usage?.total_tokens) > 0 &&
      fallbackCharacterResult.modelInfo.contextLength > 0 &&
      total_tokens < fallbackCharacterResult.modelInfo.contextLength),
    !loading && !content3 && matches && matches2);
  const { value58 } = useChatComposerRenderAvatarResult({
    ActivePromotionHookResult,
    _ViewlSRef,
    allPlugins,
    allowChangeModel,
    allowCustomModel,
    allowResetCharacter,
    allowToShowCostEstimation,
    appendReplyAndSubmit,
    artifactVersions,
    artifactsGroupsMap,
    attachmentRegistry,
    buttonRef,
    buttonRef2,
    callback,
    callback17,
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
    callback8,
    canUseTemporaryChats,
    character,
    charactersByMessageLimitsResult,
    chatController,
    chatFeatures,
    chatID,
    chatTitle,
    closePanelResult,
    content,
    content3,
    contentWidth3,
    customBrandSection,
    deltaMessage,
    divRef,
    divRef2,
    divRef3,
    divRef4,
    divRef5,
    divRef6,
    dy,
    enableBackgroundMode,
    enableFloatingToolbar2,
    enableKB,
    endDateShort,
    estimatedCost,
    fallbackCharacterResult,
    flag,
    flag10,
    flag11,
    flag12,
    flag2,
    flag8,
    footerMessage,
    getRootProps,
    handleClose,
    handleExcludeFromContextResult,
    handleGetAIResponse,
    handleMessageContentUpdateResult,
    handlePluginClick,
    handleRegenerate,
    helper4,
    helper5,
    helper6,
    helper7,
    hiddenInputActions,
    initialChatSystemMessage,
    inputQueue,
    isChatFeatureEnabledResult,
    isChatFeatureEnabledResult3,
    isDragActive,
    isMissing3,
    isMissing5,
    isMissing6,
    isNewChat,
    isOpen4,
    isOpen5,
    isOpen6,
    isOpen7,
    isTemporaryChat,
    items3,
    loading,
    matches6,
    maxLengthResult,
    message2,
    messages,
    model,
    modelParameters,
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
    openEditorClicked,
    orgForcedCharacter,
    orgModelSettings,
    orgPrompts,
    os,
    part2,
    part3,
    part4,
    percentOff,
    persisted,
    pinArtifacts,
    plugin,
    preloadChatData,
    ref4,
    ref5,
    ref6,
    renderShortcut,
    requireSelectCharacterBeforeChat,
    response,
    results,
    searchTarget,
    selectArtifact,
    selectMode,
    selectedArtifact,
    selectedMessageUUIDs,
    setCharacter,
    setChatTitle,
    setEnableBackgroundMode,
    setEnableKB,
    setFlag,
    setFlag10,
    setFlag11,
    setFlag12,
    setFlag2,
    setFlag8,
    setFlag9,
    setHiddenInputActions,
    setIsOpen4,
    setIsOpen5,
    setIsOpen6,
    setIsOpen7,
    setIsTemporaryChat,
    setItems3,
    setKBWelcomePopup,
    setModel,
    setModelParameters,
    setOpenBuy,
    setOpenCharacterList,
    setOpenEditorClicked,
    setPinArtifacts,
    setPlugin,
    setResponse,
    setSelectedMessageUUIDs,
    setSnapshotID,
    setState10,
    setState2,
    setStreaming3,
    setSystemMessage2,
    showBuyButton,
    showEstimatedCost2,
    showFirstMsgTooltip,
    showModelPicker,
    showNavBar,
    showOpenInCodePen,
    showWelcomeMessage,
    sidebarOpen,
    snapshotID,
    state10,
    state11,
    state2,
    state6,
    state9,
    streaming3,
    systemCharacters,
    systemMessage2,
    systemModels,
    text,
    text2,
    text6,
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
      attachmentRegistry={attachmentRegistry}
      onViewAttachment={closePanelResult.handleViewAttachment}
      onViewImage={closePanelResult.handleViewImage}
    >
      {value58}
    </AttachmentViewerProvider>
  );
}
