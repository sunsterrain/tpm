import "../ui/ConfirmationButton.jsx";
import "../icons/InfoCircleIcon.jsx";
import "../icons/EditPencilIcon.jsx";
import { useMountEffect } from "../ui/MountEffectHook.jsx";
import "./ChatComposerViews/ChatHeader.jsx";
import "./ChatComposerViews/ConversationBody.jsx";
import "./ChatComposerViews/ComposerTextArea.jsx";
import "./ChatComposerViews/ComposerActions.jsx";
import "./ChatComposerViews/SendControls.jsx";
import { replaceFirstTextPart } from "../ChatPage.jsx";
import { AttachmentViewerProvider } from "../chat/AttachmentAndImageViewer.jsx";
import "../providers/ModelAndProviderIcons.jsx";
import "../attachments/PresignedResourceFetch.jsx";
import "../icons/ReactIconsMediumPack.jsx";
import "../MessageContent.jsx";
import "../Dialog.jsx";
import "../ChatStorage.jsx";
import "../data/BuiltInPluginCatalog.jsx";
import "../agents/MemoryCommandRuntime.jsx";
import {
  isChatFeatureEnabled,
  defaultSystemPrompt,
  defaultModelParameters as ChatUtilities_defaultModelParameters,
  getToolCallsFromMessage,
} from "../ChatUtilities.jsx";
import ExampleChatData from "../data/ExampleChatData.jsx";
import "../data/SupportedLocaleCatalog.jsx";
import "../LocaleCookie.jsx";
import "../Account.jsx";
import "../ModelResponse.jsx";
import "../attachments/SyncBlobPresigning.jsx";
import "../state/ClientCache.jsx";
import "../ProviderCatalog.jsx";
import "../providers/UsageLimitUtilities.jsx";
import "../attachments/AttachmentContentBuilders.jsx";
import "../ui/InteractionHooks.jsx";
import "../plugins/OAuthClient.jsx";
import "../Session.jsx";
import "../agents/SkillArchiveUtilities.jsx";
import "../plugins/PluginIdentity.jsx";
import "../attachments/FileFormatAndMimeUtilities.jsx";
import "../chat/AttachmentReferenceResolver.jsx";
import "../chat/ChatRuntimeContext.jsx";
import "../state/ApplicationConstants.jsx";
import { OpenAIChatCompletionsAdapter } from "../providers/OpenAIChatCompletionsAdapter.jsx";
import "../providers/DefaultModelParametersHook.jsx";
import "../providers/ProviderSettingsHook.jsx";
import "../providers/InstalledModelsHook.jsx";
import { useActivePromotion } from "../marketing/ActivePromotionHook.jsx";
import "react-hot-toast";
import { i18n as CoreI18n } from "@lingui/core";
import "@lingui/react";
import "@sentry/browser";
import "react-tooltip";
import { useCallback, useEffect, useMemo, useState } from "react";
import "lodash";
import "next/router";
import "./useKeyboardShortcut.jsx";
import "./MessageUserAvatarButton.jsx";
import "./ProjectInfo.jsx";
import "./ChatTitleMenuContainer.jsx";
import "./PinnedCharacters.jsx";
import "./CurrentCharacter.jsx";
import "./DynamicContextResultsExpandButton.jsx";
import "./ContextLengthLimitButton.jsx";
import "./BingSearchIcon.jsx";
import "./FallbackSearchIcon.jsx";
import "./ApiKeyProviders.jsx";
import "./CorsErrorEnableProxyButton.jsx";
import "./BulkChatActions.jsx";
import "./DelayedTransition.jsx";
import "./EnabledPlugins.jsx";
import "./ChatSearch.jsx";
import "./AgentCombobox.jsx";
import "./PromptCombobox.jsx";
import "./VoiceInputButton.jsx";
import "./ToggleKbButton.jsx";
import "./ThinkingEffortButton.jsx";
import "./BackgroundModeButton.jsx";
import "./ChatRightPanel.jsx";
import "./ModelSettingsDialog.jsx";
import "./ChatLimitsDialog.jsx";
import "./OutputSettingsDialog.jsx";
import "./ToolCallDetails.jsx";
import "./SelectionPanel.jsx";
import "./SideChat.jsx";
import "./ChatSnapshotViewerDialog.jsx";
import "./ShareArtifact.jsx";
import "./ResponseStatsDialog.jsx";
import "../components/ui/ContainerBox.jsx";
import "../components/ui/Stack.jsx";
import "../components/ui/Button.jsx";
import "../components/ui/Text.jsx";
import "../components/common/GrayCaption.jsx";
import "./ChatComposerHandlers/useArtifactSelection.jsx";
import "./ChatComposerHandlers/attachFiles.jsx";
import { chatComposerMountEffect } from "./ChatComposerHandlers/chatComposerMountEffect.jsx";
import { saveChatAttachments } from "./ChatComposerHandlers/saveChatAttachments.jsx";
import { createResponseGenerator } from "./ChatComposerHandlers/createResponseGenerator.jsx";
import { generateMultiResponse } from "./ChatComposerHandlers/generateMultiResponse.jsx";
import { subscribeToGenerator } from "./ChatComposerHandlers/subscribeToGenerator.jsx";
import "./ChatComposerHandlers/generateMainResponse.jsx";
import { saveEditedMessage } from "./ChatComposerHandlers/saveEditedMessage.jsx";
import "./ChatComposerHandlers/submitMessage.jsx";
import "./ChatComposerHandlers/persistChatAfterReply.jsx";
import { getPromptSearchRange } from "./ChatComposerHandlers/getPromptSearchRange.jsx";
import { regenerateFromMessage } from "./ChatComposerHandlers/regenerateFromMessage.jsx";
import "./ChatComposerHandlers/combineResponses.jsx";
import "./ChatComposerHandlers/addModelResponse.jsx";
import "./ChatComposerHandlers/replyToResponse.jsx";
import "./ChatComposerHandlers/regenerateResponseReply.jsx";
import "./ChatComposerHandlers/renderAttachmentFile.jsx";
import "./ChatComposerSections/ChatConversationStarterItem.jsx";
import "./ChatComposerSections/ChatInputAttachmentList.jsx";
import "./ChatComposerSections/ChatComposerStack.jsx";
import "./ChatComposerSections/ChatInputActions.jsx";
import "./ChatComposerSections/InputRow.jsx";
import "./ChatComposerSections/ChatSpaceEndPart.jsx";
import "./ChatComposerSections/ChatComposerSection.jsx";
import "./ChatComposerSections/ChatConversationColumn.jsx";
import "./ChatComposerSections/ChatComposerChatRightPanel.jsx";
import "./ChatComposerSections/PinnedMessages.jsx";
import "./ChatComposerSections/ChatModelInfoDialog.jsx";
import "./ChatComposerSections/ChatSpaceBackground.jsx";
import "./ChatComposerHooks/useChatComposerRenderAvatar.jsx";
import { useChatComposerPart } from "./ChatComposerHooks/useChatComposerPart.jsx";
import { useMessageTextGetters } from "./ChatComposerHooks/useMessageTextGetters.jsx";
import { useChatComposerHandleExcludeFromContext } from "./ChatComposerHooks/useChatComposerHandleExcludeFromContext.jsx";
import "./ChatComposerHooks/useChatComposerClosePanel.jsx";
import "./ChatComposerHooks/useChatScroll.jsx";
import "./ChatComposerHooks/useChatComposerFallbackCharacter.jsx";
import { useComposerGuards } from "./ChatComposerHooks/useComposerGuards.jsx";
import { useChatComposerMaxLength } from "./ChatComposerHooks/useChatComposerMaxLength.jsx";
import { useComposerShortcuts } from "./ChatComposerHooks/useComposerShortcuts.jsx";
import "./ChatComposerHooks/useChatComposerHandleMessageContentUpdate.jsx";
import "./ChatComposerHooks/useChatComposerHandleModelsSelected.jsx";
import "./ChatComposerHooks/useChatComposerIsDragActive.jsx";
import { useChatComposerAppendReplyAndSubmit } from "./ChatComposerHooks/useChatComposerAppendReplyAndSubmit.jsx";
import "./ChatComposerHooks/useChatComposerCharactersByMessageLimits.jsx";
import { useChatComposerSelectArtifact } from "./ChatComposerHooks/useChatComposerSelectArtifact.jsx";
import "./ChatComposerHooks/useChatSpaceBackground.jsx";
import { useChatComposerView } from "./ChatComposerHooks/useChatComposerView.jsx";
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
  const ActivePromotionHookResult = useActivePromotion();
  const { percentOff, endDateShort } = ActivePromotionHookResult || {};
  const [loading, setLoading] = useState(!!chatController?.getIsLoading());
  const [agentErrorText, setAgentErrorText] = useState("");
  const [agentErrorType, setAgentErrorType] = useState("");
  const composer = useChatComposerSelectArtifact({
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
  useMountEffect(() =>
    chatComposerMountEffect({
      _ViewlSRef: composer._ViewlSRef,
      scrollChatInstantly: composer.scrollChatInstantly,
      focusTextInput: composer.composerInput.focusTextInput,
      updateCount,
      getResponseGenerator,
      getErrorMessage,
      handleSubscribeToGenerator,
      isChatID,
      cancelWaitingSend: composer.composerState.cancelWaitingSend,
      chatController,
      content: composer.content,
      customModels: composer.chatModel.customModels,
      defaultModel: composer.chatModel.defaultModel,
      composerAreaRef: composer.composerInput.composerAreaRef,
      composerContainerRef: composer.composerInput.composerContainerRef,
      id: composer.id,
      canUseOwnKeysInChat: composer.composerInput.canUseOwnKeysInChat,
      messages: composer.messages,
      orgDefaultModel,
      orgModelSettings,
      preloadChatData,
      isSendWaitingRef: composer.composerState.isSendWaitingRef,
      chatUploadsRef: composer.chatUploadsRef,
      textInputRef: composer.composerInput.textInputRef,
      composerInputRef: composer.composerInput.textFieldRef,
      setAttachmentRegistry: composer.setAttachmentRegistry,
      setChatTitle: composer.setChatTitle,
      setCloudStorageExceedPopupData,
      setDefaultModel: composer.chatModel.setDefaultModel,
      setEstimatedCost: composer.setEstimatedCost,
      setLoading,
      setMessages: composer.setMessages,
      setDraftAttachments: composer.composerState.setDraftAttachments,
      setPendingUploads: composer.composerState.setPendingUploads,
      setUploadProgressByFile: composer.composerState.setUploadProgressByFile,
      setFailedUploads: composer.setFailedUploads,
    }),
  );
  useEffect(() => {
    if (composer.composerInput.query.message && chatID) {
      composer.draftActions.handleMessageContentUpdate(
        composer.composerInput.query.message,
      );
      composer.composerInput.router.replace(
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
    composer.composerInput.query.message,
    composer.composerInput.router,
    composer.draftActions.handleMessageContentUpdate,
  ]);
  const composerSettings = useChatComposerMaxLength({
    _ViewlSRef: composer._ViewlSRef,
    ...composer.composerState,
    allPlugins: composer.allPlugins,
    attachmentRegistry: composer.attachmentRegistry,
    chatFeatures,
    ...composer.chatModel,
    numberOfMessagesToLoad: composer.numberOfMessagesToLoad,
    usesManagedKeysOnly: composer.composerInput.usesManagedKeysOnly,
    isNewChat: composer.isNewChat,
    isTemporaryChat: composer.isTemporaryChat,
    messages: composer.messages,
    modelParameters: composer.modelParameters,
    overrideBotAvatarURL,
    preloadChatData,
    chatUploadsRef: composer.chatUploadsRef,
    searchTarget,
    setModelParameters: composer.setModelParameters,
    setActiveThinkingOptions: composer.setActiveThinkingOptions,
    failedUploads: composer.failedUploads,
    activeThinkingOptions: composer.activeThinkingOptions,
    isStreaming: composer.isStreaming,
    syncSettingsEnabledMap: composer.syncSettingsEnabledMap,
    activeSystemMessage: composer.activeSystemMessage,
  });
  const updateCount = () => {
    const elements = document.querySelectorAll(
      ".dynamic-chat-content-container > *",
    );
    if (elements.length === 0) {
      composer.composerState.setCount(1);
      return;
    }
    const offsetHeight =
      composer.composerInput.composerContainerRef.current?.offsetHeight || 0;
    const clientHeight =
      composer.chatMessagesScrollerRef.current?.clientHeight || 0;
    const element = elements[elements.length - 1];
    composer.composerState.setCount(
      Math.max(
        1,
        Math.min(
          clientHeight - offsetHeight - (element?.offsetHeight || 0) - 100,
          window.innerHeight,
        ),
      ),
    );
  };
  useComposerShortcuts({
    ...composer.composerInput,
    clearDraft: composer.draftActions.clearDraft,
    canUseTemporaryChats: composer.canUseTemporaryChats,
    chatController,
    chatID,
    ...composer.chatModel,
    inert: composer.composerState.inert,
    isTemporaryChat: composer.isTemporaryChat,
    persisted: composer.persisted,
    setActivatePlugins: composer.composerState.setActivatePlugins,
    setIsVoiceInputOpen: composer.setIsVoiceInputOpen,
    setIsTemporaryChat: composer.setIsTemporaryChat,
    activeThinkingOptions: composer.activeThinkingOptions,
    usedToolNames: composerSettings.usedToolNames,
    activeModelParameters: composerSettings.activeModelParameters,
  });
  const showRecentMessages = useCallback(() => {
    if (composer.numberOfMessagesToLoad) {
      composer._ViewlSRef.current?.setVisibleMessagesRange({
        start: Math.max(
          composer.messages.length - composer.numberOfMessagesToLoad,
          0,
        ),
        end: 1 / 0,
      });
    }
  }, [composer.numberOfMessagesToLoad, composer.messages]);
  const isModelAvailable = (modelInfo) =>
    !!modelInfo &&
    !!composer.chatModel.installedModels.find(
      (installedModel) => installedModel.id === modelInfo.id,
    ) &&
    (!orgModelSettings || !!orgModelSettings[modelInfo.id]);
  const modelInfo = composer.chatModel.getModelInfo(
    composer.chatModel.modelInfo.fastCheapFallback,
  );
  const modelInfo2 = isModelAvailable(modelInfo)
    ? modelInfo
    : composer.chatModel.modelInfo;
  const modelInfo3 = composer.chatModel.getModelInfo(
    composer.composerState.metadata?.chatTitleGenerationModel ||
      composer.titleGenerationSettings?.model,
  );
  const titleModel = composer.composerInput.usesManagedKeysOnly
    ? isModelAvailable(modelInfo3)
      ? modelInfo3
      : modelInfo2
    : modelInfo3 || modelInfo2;
  const showModelPicker =
    isChatFeatureEnabled("showSideChatModel", chatFeatures) &&
    isChatFeatureEnabled("modelSettings", chatFeatures);
  const sideChatModel = (() => {
    if (!showModelPicker) return composer.chatModel.modelInfo;
    const modelInfo = composer.chatModel.getModelInfo(
      composer.sideChatSettings?.model,
    );
    if (!composer.composerInput.usesManagedKeysOnly) {
      return modelInfo || composer.chatModel.modelInfo;
    }
    if (isModelAvailable(modelInfo)) {
      return modelInfo;
    }
    return composer.chatModel.modelInfo;
  })();
  const handleGetAIResponse = async ({ prompt, content }) => {
    let messages;
    if (composer.composerState.edittingIndex === -1)
      messages = composer.messages.concat({
        role: "user",
        content,
      });
    else {
      const message = composer.messages[composer.composerState.edittingIndex];
      if (!message) return;
      messages = composer.messages
        .slice(0, composer.composerState.edittingIndex)
        .concat({
          ...message,
          content: replaceFirstTextPart(message.content, content),
        });
    }
    messages = messages.concat({
      role: "user",
      content: prompt,
    });
    return await getResponseGenerator({
      metadata: {
        type: "GEN_CANVAS_RESPONSE",
      },
    }).getFirstResponseMessage({
      model: composer.chatModel.modelInfo.id,
      historyMessages: messages,
    });
  };
  const part = useMessageTextGetters({
    fallbackCharacter: composer.chatModel.fallbackCharacter,
    fallbackModel: composer.chatModel.fallbackModel,
    firstAssistantMessage: composer.composerState.firstAssistantMessage,
    getLatestUserMemories: composer.getLatestUserMemories,
    systemCharacters,
    userCharacters: composer.chatModel.userCharacters,
  });
  const saveChatAttachments2 = useCallback(
    (items) =>
      saveChatAttachments(
        {
          chatController,
        },
        items,
      ),
    [chatController],
  );
  const hasActiveCustomModel = !!composer.chatModel.activeCustomModel;
  const clientSideModel = useClientSideModel || hasActiveCustomModel;
  const getResponseGenerator = useCallback(
    (...args) =>
      createResponseGenerator(
        {
          allPlugins: composer.allPlugins,
          findCharacterByTitle: part.findCharacterByTitle,
          chatController,
          chatID,
          contextSummarySettings: composer.composerState.contextSummarySettings,
          findCharacterByID: composer.chatModel.findCharacterByID,
          getClientSideMCPClient: composer.getClientSideMCPClient,
          getModelInfo: composer.chatModel.getModelInfo,
          getProviderWithSettingsByID:
            composer.chatModel.getProviderWithSettingsByID,
          listKnowledgeDocuments: part.listKnowledgeDocuments,
          searchKnowledge: part.searchKnowledge,
          readKnowledgeDocument: part.readKnowledgeDocument,
          mcpConnections: composer.mcpConnections,
          modelsSettings: composer.chatModel.modelsSettings,
          pluginOAuthTokens: composer.pluginOAuthTokens,
          userPluginSettings: composer.composerState.userPluginSettings,
          activeModelParameters: composerSettings.activeModelParameters,
          getScopedMemories: part.getScopedMemories,
          saveChatAttachments: saveChatAttachments2,
          useClientSideModel: clientSideModel,
        },
        ...args,
      ),
    [
      composer.getClientSideMCPClient,
      composer.mcpConnections,
      chatID,
      composer.allPlugins,
      composer.chatModel.findCharacterByID,
      part.findCharacterByTitle,
      composer.chatModel.getModelInfo,
      composer.pluginOAuthTokens,
      composer.composerState.userPluginSettings,
      saveChatAttachments2,
      chatController,
      composerSettings.activeModelParameters.systemMessage,
      clientSideModel,
      composer.chatModel.getProviderWithSettingsByID,
      composer.chatModel.modelsSettings,
      composer.composerState.contextSummarySettings,
      part.getScopedMemories,
    ],
  );
  const getActiveModelParameters = useCallback(
    ({ modelID }) => {
      if (OpenAIChatCompletionsAdapter(composer.chatModel.fallbackCharacter))
        return composerSettings.activeModelParameters;
      const modelsSettings2Entry = composer.chatModel.modelsSettings[modelID];
      if (modelsSettings2Entry?.overrideGlobalParams) {
        const modelParameters = modelsSettings2Entry.modelParameters || {};
        return {
          ...ChatUtilities_defaultModelParameters,
          ...modelParameters,
          outputTone: composerSettings.activeModelParameters.outputTone,
          outputLanguage: composerSettings.activeModelParameters.outputLanguage,
          outputStyle: composerSettings.activeModelParameters.outputStyle,
          outputFormat: composerSettings.activeModelParameters.outputFormat,
          outputCustomInstructions:
            composerSettings.activeModelParameters.outputCustomInstructions,
          streaming: modelParameters.streaming ?? true,
          systemMessage: modelParameters.systemMessage ?? defaultSystemPrompt,
        };
      }
      return composerSettings.activeModelParameters;
    },
    [
      composer.chatModel.fallbackCharacter,
      composerSettings.activeModelParameters,
      composer.chatModel.modelsSettings,
    ],
  );
  const handlePersistMessages = useCallback(() => {
    composer.persistMessages((items) => {
      const lastUserIndex = items.findLastIndex(
        (item) => item.role === "user" || item.role === "tool",
      );
      return items.slice(0, lastUserIndex + 1);
    });
  }, [composer.persistMessages]);
  const getErrorMessage = useCallback(
    (error) =>
      error.code === "model_not_found"
        ? composer.composerInput.usesManagedKeysOnly
          ? CoreI18n._({
              id: "U3Uwvd" /* This model is no longer available for your workspace. It may have been disabled by the adm... */,
            })
          : CoreI18n._({
              id: "wzJYHg" /* This model is no longer available. It may have been disabled or removed from your model se... */,
            })
        : error.message,
    [composer.composerInput.usesManagedKeysOnly],
  );
  const getMultiResponse = useCallback(
    (...args) =>
      generateMultiResponse(
        {
          getResponseGenerator,
          getActiveModelParameters,
          getErrorMessage,
          chatController,
          chatID,
          currentFolder: composer.chatModel.currentFolder,
          enableBackgroundMode: composer.enableBackgroundMode,
          enableKB: composer.enableKB,
          enhancedRendering: composer.composerState.enhancedRendering,
          fallbackCharacter: composer.chatModel.fallbackCharacter,
          canUseOwnKeys: composer.composerInput.canUseOwnKeys,
          composerSettingsItems: composerSettings.pluginsInUse,
          queueDelaySeconds: composer.queueDelaySeconds,
          activeThinkingOptions: composer.activeThinkingOptions,
          currentUserProfile: composer.composerState.currentUserProfile,
          activeMemorySettings: composer.draftActions.activeMemorySettings,
        },
        ...args,
      ),
    [
      composer.composerInput.canUseOwnKeys,
      composer.chatModel.fallbackCharacter,
      chatID,
      getResponseGenerator,
      composer.chatModel.currentFolder,
      composer.composerState.currentUserProfile,
      composer.enableKB,
      composerSettings.pluginsInUse,
      getActiveModelParameters,
      getErrorMessage,
      composer.activeThinkingOptions,
      composer.enableBackgroundMode,
      chatController,
      composer.queueDelaySeconds,
      composer.draftActions.activeMemorySettings,
      composer.composerState.enhancedRendering,
    ],
  );
  const handleSubscribeToGenerator = useCallback(
    (...args) =>
      subscribeToGenerator(
        {
          autoSpeech: composer.composerState.autoSpeech,
          scrollChatThrottled: composer.scrollChatThrottled,
          handlePersistMessages,
          getErrorMessage,
          playLatestSpeech,
          chatID,
          id: composer.id,
          onMessagesCountChanged,
          onNotification,
          ref: composer.ref,
          setDeltaMessage: composer.setDeltaMessage,
          setInputQueue: composer.setInputQueue,
          setPlugin: composer.setPlugin,
          setPluginOAuthTokens: composer.setPluginOAuthTokens,
          setResults: composer.setResults,
          setSkippedMessagesCount:
            composer.composerState.setSkippedMessagesCount,
          setAgentError: composer.setAgentError,
          setText: setAgentErrorText,
          setAgentErrorType,
          showNextLatestArtifact: composer.showNextLatestArtifact,
          soundMode: composer.composerState.soundMode,
        },
        ...args,
      ),
    [
      composer.composerState.autoSpeech,
      handlePersistMessages,
      onMessagesCountChanged,
      onNotification,
      composer.setPluginOAuthTokens,
      composer.showNextLatestArtifact,
      composer.composerState.soundMode,
      composer.scrollChatThrottled,
      chatID,
      getErrorMessage,
    ],
  );
  const part4 = useComposerGuards({
    authenticated,
    persistMessages: composer.persistMessages,
    scrollChatTo: composer.scrollChatTo,
    createResponseGenerator: getResponseGenerator,
    generateMultiResponse: getMultiResponse,
    subscribeToGenerator: handleSubscribeToGenerator,
    chatController,
    chatID,
    ...composer.composerState,
    ...composer.chatModel,
    enableBackgroundMode: composer.enableBackgroundMode,
    enableKB: composer.enableKB,
    i18n: composer.composerInput.i18n,
    inputQueue: composer.inputQueue,
    canUseOwnKeys: composer.composerInput.canUseOwnKeys,
    pluginsInUse: composerSettings.pluginsInUse,
    onUnauthorized,
    queueDelaySeconds: composer.queueDelaySeconds,
    setInputQueue: composer.setInputQueue,
    setPlugin: composer.setPlugin,
    setText: setAgentErrorText,
    setAgentErrorType,
    activeThinkingOptions: composer.activeThinkingOptions,
    activeMemorySettings: composer.draftActions.activeMemorySettings,
    activeModelParameters: composerSettings.activeModelParameters,
  });
  const handleSaveEditedMessage = (...args) =>
    saveEditedMessage(
      {
        persistMessages: composer.persistMessages,
        handleRegenerateFromMessage,
        chatController,
        handleMessageContentUpdate:
          composer.draftActions.handleMessageContentUpdate,
        messages: composer.messages,
        setEdittingIndex: composer.composerState.setEdittingIndex,
        setDraftAttachments: composer.composerState.setDraftAttachments,
      },
      ...args,
    );
  const {
    appendReplyAndSubmit,
    handleSubmitMessage: submitMessage,
    getChatTitle,
  } = useChatComposerAppendReplyAndSubmit({
    ...composer.composerState,
    persistMessages: composer.persistMessages,
    scrollChatTo: composer.scrollChatTo,
    scrollChatThrottled: composer.scrollChatThrottled,
    ...composer.composerInput,
    showRecentMessages,
    getWelcomeMessages: part.getWelcomeMessages,
    findCharacterByTitle: part.findCharacterByTitle,
    createResponseGenerator: getResponseGenerator,
    ...part4,
    saveEditedMessage: handleSaveEditedMessage,
    clearDraft: composer.draftActions.clearDraft,
    character: composer.character,
    chatController,
    chatID,
    chatTitle: composer.chatTitle,
    content: composer.content,
    enableBackgroundMode: composer.enableBackgroundMode,
    ...composer.chatModel,
    isMessageSplitEnabled: composer.isMessageSplitEnabled,
    handleMessageContentUpdate:
      composer.draftActions.handleMessageContentUpdate,
    isTemporaryChat: composer.isTemporaryChat,
    loading,
    isDraftEditorOpen: composer.sidePanel.isDraftEditorOpen,
    messages: composer.messages,
    onNewChatPersisted,
    onTemporaryChatStarted,
    persisted: composer.persisted,
    chatUploadsRef: composer.chatUploadsRef,
    setPersisted: composer.setPersisted,
    setShowFirstMsgTooltip,
    setState: composer.setState,
    isStreaming: composer.isStreaming,
    titleGenerationSettings: composer.titleGenerationSettings,
    activeModelParameters: composerSettings.activeModelParameters,
    titleModel,
    clientSideModel,
  });
  const playLatestSpeech = () => {
    setTimeout(() => {
      const elements = document.querySelectorAll(".tts-play-button");
      if (!elements.length) return;
      const element = elements[elements.length - 1];
      if (element) {
        element.click();
      }
    }, 200);
  };
  const clearCharacter = async () => {
    composer.composerInput.selectCharacter(null);
  };
  const handleRegenerate = async () => {
    if (part4.ensureReadyToSend() && composer.messages.length !== 0) {
      handleRegenerateFromMessage({
        index: composer.messages.length - 1,
      });
    }
  };
  useEffect(() => {
    setTimeout(() => {
      updateCount();
    }, 0);
  }, [composer.messages]);
  const cancelEditing = () => {
    if (!composer.composerState.isSendWaitingRef.current) {
      composer.draftActions.handleMessageContentUpdate("");
      composer.composerState.setDraftAttachments([]);
      composer.composerState.setEdittingIndex(-1);
    }
  };
  const handleStopAllGenerators = async () => {
    try {
      chatController.stopAllGenerators();
    } catch (error) {}
    chatController.setLoading(false);
  };
  const handleClearContext = useCallback(() => {
    chatController.clearContext();
    composer.composerState.setSkippedMessagesCount(0);
    composer.scrollChatThrottled();
    showRecentMessages();
    setTimeout(() => {
      composer.composerInput.focusTextInput();
    }, 200);
  }, [
    chatController,
    composer.composerInput.focusTextInput,
    showRecentMessages,
    composer.scrollChatThrottled,
  ]);
  const getPromptSearchRange2 = (character) =>
    getPromptSearchRange(
      {
        focusTextInput: composer.composerInput.focusTextInput,
        selectNextPlaceholder,
        content: composer.content,
        handleMessageContentUpdate:
          composer.draftActions.handleMessageContentUpdate,
        textInputRef: composer.composerInput.textInputRef,
      },
      character,
    );
  const selectNextPlaceholder = ({ promptRange } = {}) => {
    const textInputValue =
      composer.composerInput.textInputRef.current?.value || "";
    const start = promptRange
      ? promptRange.start
      : (composer.composerInput.textInputRef.current?.selectionStart || 0) + 1;
    const end = promptRange ? promptRange.end : textInputValue.length;
    const index = textInputValue.indexOf("{{", start);
    const textInputValueIndex =
      index === -1 ? -1 : textInputValue.indexOf("}}", index);
    if (
      !(
        index !== -1 &&
        textInputValueIndex !== -1 &&
        textInputValueIndex + 2 <= end
      )
    )
      return false;
    composer.composerInput.textInputRef.current.setSelectionRange(
      index,
      textInputValueIndex + 2,
      "forward",
    );
    return true;
  };
  const handleDeleteMessageByUUID = useCallback(
    (messageUUID) => {
      chatController.deleteMessageByUUID(messageUUID);
    },
    [chatController],
  );
  const handleRegenerateFromMessage = useCallback(
    (...args) =>
      regenerateFromMessage(
        {
          persistMessages: composer.persistMessages,
          partCallback: part4.requestMultiResponses,
          getMainResponse: part4.getMainResponse,
          loading,
          isMultiModel: composer.composerInput.isMultiModel,
          messages: composer.messages,
          activeModelParameters: composerSettings.activeModelParameters,
        },
        ...args,
      ),
    [
      part4.getMainResponse,
      composer.composerInput.isMultiModel,
      part4.requestMultiResponses,
      composer.messages,
      loading,
      composer.persistMessages,
      composerSettings.activeModelParameters,
    ],
  );
  const regenerateMessage = useCallback(
    (chatMessage) => {
      const index = composer.messages.findIndex(
        (message) => message.uuid === chatMessage.uuid,
      );
      if (index !== -1) {
        handleRegenerateFromMessage({
          index,
        });
      }
    },
    [handleRegenerateFromMessage, composer.messages],
  );
  const handleExcludeMessagesFromContext = useCallback(
    ({ messageUUID, exclude }) => {
      chatController.excludeMessagesFromContext({
        messageUUIDs: [messageUUID],
        exclude,
      });
    },
    [chatController],
  );
  const { startEditingMessage, chatComposerPartValue } = useChatComposerPart({
    attachmentRegistry: composer.attachmentRegistry,
    persistMessages: composer.persistMessages,
    focusTextInput: composer.composerInput.focusTextInput,
    isSendWaitingRef: composer.composerState.isSendWaitingRef,
    textInputRef: composer.composerInput.textInputRef,
    setContent: composer.setContent,
    setEdittingIndex: composer.composerState.setEdittingIndex,
    setDraftAttachments: composer.composerState.setDraftAttachments,
  });
  const handleScrollToFirstResponse = useCallback(() => {
    startEditingMessage(
      composer.messages.findIndex((message) => message.role === "user"),
    );
    composer.scrollToFirstResponse();
  }, [composer.messages, startEditingMessage, composer.scrollToFirstResponse]);
  const handlePluginClick = useCallback(
    (pluginID) => {
      onOpenPluginsSetings(pluginID);
    },
    [onOpenPluginsSetings],
  );
  const updateIsOpen = useCallback(({ toolCall, message }) => {
    composer.setOpenToolCall({
      toolCall,
      message,
    });
  }, []);
  const updateResponse = useCallback((response) => {
    composer.setResponse(response);
  }, []);
  const messageActions = useChatComposerHandleExcludeFromContext({
    persistMessages: composer.persistMessages,
    chatController,
    messages: composer.messages,
    selectedMessageUUIDs: composer.selectedMessageUUIDs,
    setIsPinnedMessagesOpen: composer.composerState.setIsPinnedMessagesOpen,
    setSelectMode: composer.setSelectMode,
    setSelectedMessageUUIDs: composer.setSelectedMessageUUIDs,
  });
  const handleFocusTextInput = (items) => {
    composer.composerState.setDraftAttachments([
      ...composer.composerState.draftAttachments,
      ...items,
    ]);
    composer.composerInput.focusTextInput();
  };
  const isChatID = () =>
    (composer.composerState.exampleChats?.length
      ? composer.composerState.exampleChats
      : ExampleChatData.chats
    )
      .map((exampleChat) => exampleChat.chatID)
      .includes(chatID);
  const markCompleted = useCallback(() => {
    setTimeout(() => {
      part4.clearErrors();
      composer.composerInput.focusTextInput();
    }, 500);
  }, [composer.composerInput.focusTextInput]);
  const isTextToSpeechEnabled = useMemo(
    () =>
      isChatFeatureEnabled("textToSpeech", chatFeatures) &&
      composer.chatModel.fallbackCharacter?.speechSettings?.speechSource !==
        "disabled",
    [chatFeatures, composer.chatModel.fallbackCharacter],
  );
  const selectAgentOrModel = async (character, search) => {
    if (character?.type === "model") {
      composer.composerInput.selectModel(character.id);
      composer.chatModel.setSelectedMultimodelIDs([character.id]);
      setTimeout(() => {
        composer.composerInput.focusTextInput();
      }, 400);
      return;
    }
    if (character?.action) {
      if (composer.content === "/") {
        composer.draftActions.handleMessageContentUpdate("");
      }
      if (character.action === "open-prompt-library") {
        composer.composerState.setIsPromptLibraryOpen(true);
      } else if (character.action === "open-ai-characters") {
        composer.composerState.setIsCharacterListOpen(true);
      } else if (character.action === "open-output-settings") {
        composer.composerState.setIsOpen(true);
      } else if (character.action === "upload-files") {
        composer.uploadButtonRef.current?.click();
      } else if (character.action === "voice-input") {
        composer.setIsVoiceInputOpen(true);
      } else if (character.action === "open-editor") {
        composer.sidePanel.openDraftEditor();
      }
      return;
    }
    if (character.type === "prompt") {
      getPromptSearchRange2(character);
    } else if (character.type === "character") {
      onNewChatRequested({
        character,
      });
    } else {
      setTimeout(() => {
        onChatSelected(character, {
          search,
        });
      }, 100);
    }
  };
  const scrollToMessageIndex = useCallback(
    (index) => {
      const message = composer.messages[index];
      if (message) {
        composer._ViewlSRef.current?.scrollToMessageUUID(message.uuid);
      }
    },
    [composer.messages],
  );
  const streamedContent =
    composer.deltaMessage?.content ||
    composer.deltaMessage?.reasoning_content ||
    composer.deltaMessage?.function_call ||
    composer.deltaMessage?.tool_calls;
  const matches =
    composer.composerInput.lastMessage?.role === "assistant" &&
    composer.composerInput.lastMessage.finish === "length" &&
    !getToolCallsFromMessage(composer.composerInput.lastMessage)?.length;
  const total_tokens = composer.composerInput.lastMessage?.usage?.total_tokens;
  const matches2 =
    total_tokens > 0 &&
    composer.chatModel.modelInfo.contextLength > 0 &&
    total_tokens < composer.chatModel.modelInfo.contextLength;
  const canContinueResponse =
    !loading && !streamedContent && matches && matches2;
  const { chatSpaceBackgroundValue: chatComposerViewValue } =
    useChatComposerView({
      ActivePromotionHookResult,
      allowChangeModel,
      allowCustomModel,
      allowResetCharacter,
      allowToShowCostEstimation,
      appendReplyAndSubmit,
      getResponseGenerator,
      getActiveModelParameters,
      getErrorMessage,
      getMultiResponse,
      handleSaveEditedMessage,
      submitMessage,
      getChatTitle,
      getPromptSearchRange: getPromptSearchRange2,
      selectNextPlaceholder,
      startEditingMessage,
      isChatID,
      scrollToMessageIndex,
      chatController,
      chatFeatures,
      chatID,
      streamedContent,
      customBrandSection,
      dy: isTextToSpeechEnabled,
      endDateShort,
      footerMessage,
      messageActions,
      handleGetAIResponse,
      handlePluginClick,
      handleRegenerate,
      cancelEditing,
      handleStopAllGenerators,
      handleFocusTextInput,
      selectAgentOrModel,
      initialChatSystemMessage,
      loading,
      maxLengthResult: composerSettings,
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
      os: clearCharacter,
      part2: part,
      part4,
      percentOff,
      preloadChatData,
      requireSelectCharacterBeforeChat,
      searchTarget,
      selectArtifactResult: composer,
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
      text: agentErrorText,
      agentErrorType,
      useClientSideModel,
      sideChatModel,
      clientSideModel,
      handleClearContext,
      handleDeleteMessageByUUID,
      regenerateMessage,
      handleExcludeMessagesFromContext,
      chatComposerPartValue,
      handleScrollToFirstResponse,
      updateIsOpen,
      updateResponse,
      markCompleted,
      canContinueResponse,
      welcomeMessage,
    });
  return (
    <AttachmentViewerProvider
      attachmentRegistry={composer.attachmentRegistry}
      onViewAttachment={composer.sidePanel.handleViewAttachment}
      onViewImage={composer.sidePanel.handleViewImage}
    >
      {chatComposerViewValue}
    </AttachmentViewerProvider>
  );
}
