import { useMountEffect } from "../../../shared/hooks/useMountEffect.js";
import { AttachmentViewerProvider } from "../../attachments/AttachmentAndImageViewer.jsx";
import { useActivePromotion } from "../../marketing/useActivePromotion.js";
import "react-tooltip";
import { useCallback, useEffect, useState } from "react";
import { connectChatController } from "./actions/connectChatController.js";
import { useMessageTextGetters } from "./hooks/useMessageTextGetters.js";
import { useSelectedMessageActions } from "./hooks/useSelectedMessageActions.js";
import { useComposerGuards } from "./hooks/useComposerGuards.js";
import { useActiveChatSettings } from "./hooks/useActiveChatSettings.js";
import { useComposerShortcuts } from "./hooks/useComposerShortcuts.js";
import { useChatComposerState } from "./hooks/useChatComposerState.js";
import { useResponseActions } from "./hooks/useResponseActions.jsx";
import { useChatActions } from "./hooks/useChatActions.js";
import { ComposerProviders } from "./context/ComposerProviders.jsx";
import { ChatSpaceBackground } from "./ChatSpaceBackground.jsx";
import { useChatView } from "./hooks/useChatView.js";
import { useModelSelection } from "./hooks/useModelSelection.js";
import { useChatGeneration } from "./hooks/useChatGeneration.js";
import { useMessageEditing } from "./hooks/useMessageEditing.js";
import { useComposerSubmission } from "./hooks/useComposerSubmission.js";
import { useLastMessageMinHeight } from "./hooks/useLastMessageMinHeight.js";
import { useDraftInsertions } from "./hooks/useDraftInsertions.js";
import { useSelectionHandler } from "./hooks/useSelectionHandler.js";

const defaultPageProps = {
  onTemporaryChatStarted: async () => {},
  onNewChatPersisted: async () => {},
  onNewChatRequested: () => {},
  onCreateNewChatInFolder: () => {},
  onNotification: () => {},
  onUnauthorized: () => {},
  sidebarOpen: true,
  sidebarWidth: 0,
  useClientSideModel: true,
  defaultEditingIndex: -1,
  allowResetCharacter: true,
  showNavBar: true,
};

function applyDefaults(props, defaults) {
  const result = { ...props };
  for (const [name, value] of Object.entries(defaults)) {
    if (result[name] === undefined) {
      result[name] = value;
    }
  }
  return result;
}

export function ChatComposer(props) {
  const page = applyDefaults(props, defaultPageProps);
  const {
    chatID,
    overrideBotAvatarURL,
    onUnauthorized,
    sidebarOpen,
    sidebarWidth,
    preloadChatData,
    preloadUserData,
    defaultEditingIndex,
    allowChangeModel,
    orgDefaultModel,
    chatFeatures,
    onCloseDesktopSidebar,
    orgModelSettings,
    systemCharacters,
    searchTarget,
    authenticated,
    onUserProfileClick,
    defaultSelectedCharacter,
    onOpenPluginsSettings,
    onForkChat,
    onOpenShareChatPopup,
    initialChatSystemMessage,
    chatController,
    setKBWelcomePopup,
    setCloudStorageExceedPopupData,
  } = page;

  const activePromotion = useActivePromotion();
  const [loading, setLoading] = useState(!!chatController?.getIsLoading());
  const [agentErrorText, setAgentErrorText] = useState("");
  const [agentErrorType, setAgentErrorType] = useState("");
  const composer = useChatComposerState({
    allowChangeModel,
    chatController,
    chatFeatures,
    chatID,
    defaultEditingIndex,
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
    connectChatController({
      messageHistoryRef: composer.messageHistoryRef,
      scrollChatInstantly: composer.scrollChatInstantly,
      focusTextInput: composer.composerInput.focusTextInput,
      updateLastMessageMinHeight,
      createResponseGenerator: generation.createResponseGenerator,
      getErrorMessage: generation.getErrorMessage,
      subscribeToGenerator: generation.subscribeToGenerator,
      checkIsExampleChat: view.checkIsExampleChat,
      cancelWaitingSend: composer.composerState.cancelWaitingSend,
      chatController,
      content: composer.content,
      customModels: composer.chatModel.customModels,
      defaultModel: composer.chatModel.defaultModel,
      composerAreaRef: composer.composerInput.composerAreaRef,
      composerContainerRef: composer.composerInput.composerContainerRef,
      generatorCleanupsRef: composer.generatorCleanupsRef,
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
  const { query, router } = composer.composerInput;
  const { handleMessageContentUpdate } = composer.draftActions;
  useEffect(() => {
    if (query.message && chatID) {
      handleMessageContentUpdate(query.message);
      router.replace({ pathname: "/" }, undefined, { shallow: true });
    }
  }, [chatID, query.message, router, handleMessageContentUpdate]);
  const composerSettings = useActiveChatSettings({
    messageHistoryRef: composer.messageHistoryRef,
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
  const view = useChatView({ composer, page, loading });
  const modelSelection = useModelSelection({ composer, page });
  const textGetters = useMessageTextGetters({
    fallbackCharacter: composer.chatModel.fallbackCharacter,
    fallbackModel: composer.chatModel.fallbackModel,
    firstAssistantMessage: composer.composerState.firstAssistantMessage,
    getLatestUserMemories: composer.getLatestUserMemories,
    systemCharacters,
    userCharacters: composer.chatModel.userCharacters,
  });
  const generation = useChatGeneration({
    composer,
    page,
    settings: composerSettings,
    textGetters,
    clientSideModel: modelSelection.clientSideModel,
    setAgentErrorText,
    setAgentErrorType,
  });
  const guards = useComposerGuards({
    authenticated,
    persistMessages: composer.persistMessages,
    scrollChatTo: composer.scrollChatTo,
    ...generation,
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
    setPluginNeedingSignIn: composer.setPluginNeedingSignIn,
    setAgentErrorText,
    setAgentErrorType,
    activeThinkingOptions: composer.activeThinkingOptions,
    activeMemorySettings: composer.draftActions.activeMemorySettings,
    activeModelParameters: composerSettings.activeModelParameters,
  });
  const editing = useMessageEditing({
    composer,
    page,
    settings: composerSettings,
    guards,
    loading,
  });
  const submission = useComposerSubmission({
    composer,
    page,
    settings: composerSettings,
    guards,
    generation,
    modelSelection,
    textGetters,
    loading,
    regenerateFromMessage: editing.regenerateFromMessage,
    showRecentMessages: view.showRecentMessages,
  });
  const updateLastMessageMinHeight = useLastMessageMinHeight(composer);
  const draftInsertions = useDraftInsertions(composer);
  const handleComposerSelection = useSelectionHandler({
    composer,
    page,
    selectPrompt: draftInsertions.selectPrompt,
  });
  const handlePluginClick = useCallback(
    (pluginID) => {
      onOpenPluginsSettings(pluginID);
    },
    [onOpenPluginsSettings],
  );
  const markCompleted = useCallback(() => {
    setTimeout(() => {
      guards.clearErrors();
      composer.composerInput.focusTextInput();
    }, 500);
  }, [composer.composerInput.focusTextInput]);
  const selection = useSelectedMessageActions({
    persistMessages: composer.persistMessages,
    chatController,
    messages: composer.messages,
    selectedMessageUUIDs: composer.selectedMessageUUIDs,
    setIsPinnedMessagesOpen: composer.composerState.setIsPinnedMessagesOpen,
    setSelectMode: composer.setSelectMode,
    setSelectedMessageUUIDs: composer.setSelectedMessageUUIDs,
  });
  const answers = useResponseActions({
    allPlugins: composer.allPlugins,
    persistMessages: composer.persistMessages,
    ...generation,
    chatController,
    chatID,
    ...composer.chatModel,
    enhancedRendering: composer.composerState.enhancedRendering,
    handlePluginClick,
    pluginsInUse: composerSettings.pluginsInUse,
    messages: composer.messages,
    onUserProfileClick,
    setViewedCharacter: composer.setViewedCharacter,
    setModelInfoDialogModel: composer.setModelInfoDialogModel,
    finalizeResponsePrompt: composer.composerState.finalizeResponsePrompt,
    currentUserProfile: composer.composerState.currentUserProfile,
    activeMemorySettings: composer.draftActions.activeMemorySettings,
    activeBotAvatarURL: composerSettings.activeBotAvatarURL,
    activeModelParameters: composerSettings.activeModelParameters,
  });
  const chatActions = useChatActions({
    messageHistoryRef: composer.messageHistoryRef,
    selectModel: composer.composerInput.selectModel,
    focusTextInput: composer.composerInput.focusTextInput,
    createChatTitle: submission.createChatTitle,
    clearDraft: composer.draftActions.clearDraft,
    chatID,
    enableKB: composer.enableKB,
    ...composer.chatModel,
    messages: composer.messages,
    onForkChat,
    onOpenShareChatPopup,
    setEnableKB: composer.setEnableKB,
    setIsModelSettingsDialogOpen: composer.composerState.setIsModelSettingsDialogOpen,
    setIsPinnedMessagesOpen: composer.composerState.setIsPinnedMessagesOpen,
    setIsChatSnapshotViewerDialogOpen: composer.setIsChatSnapshotViewerDialogOpen,
    setIsTemporaryChat: composer.setIsTemporaryChat,
    setKBWelcomePopup,
    setWebSearchSources: composer.composerState.setWebSearchSources,
    setSnapshotID: composer.setSnapshotID,
    setPluginInputRequest: composer.setPluginInputRequest,
  });
  return (
    <AttachmentViewerProvider
      attachmentRegistry={composer.attachmentRegistry}
      onViewAttachment={composer.sidePanel.handleViewAttachment}
      onViewImage={composer.sidePanel.handleViewImage}
    >
      <ComposerProviders
        page={page}
        composer={composer}
        settings={composerSettings}
        guards={guards}
        textGetters={textGetters}
        selection={selection}
        answers={answers}
        chatActions={chatActions}
        view={view}
        modelSelection={modelSelection}
        generation={generation}
        editing={editing}
        submission={submission}
        draftInsertions={draftInsertions}
        status={{ loading, agentErrorType, agentErrorText }}
        activePromotion={activePromotion}
        handleComposerSelection={handleComposerSelection}
        markCompleted={markCompleted}
      >
        <ChatSpaceBackground key={chatID} />
      </ComposerProviders>
    </AttachmentViewerProvider>
  );
}
