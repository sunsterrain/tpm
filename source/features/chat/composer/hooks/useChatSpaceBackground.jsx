import { useChatComposerRenderAvatar } from "./useChatComposerRenderAvatar.jsx";
import { isChatFeatureEnabled } from "../../chatFeatures.js";
import { useChatComposerHandleModelsSelected } from "./useChatComposerHandleModelsSelected.js";
import { ChatSpaceBackground } from "../ChatSpaceBackground.jsx";

export function useChatSpaceBackground({
  ActivePromotionHookResult,
  messageHistoryRef,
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
  characterListButtonRef,
  persistMessages,
  getResponseGenerator,
  getActiveModelParameters,
  getErrorMessage,
  getMultiResponse,
  handleSaveEditedMessage,
  submitMessage,
  getChatTitle,
  getPromptSearchRange,
  selectNextPlaceholder,
  startEditingMessage,
  isChatID,
  scrollToMessageIndex,
  setSideChatSettings,
  canUseTemporaryChats,
  character,
  composerState: charactersByMessageLimitsResult,
  chatController,
  chatFeatures,
  chatID,
  chatTitle,
  sidePanel: closePanelResult,
  content,
  streamedContent,
  contentWidth,
  customBrandSection,
  deltaMessage,
  divRef,
  characterListRef,
  chatMessagesScrollerRef,
  promptLibraryRef,
  dy,
  enableBackgroundMode,
  enableFloatingToolbar,
  enableKB,
  endDateShort,
  estimatedCost,
  chatModel: fallbackCharacterResult,
  selectArtifactResultFlag: isAppDialogOpen,
  viewedCharacter,
  isMessageSplitEnabled,
  isVoiceInputOpen,
  isHeaderBusy,
  isTextInputFocused,
  footerMessage,
  messageActions,
  handleGetAIResponse,
  draftActions,
  handlePluginClick,
  handleRegenerate,
  cancelEditing,
  handleStopAllGenerators,
  handleFocusTextInput,
  selectAgentOrModel,
  hiddenInputActions,
  initialChatSystemMessage,
  inputQueue,
  isChatFeatureEnabledResult,
  composerInput: isDragActiveResult,
  shouldShowDraftEditorButton,
  isNewChat,
  isChatLimitsDialogOpen,
  openToolCall,
  isPromptPreviewOpen,
  isChatSnapshotViewerDialogOpen,
  isTemporaryChat,
  selectArtifactResultItems,
  loading,
  canSelectMessages,
  maxLengthResult,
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
  part2: part,
  part4,
  percentOff,
  persisted,
  pinArtifacts,
  plugin,
  preloadChatData,
  chatUploadsRef,
  selectArtifactResultRef: uploadButtonRef,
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
  setIsAppDialogOpen,
  setViewedCharacter,
  setIsMessageSplitEnabled,
  setIsVoiceInputOpen,
  setIsHeaderBusy,
  setIsTextInputFocused,
  setIsInputMultiline,
  setHiddenInputActions,
  setIsChatLimitsDialogOpen,
  setOpenToolCall,
  setIsPromptPreviewOpen,
  setIsChatSnapshotViewerDialogOpen,
  setIsTemporaryChat,
  setSideChats,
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
  setSelectedPrompt,
  setPluginInputRequest,
  setIsStreaming: setStreaming,
  setActiveSystemMessage: setSystemMessage,
  showBuyButton,
  showEstimatedCost,
  showFirstMsgTooltip,
  showModelPicker,
  showNavBar,
  showOpenInCodePen,
  showWelcomeMessage,
  sidebarOpen,
  snapshotID,
  selectArtifactResultState: selectedPrompt,
  agentError,
  pluginInputRequest,
  failedUploads,
  activeThinkingOptions,
  isStreaming: streaming,
  systemCharacters,
  activeSystemMessage: systemMessage,
  systemModels,
  text,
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
}) {
  const renderAvatarResult = useChatComposerRenderAvatar({
    allPlugins,
    persistMessages,
    createResponseGenerator: getResponseGenerator,
    readActiveModelParameters: getActiveModelParameters,
    describeError: getErrorMessage,
    generateMultiResponse: getMultiResponse,
    chatController,
    chatID,
    ...fallbackCharacterResult,
    enhancedRendering: charactersByMessageLimitsResult.enhancedRendering,
    handlePluginClick,
    pluginsInUse: maxLengthResult.pluginsInUse,
    messages,
    onUserProfileClick,
    setViewedCharacter,
    setModel,
    trimmed: charactersByMessageLimitsResult.trimmed,
    currentUserProfile: charactersByMessageLimitsResult.currentUserProfile,
    activeMemorySettings: draftActions.activeMemorySettings,
    activeBotAvatarURL: maxLengthResult.activeBotAvatarURL,
    activeModelParameters: maxLengthResult.activeModelParameters,
  });
  const isChatFeatureEnabledResult4 =
    isChatFeatureEnabled("pickCharacters", chatFeatures) && !orgForcedCharacter;
  const hasDraftContent = !!(
    content.length || charactersByMessageLimitsResult.draftAttachments.length
  );
  const handleModelsSelectedResult = useChatComposerHandleModelsSelected({
    messageHistoryRef,
    selectModel: isDragActiveResult.selectModel,
    focusTextInput: isDragActiveResult.focusTextInput,
    createChatTitle: getChatTitle,
    clearDraft: draftActions.clearDraft,
    chatID,
    enableKB,
    ...fallbackCharacterResult,
    messages,
    onForkChat,
    onOpenShareChatPopup,
    setEnableKB,
    setIsModelSettingsDialogOpen: charactersByMessageLimitsResult.setIsModelSettingsDialogOpen,
    setIsPinnedMessagesOpen: charactersByMessageLimitsResult.setIsPinnedMessagesOpen,
    setIsChatSnapshotViewerDialogOpen,
    setIsTemporaryChat,
    setKBWelcomePopup,
    setRecord: charactersByMessageLimitsResult.setRecord,
    setSnapshotID,
    setPluginInputRequest,
  });
  const chatSpaceBackgroundNode = (
    <ChatSpaceBackground
      key={chatID}
      ActivePromotionHookResult={ActivePromotionHookResult}
      messageHistoryRef={messageHistoryRef}
      {...closePanelResult}
      allPlugins={allPlugins}
      allowChangeModel={allowChangeModel}
      allowCustomModel={allowCustomModel}
      allowResetCharacter={allowResetCharacter}
      allowToShowCostEstimation={allowToShowCostEstimation}
      appendReplyAndSubmit={appendReplyAndSubmit}
      artifactVersions={artifactVersions}
      artifactsGroupsMap={artifactsGroupsMap}
      {...charactersByMessageLimitsResult}
      attachmentRegistry={attachmentRegistry}
      {...handleModelsSelectedResult}
      buttonRef={buttonRef}
      characterListButtonRef={characterListButtonRef}
      {...isDragActiveResult}
      getWelcomeMessages={part.getWelcomeMessages}
      {...part4}
      saveEditedMessage={handleSaveEditedMessage}
      submitMessage={submitMessage}
      createChatTitle={getChatTitle}
      selectPrompt={getPromptSearchRange}
      selectNextPlaceholder={selectNextPlaceholder}
      startEditingMessage={startEditingMessage}
      {...messageActions}
      checkIsExampleChat={isChatID}
      scrollToMessageIndex={scrollToMessageIndex}
      setSideChatSettings={setSideChatSettings}
      canUseTemporaryChats={canUseTemporaryChats}
      character={character}
      chatController={chatController}
      chatFeatures={chatFeatures}
      chatID={chatID}
      chatTitle={chatTitle}
      content={content}
      streamedContent={streamedContent}
      contentWidth={contentWidth}
      {...fallbackCharacterResult}
      customBrandSection={customBrandSection}
      deltaMessage={deltaMessage}
      divRef={divRef}
      characterListRef={characterListRef}
      chatMessagesScrollerRef={chatMessagesScrollerRef}
      promptLibraryRef={promptLibraryRef}
      dy={dy}
      enableBackgroundMode={enableBackgroundMode}
      enableFloatingToolbar={enableFloatingToolbar}
      enableKB={enableKB}
      endDateShort={endDateShort}
      estimatedCost={estimatedCost}
      isAppDialogOpen={isAppDialogOpen}
      viewedCharacter={viewedCharacter}
      isMessageSplitEnabled={isMessageSplitEnabled}
      isVoiceInputOpen={isVoiceInputOpen}
      isHeaderBusy={isHeaderBusy}
      isTextInputFocused={isTextInputFocused}
      footerMessage={footerMessage}
      handleGetAIResponse={handleGetAIResponse}
      {...draftActions}
      handleRegenerate={handleRegenerate}
      cancelEditing={cancelEditing}
      stopGenerators={handleStopAllGenerators}
      addDraftAttachments={handleFocusTextInput}
      handleComposerSelection={selectAgentOrModel}
      hiddenInputActions={hiddenInputActions}
      initialChatSystemMessage={initialChatSystemMessage}
      inputQueue={inputQueue}
      isChatFeatureEnabledResult={isChatFeatureEnabledResult}
      isChatFeatureEnabledResult4={isChatFeatureEnabledResult4}
      hasDraftContent={hasDraftContent}
      shouldShowDraftEditorButton={shouldShowDraftEditorButton}
      {...maxLengthResult}
      isNewChat={isNewChat}
      isChatLimitsDialogOpen={isChatLimitsDialogOpen}
      isOpen5={openToolCall}
      isPromptPreviewOpen={isPromptPreviewOpen}
      isChatSnapshotViewerDialogOpen={isChatSnapshotViewerDialogOpen}
      isTemporaryChat={isTemporaryChat}
      sideChats={selectArtifactResultItems}
      loading={loading}
      {...renderAvatarResult}
      canSelectMessages={canSelectMessages}
      messages={messages}
      model={model}
      modelParameters={modelParameters}
      onCreateNewChatInFolder={onCreateNewChatInFolder}
      onDeleteChat={onDeleteChat}
      onEditChatTitle={onEditChatTitle}
      onExportChat={onExportChat}
      onGlobalModelSettingsClick={onGlobalModelSettingsClick}
      onNewChatRequested={onNewChatRequested}
      onNotification={onNotification}
      onOpenManageSharedLinks={onOpenManageSharedLinks}
      onOpenPluginsSetings={onOpenPluginsSetings}
      onOpenProjectSettings={onOpenProjectSettings}
      onOpenShareChatPopup={onOpenShareChatPopup}
      onRequestCloudLogin={onRequestCloudLogin}
      onRestoreToNewChat={onRestoreToNewChat}
      onSidebarMenuClick={onSidebarMenuClick}
      onSpeechSettingClick={onSpeechSettingClick}
      openEditorClicked={openEditorClicked}
      orgForcedCharacter={orgForcedCharacter}
      orgModelSettings={orgModelSettings}
      orgPrompts={orgPrompts}
      os={os}
      percentOff={percentOff}
      persisted={persisted}
      pinArtifacts={pinArtifacts}
      plugin={plugin}
      preloadChatData={preloadChatData}
      chatUploadsRef={chatUploadsRef}
      uploadButtonRef={uploadButtonRef}
      renderShortcut={renderShortcut}
      requireSelectCharacterBeforeChat={requireSelectCharacterBeforeChat}
      response={response}
      results={results}
      searchTarget={searchTarget}
      selectArtifact={selectArtifact}
      selectMode={selectMode}
      selectedArtifact={selectedArtifact}
      selectedMessageUUIDs={selectedMessageUUIDs}
      setCharacter={setCharacter}
      setChatTitle={setChatTitle}
      setEnableBackgroundMode={setEnableBackgroundMode}
      setIsAppDialogOpen={setIsAppDialogOpen}
      setViewedCharacter={setViewedCharacter}
      setIsMessageSplitEnabled={setIsMessageSplitEnabled}
      setIsVoiceInputOpen={setIsVoiceInputOpen}
      setIsHeaderBusy={setIsHeaderBusy}
      setIsTextInputFocused={setIsTextInputFocused}
      setIsInputMultiline={setIsInputMultiline}
      setHiddenInputActions={setHiddenInputActions}
      setIsChatLimitsDialogOpen={setIsChatLimitsDialogOpen}
      setOpenToolCall={setOpenToolCall}
      setIsPromptPreviewOpen={setIsPromptPreviewOpen}
      setIsChatSnapshotViewerDialogOpen={setIsChatSnapshotViewerDialogOpen}
      setSideChats={setSideChats}
      setModel={setModel}
      setModelParameters={setModelParameters}
      setOpenBuy={setOpenBuy}
      setOpenCharacterList={setOpenCharacterList}
      setOpenEditorClicked={setOpenEditorClicked}
      setPinArtifacts={setPinArtifacts}
      setPlugin={setPlugin}
      setResponse={setResponse}
      setSelectedMessageUUIDs={setSelectedMessageUUIDs}
      setSelectedPrompt={setSelectedPrompt}
      setPluginInputRequest={setPluginInputRequest}
      setIsStreaming={setStreaming}
      setActiveSystemMessage={setSystemMessage}
      showBuyButton={showBuyButton}
      showEstimatedCost={showEstimatedCost}
      showFirstMsgTooltip={showFirstMsgTooltip}
      showModelPicker={showModelPicker}
      showNavBar={showNavBar}
      showOpenInCodePen={showOpenInCodePen}
      showWelcomeMessage={showWelcomeMessage}
      sidebarOpen={sidebarOpen}
      snapshotID={snapshotID}
      selectedPrompt={selectedPrompt}
      agentError={agentError}
      pluginInputRequest={pluginInputRequest}
      failedUploads={failedUploads}
      activeThinkingOptions={activeThinkingOptions}
      isStreaming={streaming}
      systemCharacters={systemCharacters}
      activeSystemMessage={systemMessage}
      systemModels={systemModels}
      text={text}
      agentErrorType={agentErrorType}
      useClientSideModel={useClientSideModel}
      sideChatModel={sideChatModel}
      clientSideModel={clientSideModel}
      clearChatContext={handleClearContext}
      deleteMessage={handleDeleteMessageByUUID}
      regenerateMessage={regenerateMessage}
      excludeFromContext={handleExcludeMessagesFromContext}
      setMessageThreadIndex={chatComposerPartValue}
      resetChat={handleScrollToFirstResponse}
      openToolCall={updateIsOpen}
      showResponseInfo={updateResponse}
      markCompleted={markCompleted}
      canContinueResponse={canContinueResponse}
      welcomeMessage={welcomeMessage}
    />
  );
  return {
    chatSpaceBackgroundValue: chatSpaceBackgroundNode,
  };
}
