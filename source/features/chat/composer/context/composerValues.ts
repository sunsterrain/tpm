import type {
  ChatActions,
  ChatGeneration,
  ChatView,
  Composer,
  ComposerGuards,
  ComposerPage,
  ComposerSettings,
  ComposerSubmission,
  DraftInsertions,
  MessageEditing,
  MessageTextGetters,
  ModelSelection,
  ResponseActions,
  SelectedMessageActions,
} from "../composerTypes.ts";
import { isChatFeatureEnabled } from "../../chatFeatures.ts";

export function getWorkspaceOptions({
  page,
  composer,
  modelSelection,
  activePromotion,
}: {
  page: ComposerPage;
  composer: Composer;
  modelSelection: ModelSelection;
  activePromotion: any;
}) {
  const { composerState, chatModel, draftActions, composerInput } = composer;
  return {
    allPlugins: composer.allPlugins,
    allowChangeModel: page.allowChangeModel,
    allowCustomModel: page.allowCustomModel,
    allowResetCharacter: page.allowResetCharacter,
    allowToShowCostEstimation: page.allowToShowCostEstimation,
    chatFeatures: page.chatFeatures,
    customBrandSection: page.customBrandSection,
    activePromotion,
    endDateShort: activePromotion?.endDateShort,
    percentOff: activePromotion?.percentOff,
    hasSeenPromotion: composerState.hasSeenPromotion,
    setHasSeenPromotion: composerState.setHasSeenPromotion,
    footerMessage: page.footerMessage,
    isLicenseRequired: composerState.isLicenseRequired,
    isAnonymousUser: composerState.isAnonymousUser,
    currentUserProfile: composerState.currentUserProfile,
    orgForcedCharacter: page.orgForcedCharacter,
    orgModelSettings: page.orgModelSettings,
    orgPrompts: page.orgPrompts,
    systemCharacters: page.systemCharacters,
    systemModels: page.systemModels,
    showBuyButton: page.showBuyButton,
    showFirstMsgTooltip: page.showFirstMsgTooltip,
    showWelcomeMessage: page.showWelcomeMessage,
    welcomeMessage: page.welcomeMessage,
    requireSelectCharacterBeforeChat: page.requireSelectCharacterBeforeChat,
    initialChatSystemMessage: page.initialChatSystemMessage,
    installedModels: chatModel.installedModels,
    useClientSideModel: page.useClientSideModel,
    canPickCharacters:
      isChatFeatureEnabled("pickCharacters", page.chatFeatures) && !page.orgForcedCharacter,
    canUseMemory: draftActions.canUseMemory,
    canUseCommunityPrompts: composerInput.canUseCommunityPrompts,
    canShowMultiResponseInfo: composer.canShowMultiResponseInfo,
    usesManagedKeysOnly: composerInput.usesManagedKeysOnly,
    hasUsageLimits: composerState.hasUsageLimits,
    enableFloatingToolbar: composer.enableFloatingToolbar,
    showOpenInCodePen: composer.showOpenInCodePen,
    showPlayButton: composerState.showPlayButton,
    showKnowledgeBaseResults: composerState.showKnowledgeBaseResults,
    isTextToSpeechEnabled: modelSelection.isTextToSpeechEnabled,
    fontSize: composerState.fontSize,
    contentWidth: composer.contentWidth,
    logoAlign: chatModel.logoAlign,
    searchEngine: composerState.searchEngine,
  };
}

export function getChatPageActions({
  page,
  composer,
}: {
  page: ComposerPage;
  composer: { composerInput: any };
}) {
  const { composerInput } = composer;
  return {
    onCreateNewChatInFolder: page.onCreateNewChatInFolder,
    onDeleteChat: page.onDeleteChat,
    onEditChatTitle: page.onEditChatTitle,
    onExportChat: page.onExportChat,
    onGlobalModelSettingsClick: page.onGlobalModelSettingsClick,
    onNewChatRequested: page.onNewChatRequested,
    onNotification: page.onNotification,
    onOpenManageSharedLinks: page.onOpenManageSharedLinks,
    onOpenPluginsSettings: page.onOpenPluginsSettings,
    onOpenProjectSettings: page.onOpenProjectSettings,
    onOpenShareChatPopup: page.onOpenShareChatPopup,
    onRequestCloudLogin: page.onRequestCloudLogin,
    onRestoreToNewChat: page.onRestoreToNewChat,
    onSidebarMenuClick: page.onSidebarMenuClick,
    onSpeechSettingClick: page.onSpeechSettingClick,
    setOpenBuy: page.setOpenBuy,
    setOpenCharacterList: page.setOpenCharacterList,
    preloadChatData: page.preloadChatData,
    sidebarOpen: page.sidebarOpen,
    showNavBar: page.showNavBar,
    router: composerInput.router,
  };
}

export function getChatSession({
  page,
  composer,
  settings,
  view,
  status,
}: {
  page: ComposerPage;
  composer: Composer;
  settings: ComposerSettings;
  view: ChatView;
  status: any;
}) {
  const { chatModel, composerInput, composerState } = composer;
  return {
    chatID: page.chatID,
    chatController: page.chatController,
    chatTitle: composer.chatTitle,
    setChatTitle: composer.setChatTitle,
    currentFolder: chatModel.currentFolder,
    messages: composer.messages,
    lastMessage: composerInput.lastMessage,
    deltaMessage: composer.deltaMessage,
    streamedContent: view.streamedContent,
    loading: status.loading,
    isStreaming: composer.isStreaming,
    setIsStreaming: composer.setIsStreaming,
    agentError: composer.agentError,
    agentErrorType: status.agentErrorType,
    agentErrorText: status.agentErrorText,
    isNewChat: composer.isNewChat,
    persisted: composer.persisted,
    isTemporaryChat: composer.isTemporaryChat,
    canUseTemporaryChats: composer.canUseTemporaryChats,
    estimatedCost: composer.estimatedCost,
    activeSystemMessage: composer.activeSystemMessage,
    setActiveSystemMessage: composer.setActiveSystemMessage,
    canContinueResponse: view.canContinueResponse,
    searchTarget: page.searchTarget,
    highlightedMessageIndex: settings.highlightedMessageIndex,
    skippedMessagesCount: composerState.skippedMessagesCount,
    lastMessageMinHeight: composerState.lastMessageMinHeight,
    messageHistoryRef: composer.messageHistoryRef,
    chatMessagesScrollerRef: composer.chatMessagesScrollerRef,
    composerContainerRef: composerInput.composerContainerRef,
    composerAreaRef: composerInput.composerAreaRef,
    checkIsExampleChat: view.checkIsExampleChat,
    scrollToMessageIndex: view.scrollToMessageIndex,
    contextResults: composer.contextResults,
  };
}

export function getComposerModel({
  composer,
  settings,
  answers,
  chatActions,
  modelSelection,
  handleComposerSelection,
}: {
  composer: Composer;
  settings: ComposerSettings;
  answers: ResponseActions;
  chatActions: ChatActions;
  modelSelection: ModelSelection;
  handleComposerSelection: () => void;
}) {
  const { composerState, chatModel, composerInput, draftActions } = composer;
  return {
    character: composer.character,
    setCharacter: composer.setCharacter,
    assistantTitle: composerState.assistantTitle,
    fallbackCharacter: chatModel.fallbackCharacter,
    clearCharacter: modelSelection.clearCharacter,
    findCharacterByID: chatModel.findCharacterByID,
    modelInfo: chatModel.modelInfo,
    fallbackModel: chatModel.fallbackModel,
    getModelInfo: chatModel.getModelInfo,
    modelParameters: composer.modelParameters,
    setModelParameters: composer.setModelParameters,
    selectedMultimodelIDs: chatModel.selectedMultimodelIDs,
    setSelectedMultimodelIDs: chatModel.setSelectedMultimodelIDs,
    responseModels: chatActions.responseModels,
    showModelPicker: modelSelection.showModelPicker,
    selectModel: composerInput.selectModel,
    selectCharacter: composerInput.selectCharacter,
    handleModelsSelected: chatActions.handleModelsSelected,
    handleComposerSelection,
    availableProviderToolIDs: chatActions.availableProviderToolIDs,
    pluginsInUse: settings.pluginsInUse,
    lookupPluginByCallParam: answers.lookupPluginByCallParam,
    toolInfoLookup: answers.toolInfoLookup,
    memories: draftActions.memories,
    activeBotAvatarURL: settings.activeBotAvatarURL,
    clientSideModel: modelSelection.clientSideModel,
    sideChatModel: modelSelection.sideChatModel,
  };
}

export function getComposerDraft({
  composer,
  settings,
  guards,
  generation,
  submission,
  draftInsertions,
}: {
  composer: Composer;
  settings: ComposerSettings;
  guards: ComposerGuards;
  generation: ChatGeneration;
  submission: ComposerSubmission;
  draftInsertions: DraftInsertions;
}) {
  const { draftActions, composerState, composerInput } = composer;
  return {
    draftContent: composer.content,
    handleMessageContentUpdate: draftActions.handleMessageContentUpdate,
    hasDraftContent: !!(composer.content.length || composerState.draftAttachments.length),
    editingIndex: composerState.editingIndex,
    draftAttachments: composerState.draftAttachments,
    setDraftAttachments: composerState.setDraftAttachments,
    pendingUploads: composerState.pendingUploads,
    setPendingUploads: composerState.setPendingUploads,
    failedUploads: composer.failedUploads,
    uploadProgressByFile: composerState.uploadProgressByFile,
    attachmentTotals: composerState.attachmentTotals,
    chatUploadsRef: composer.chatUploadsRef,
    attachmentRegistry: composer.attachmentRegistry,
    addDraftAttachments: draftInsertions.addDraftAttachments,
    isDragActive: composerInput.isDragActive,
    getRootProps: composerInput.getRootProps,
    isMessageSplitEnabled: composer.isMessageSplitEnabled,
    setIsMessageSplitEnabled: composer.setIsMessageSplitEnabled,
    splitQueuedContent: guards.splitQueuedContent,
    inputQueue: composer.inputQueue,
    maxLength: settings.maxLength,
    messageCharacterLimit: settings.messageCharacterLimit,
    hasCharacterLimit: settings.hasCharacterLimit,
    submitMessage: submission.submitMessage,
    saveEditedMessage: submission.saveEditedMessage,
    appendReplyAndSubmit: submission.appendReplyAndSubmit,
    cancelEditing: submission.cancelEditing,
    stopGenerators: generation.stopGenerators,
    cancelWaitingSend: composerState.cancelWaitingSend,
    isSendWaitingRef: composerState.isSendWaitingRef,
    ensureReadyToSend: guards.ensureReadyToSend,
    ensureLicensedFeatures: guards.ensureLicensedFeatures,
    clearErrors: guards.clearErrors,
    isProviderConfigured: guards.isProviderConfigured,
    selectPrompt: draftInsertions.selectPrompt,
    selectNextPlaceholder: draftInsertions.selectNextPlaceholder,
    selectedPrompt: composer.selectedPrompt,
    setSelectedPrompt: composer.setSelectedPrompt,
    textInputRef: composerInput.textInputRef,
    focusTextInput: composerInput.focusTextInput,
    isTextInputFocused: composer.isTextInputFocused,
    setIsTextInputFocused: composer.setIsTextInputFocused,
    setIsInputMultiline: composer.setIsInputMultiline,
    enterToSend: composerState.enterToSend,
    setEnterToSend: composerState.setEnterToSend,
    renderShortcut: composer.renderShortcut,
    voiceAutoSend: composerState.voiceAutoSend,
    inert: composerState.inert,
    showEstimatedCost: composer.showEstimatedCost,
  };
}

export function getComposerTools({
  composer,
  settings,
  chatActions,
}: {
  composer: Composer;
  settings: ComposerSettings;
  chatActions: ChatActions;
}) {
  const { composerInput, sidePanel, composerState } = composer;
  return {
    hiddenInputActions: composer.hiddenInputActions,
    setHiddenInputActions: composer.setHiddenInputActions,
    enableBackgroundMode: composer.enableBackgroundMode,
    setEnableBackgroundMode: composer.setEnableBackgroundMode,
    enableKB: composer.enableKB,
    setKnowledgeBaseEnabled: chatActions.setKnowledgeBaseEnabled,
    canUseOwnKeys: composerInput.canUseOwnKeys,
    canToggleThinking: settings.canToggleThinking,
    supportedReasoningEfforts: settings.supportedReasoningEfforts,
    activeThinkingOptions: composer.activeThinkingOptions,
    updateThinkingOptions: settings.updateThinkingOptions,
    openEditorClicked: composer.openEditorClicked,
    setOpenEditorClicked: composer.setOpenEditorClicked,
    shouldShowDraftEditorButton: composer.shouldShowDraftEditorButton,
    openDraftEditor: sidePanel.openDraftEditor,
    uploadDocumentButtonRef: composer.uploadDocumentButtonRef,
    promptLibraryButtonRef: composer.promptLibraryButtonRef,
    promptLibraryRef: composer.promptLibraryRef,
    characterListButtonRef: composer.characterListButtonRef,
    characterListRef: composer.characterListRef,
    outputSettingsMenuRef: composer.outputSettingsMenuRef,
    isOutputSettingsOpen: composerState.isOutputSettingsOpen,
    setIsOutputSettingsOpen: composerState.setIsOutputSettingsOpen,
    hasOutputSettings: composerState.hasOutputSettings,
    outputCustomInstructions: composerState.outputCustomInstructions,
    setOutputCustomInstructions: composerState.setOutputCustomInstructions,
    outputFormat: composerState.outputFormat,
    setOutputFormat: composerState.setOutputFormat,
    outputLanguage: composerState.outputLanguage,
    setOutputLanguage: composerState.setOutputLanguage,
    outputStyle: composerState.outputStyle,
    setOutputStyle: composerState.setOutputStyle,
    outputTone: composerState.outputTone,
    setOutputTone: composerState.setOutputTone,
  };
}

export function getMessageActions({
  guards,
  textGetters,
  selection,
  answers,
  chatActions,
  view,
  generation,
  editing,
  markCompleted,
}: {
  guards: ComposerGuards;
  textGetters: MessageTextGetters;
  selection: SelectedMessageActions;
  answers: ResponseActions;
  chatActions: ChatActions;
  view: ChatView;
  generation: ChatGeneration;
  editing: MessageEditing;
  markCompleted: any;
}) {
  return {
    startEditingMessage: editing.startEditingMessage,
    togglePinnedMessage: selection.togglePinnedMessage,
    deleteMessage: editing.deleteMessage,
    regenerateMessage: editing.regenerateMessage,
    excludeFromContext: editing.excludeFromContext,
    setMessageThreadIndex: editing.setMessageThreadIndex,
    openToolCall: view.openToolCall,
    showResponseInfo: view.showResponseInfo,
    markCompleted,
    getWelcomeMessages: textGetters.getWelcomeMessages,
    getMainResponse: guards.getMainResponse,
    getToolResultMessage: selection.getToolResultMessage,
    getCanvasResponse: generation.getCanvasResponse,
    regenerateLastMessage: editing.regenerateLastMessage,
    handleWebSearchSourcesClick: chatActions.handleWebSearchSourcesClick,
    renderAvatar: answers.renderAvatar,
    choosePrimaryResponse: answers.choosePrimaryResponse,
    combineResponses: answers.combineResponses,
    addModelResponse: answers.addModelResponse,
    replyToResponse: answers.replyToResponse,
    regenerateResponseReply: answers.regenerateResponseReply,
    removeResponseItem: answers.removeResponseItem,
    getActiveGenerator: answers.getActiveGenerator,
    forkChat: chatActions.forkChat,
    shareArtifact: chatActions.shareArtifact,
  };
}

export function getChatHeaderActions({
  composer,
  chatActions,
  view,
  editing,
  submission,
}: {
  composer: Composer;
  chatActions: ChatActions;
  view: ChatView;
  editing: MessageEditing;
  submission: ComposerSubmission;
}) {
  const { sidePanel } = composer;
  return {
    createChatTitle: submission.createChatTitle,
    clearChatContext: view.clearChatContext,
    resetChat: editing.resetChat,
    handleRegenerateTitleClicked: chatActions.handleRegenerateTitleClicked,
    pinnedChatMessages: chatActions.pinnedChatMessages,
    openPinnedMessages: chatActions.openPinnedMessages,
    openShareChatPopup: chatActions.openShareChatPopup,
    changeIsTemporaryChat: chatActions.changeIsTemporaryChat,
    toggleChatInfo: sidePanel.toggleChatInfo,
    isHeaderBusy: composer.isHeaderBusy,
    setIsHeaderBusy: composer.setIsHeaderBusy,
  };
}

export function getMessageSelection({
  composer,
  selection,
}: {
  composer: Composer;
  selection: SelectedMessageActions;
}) {
  return {
    selectMode: composer.selectMode,
    canSelectMessages: composer.canSelectMessages,
    toggleSelectMode: selection.toggleSelectMode,
    selectedMessageUUIDs: composer.selectedMessageUUIDs,
    setSelectedMessageUUIDs: composer.setSelectedMessageUUIDs,
    selectAllMessages: selection.selectAllMessages,
    deselectAllMessages: selection.deselectAllMessages,
    deleteSelectedMessages: selection.deleteSelectedMessages,
    invertSelection: selection.invertSelection,
    includeSelectedInContext: selection.includeSelectedInContext,
    excludeSelectedFromContext: selection.excludeSelectedFromContext,
  };
}

export function getChatPanels({
  composer,
  chatActions,
}: {
  composer: Composer;
  chatActions: ChatActions;
}) {
  const { sidePanel, composerInput, draftActions, composerState } = composer;
  return {
    activePanel: sidePanel.activePanel,
    closePanel: sidePanel.closePanel,
    closePanelAndFocus: composerInput.closePanelAndFocus,
    isDraftEditorOpen: sidePanel.isDraftEditorOpen,
    isChatInfoOpen: sidePanel.isChatInfoOpen,
    handleMessageSelected: chatActions.handleMessageSelected,
    handleViewSnapshot: chatActions.handleViewSnapshot,
    artifactVersions: composer.artifactVersions,
    artifactsGroupsMap: composer.artifactsGroupsMap,
    selectArtifact: composer.selectArtifact,
    selectedArtifact: composer.selectedArtifact,
    pinArtifacts: composer.pinArtifacts,
    setPinArtifacts: composer.setPinArtifacts,
    viewedImage: sidePanel.viewedImage,
    setViewedImage: sidePanel.setViewedImage,
    viewedCharacter: composer.viewedCharacter,
    setViewedCharacter: composer.setViewedCharacter,
    viewedCharacterMemories: draftActions.viewedCharacterMemories,
    sideChats: composer.sideChats,
    setSideChats: composer.setSideChats,
    setSideChatSettings: composer.setSideChatSettings,
    snapshotID: composer.snapshotID,
    dialogs: composer.dialogs,
    modelSettings: chatActions.modelSettings,
    openedToolCall: composer.openedToolCall,
    setOpenedToolCall: composer.setOpenedToolCall,
    modelInfoDialogModel: composer.modelInfoDialogModel,
    setModelInfoDialogModel: composer.setModelInfoDialogModel,
    responseInfo: composer.responseInfo,
    setResponseInfo: composer.setResponseInfo,
    webSearchSources: composerState.webSearchSources,
    setWebSearchSources: composerState.setWebSearchSources,
    pluginNeedingSignIn: composer.pluginNeedingSignIn,
    setPluginNeedingSignIn: composer.setPluginNeedingSignIn,
    pluginInputRequest: composer.pluginInputRequest,
    setPluginInputRequest: composer.setPluginInputRequest,
  };
}
