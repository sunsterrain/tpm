import { ContainerBox } from "../../components/ui/ContainerBox.jsx";
import { isChatFeatureEnabled } from "../../ChatUtilities.jsx";
import { ModelSettingsDialog } from "../ModelSettingsDialog.jsx";
import { AppDialog } from "../../Dialog.jsx";
import { Heading } from "../../components/ui/Heading.jsx";
import { Trans } from "@lingui/react";
import {
  WebSearchSourcesDialog,
  InputQueue,
  composerActionButtonClasses,
} from "../../ChatPage.jsx";
import { CurrentCharacter } from "../CurrentCharacter.jsx";
import { ChatLimitsDialog } from "../ChatLimitsDialog.jsx";
import { OutputSettingsDialog } from "../OutputSettingsDialog.jsx";
import { ToolCallDetails } from "../ToolCallDetails.jsx";
import { SelectionPanel } from "../SelectionPanel.jsx";
import { v4 as uuidv4 } from "uuid";
import { SideChat } from "../SideChat.jsx";
import { toast } from "react-hot-toast";
import { i18n as CoreI18n } from "@lingui/core";
import { Stack } from "../../components/ui/Stack.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { ChatSnapshotViewerDialog } from "../ChatSnapshotViewerDialog.jsx";
import { ShareArtifact } from "../ShareArtifact.jsx";
import { ResponseStatsDialog } from "../ResponseStatsDialog.jsx";
import { ImageViewerDialog } from "../../chat/AttachmentAndImageViewer.jsx";
import { ChatComposerChatRightPanel } from "./ChatComposerChatRightPanel.jsx";
import { ChatConversationColumn } from "./ChatConversationColumn.jsx";
import { PinnedMessages } from "./PinnedMessages.jsx";
import { ChatModelInfoDialog } from "./ChatModelInfoDialog.jsx";
import { Box } from "../../components/ui/Box.jsx";
export function ChatSpaceBackground({
  ActivePromotionHookResult,
  _ViewlSRef,
  activePanel,
  allPlugins,
  allowChangeModel,
  allowCustomModel,
  allowResetCharacter,
  allowToShowCostEstimation,
  appendReplyAndSubmit,
  artifactVersions,
  artifactsGroupsMap,
  assistantTitle,
  attachmentRegistry,
  availableProviderToolIDs,
  buttonRef,
  buttonRef2,
  selectCharacter,
  selectModel,
  focusTextInput,
  getWelcomeMessages,
  getMainResponse,
  ensureReadyToSend,
  clearErrors,
  ensureLicensedFeatures,
  splitQueuedContent,
  saveEditedMessage,
  submitMessage: handleThemedButtonClick,
  createChatTitle,
  selectPrompt,
  selectNextPlaceholder,
  startEditingMessage: handleEditMessage,
  togglePinnedMessage: handlePinMessage,
  checkIsExampleChat,
  scrollToMessageIndex,
  cancelWaitingSend,
  openDraftEditor,
  setSideChatSettings,
  canUseTemporaryChats,
  character,
  chatController,
  chatFeatures,
  chatID,
  chatTitle,
  closePanel,
  content,
  content3,
  contentWidth3: contentWidth,
  count,
  currentFolder,
  customBrandSection,
  db,
  deltaMessage,
  divRef,
  characterListRef,
  chatMessagesScrollerRef,
  promptLibraryRef,
  composerAreaRef,
  composerContainerRef,
  dx,
  dy,
  edittingIndex,
  enableBackgroundMode,
  enableFloatingToolbar2: enableFloatingToolbar,
  enableKB,
  endDateShort,
  enterToSend,
  estimatedCost,
  fallbackCharacter,
  fallbackModel,
  findCharacterByID,
  flag: isAppDialogOpen,
  viewedCharacter,
  isMessageSplitEnabled,
  isVoiceInputOpen: isVoiceInputButtonOpen,
  isHeaderBusy,
  isOutputSettingsOpen,
  isCharacterListOpen,
  hasSeenPromotion,
  isPromptLibraryOpen,
  isLicenseRequired,
  isTextInputFocused,
  fontSize2: fontSize,
  footerMessage,
  getModelInfo,
  getRootProps,
  getToolResultMessage,
  handleClose,
  handleExcludeFromContext,
  handleExit,
  handleGetAIResponse,
  handleIncludeInContext,
  handleInvertSelections,
  handleMessageContentUpdate,
  handleMessageSelected,
  handleModelSettingsClick,
  handleModelsSelected,
  handleRegenerate,
  handleRegenerateTitleClicked,
  handleSelectAll,
  handleViewSnapshot,
  handleWebSearchSourcesClick,
  hasUsageLimits,
  cancelEditing,
  stopGenerators: handleThemedButtonClick2,
  addDraftAttachments: handleAttachmentsParsed,
  handleComposerSelection: handleSelected,
  setKnowledgeBaseEnabled: setEnabled,
  hiddenInputActions,
  inert,
  initialChatSystemMessage,
  inputQueue,
  installedModels,
  isChatFeatureEnabledResult,
  isChatFeatureEnabledResult2,
  isChatFeatureEnabledResult3,
  isChatFeatureEnabledResult4,
  isDragActive,
  hasDraftContent,
  hasOutputSettings,
  shouldShowDraftEditorButton,
  usesManagedKeysOnly,
  canUseOwnKeys,
  canToggleThinking,
  isNewChat,
  isOpen,
  isOpen2,
  isOpen3,
  isOpen4,
  isOpen5,
  isOpen6,
  isOpen7,
  isTemporaryChat,
  sideChats,
  items4: supportedReasoningEfforts,
  pluginsInUse,
  loading,
  lookupPluginByCallParam,
  isAnonymousUser,
  isDraftEditorOpen,
  isChatInfoOpen,
  canSelectMessages,
  hasCharacterLimit,
  maxLength,
  memories,
  memories2,
  lastMessage: message,
  messageIndex,
  messages,
  model,
  modelInfo,
  modelParameters,
  onCreateNewChatInFolder,
  onDeleteChat,
  onEditChatTitle,
  onExportChat,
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
  openEditorClicked,
  orgForcedCharacter,
  orgModelSettings,
  orgPrompts,
  os,
  outputCustomInstructions,
  outputFormat,
  outputLanguage,
  outputStyle,
  outputTone,
  percentOff,
  persisted,
  pinArtifacts,
  plugin,
  preloadChatData,
  record: sourcesDialog,
  isSendWaitingRef,
  chatUploadsRef,
  uploadButtonRef: uploadDocumentButtonRef,
  textInputRef,
  renderAvatar,
  renderShortcut,
  requireSelectCharacterBeforeChat,
  response,
  responseModels,
  results,
  searchEngine,
  searchTarget,
  selectArtifact,
  selectMode,
  selectedArtifact,
  selectedMessageUUIDs,
  selectedMultimodelIDs,
  setCharacter,
  setChatTitle,
  setEnableBackgroundMode,
  setEnterToSend,
  setFlag,
  setViewedCharacter,
  setIsMessageSplitEnabled,
  setIsVoiceInputOpen,
  setIsHeaderBusy,
  setIsOutputSettingsOpen,
  setIsCharacterListOpen,
  setHasSeenPromotion,
  setIsPromptLibraryOpen,
  setIsTextInputFocused,
  setIsInputMultiline,
  setHiddenInputActions,
  setIsOpen,
  setIsOpen2,
  setIsOpen3,
  setIsOpen4,
  setIsOpen5,
  setIsOpen6,
  setIsOpen7,
  setSideChats,
  setModel,
  setModelParameters,
  setOpenBuy,
  setOpenCharacterList,
  setOpenEditorClicked,
  setOutputCustomInstructions,
  setOutputFormat,
  setOutputLanguage,
  setOutputStyle,
  setOutputTone,
  setPinArtifacts,
  setPlugin,
  setRecord,
  setResponse,
  setSelectedMessageUUIDs,
  setSelectedMultimodelIDs,
  setSelectedPrompt,
  setPluginInputRequest,
  setDraftAttachments,
  setPendingUploads,
  setViewedImage,
  setIsStreaming: setStreaming,
  setActiveSystemMessage: setSystemMessage,
  showBuyButton,
  showEstimatedCost2: showEstimatedCost,
  showFirstMsgTooltip,
  showKnowledgeBaseResults,
  showModelPicker,
  showNavBar,
  showOpenInCodePen,
  showPlayButton,
  showWelcomeMessage,
  sidebarOpen,
  skippedMessagesCount,
  snapshotID,
  selectedPrompt,
  agentError: modelInfo2,
  pluginInputRequest,
  draftAttachments,
  pendingUploads,
  uploadProgressByFile,
  failedUploads,
  viewedImage,
  activeThinkingOptions,
  isStreaming: streaming,
  systemCharacters,
  activeSystemMessage: systemMessage,
  systemModels,
  text,
  agentErrorType,
  pinnedAgents: align,
  router,
  toolInfoLookup,
  useClientSideModel,
  currentUserProfile,
  attachmentTotals,
  toggleChatInfo: handleToggleChatInfo,
  activeBotAvatarURL,
  messageCharacterLimit,
  updateThinkingOptions,
  sideChatModel,
  clientSideModel,
  isProviderConfigured,
  clearChatContext: handleClearContext,
  deleteMessage: handleDeleteMessage,
  regenerateMessage: handleRegenerateMessage,
  excludeFromContext: handleExcludeFromContext2,
  setMessageThreadIndex: handleSetMessageThreadIndex,
  resetChat: handleResetChat,
  openToolCall: handleToolCallClick,
  showResponseInfo: handleShowResponseInfo,
  markCompleted: handleCompleted,
  canContinueResponse,
  choosePrimaryResponse: setPrimaryResponse,
  combineResponses: handleAddFinalizeResponseClicked,
  addModelResponse: handleAddNewResponseClicked,
  replyToResponse: handleResponseReplied,
  regenerateResponseReply: handleRegenerateResponseMessage,
  removeResponseItem: handleDeleteResponseItem,
  getActiveGenerator: getGeneratorByResponseID,
  forkChat: handleForkChat,
  pinnedChatMessages: pinnedMessages,
  openPinnedMessages,
  openShareChatPopup: handleShareChat,
  shareArtifact,
  changeIsTemporaryChat: setIsTemporaryChat,
  voiceAutoSend,
  welcomeMessage,
}) {
  let character2;
  let modelInfo3;
  return (
    <ContainerBox
      className="resize-container"
      position="relative"
      extraClassName="dark:bg-[--main-dark-color]"
      layout="row"
      fullHeight
      minHeightZero
      grow
      data-element-id="chat-space-background"
    >
      <ChatConversationColumn
        ActivePromotionHookResult={ActivePromotionHookResult}
        _ViewlSRef={_ViewlSRef}
        allPlugins={allPlugins}
        allowChangeModel={allowChangeModel}
        allowResetCharacter={allowResetCharacter}
        allowToShowCostEstimation={allowToShowCostEstimation}
        appendReplyAndSubmit={appendReplyAndSubmit}
        artifactVersions={artifactVersions}
        assistantTitle={assistantTitle}
        availableProviderToolIDs={availableProviderToolIDs}
        buttonRef={buttonRef}
        buttonRef2={buttonRef2}
        selectCharacter={selectCharacter}
        selectModel={selectModel}
        focusTextInput={focusTextInput}
        getWelcomeMessages={getWelcomeMessages}
        getMainResponse={getMainResponse}
        ensureReadyToSend={ensureReadyToSend}
        clearErrors={clearErrors}
        ensureLicensedFeatures={ensureLicensedFeatures}
        splitQueuedContent={splitQueuedContent}
        saveEditedMessage={saveEditedMessage}
        handleThemedButtonClick={handleThemedButtonClick}
        createChatTitle={createChatTitle}
        selectPrompt={selectPrompt}
        selectNextPlaceholder={selectNextPlaceholder}
        handleEditMessage={handleEditMessage}
        handlePinMessage={handlePinMessage}
        checkIsExampleChat={checkIsExampleChat}
        cancelWaitingSend={cancelWaitingSend}
        openDraftEditor={openDraftEditor}
        canUseTemporaryChats={canUseTemporaryChats}
        character={character}
        chatFeatures={chatFeatures}
        chatID={chatID}
        chatTitle={chatTitle}
        content={content}
        content3={content3}
        contentWidth3={contentWidth}
        count={count}
        currentFolder={currentFolder}
        customBrandSection={customBrandSection}
        db={db}
        deltaMessage={deltaMessage}
        divRef={divRef}
        characterListRef={characterListRef}
        chatMessagesScrollerRef={chatMessagesScrollerRef}
        promptLibraryRef={promptLibraryRef}
        composerAreaRef={composerAreaRef}
        composerContainerRef={composerContainerRef}
        dx={dx}
        dy={dy}
        edittingIndex={edittingIndex}
        enableBackgroundMode={enableBackgroundMode}
        enableKB={enableKB}
        endDateShort={endDateShort}
        enterToSend={enterToSend}
        estimatedCost={estimatedCost}
        fallbackCharacter={fallbackCharacter}
        fallbackModel={fallbackModel}
        findCharacterByID={findCharacterByID}
        isAppDialogOpen={isAppDialogOpen}
        isMessageSplitEnabled={isMessageSplitEnabled}
        isVoiceInputButtonOpen={isVoiceInputButtonOpen}
        isHeaderBusy={isHeaderBusy}
        isOutputSettingsOpen={isOutputSettingsOpen}
        isCharacterListOpen={isCharacterListOpen}
        hasSeenPromotion={hasSeenPromotion}
        isPromptLibraryOpen={isPromptLibraryOpen}
        isLicenseRequired={isLicenseRequired}
        isTextInputFocused={isTextInputFocused}
        fontSize2={fontSize}
        footerMessage={footerMessage}
        getModelInfo={getModelInfo}
        getRootProps={getRootProps}
        getToolResultMessage={getToolResultMessage}
        handleExcludeFromContext={handleExcludeFromContext}
        handleExit={handleExit}
        handleIncludeInContext={handleIncludeInContext}
        handleInvertSelections={handleInvertSelections}
        handleMessageContentUpdate={handleMessageContentUpdate}
        handleMessageSelected={handleMessageSelected}
        handleModelSettingsClick={handleModelSettingsClick}
        handleModelsSelected={handleModelsSelected}
        handleRegenerate={handleRegenerate}
        handleRegenerateTitleClicked={handleRegenerateTitleClicked}
        handleSelectAll={handleSelectAll}
        handleWebSearchSourcesClick={handleWebSearchSourcesClick}
        hasUsageLimits={hasUsageLimits}
        cancelEditing={cancelEditing}
        handleThemedButtonClick2={handleThemedButtonClick2}
        handleAttachmentsParsed={handleAttachmentsParsed}
        handleSelected={handleSelected}
        setEnabled={setEnabled}
        hiddenInputActions={hiddenInputActions}
        inert={inert}
        initialChatSystemMessage={initialChatSystemMessage}
        installedModels={installedModels}
        isChatFeatureEnabledResult={isChatFeatureEnabledResult}
        isChatFeatureEnabledResult2={isChatFeatureEnabledResult2}
        isChatFeatureEnabledResult3={isChatFeatureEnabledResult3}
        isChatFeatureEnabledResult4={isChatFeatureEnabledResult4}
        isDragActive={isDragActive}
        hasDraftContent={hasDraftContent}
        hasOutputSettings={hasOutputSettings}
        shouldShowDraftEditorButton={shouldShowDraftEditorButton}
        usesManagedKeysOnly={usesManagedKeysOnly}
        canUseOwnKeys={canUseOwnKeys}
        canToggleThinking={canToggleThinking}
        isNewChat={isNewChat}
        isTemporaryChat={isTemporaryChat}
        supportedReasoningEfforts={supportedReasoningEfforts}
        loading={loading}
        lookupPluginByCallParam={lookupPluginByCallParam}
        isAnonymousUser={isAnonymousUser}
        isDraftEditorOpen={isDraftEditorOpen}
        isChatInfoOpen={isChatInfoOpen}
        canSelectMessages={canSelectMessages}
        maxLength={maxLength}
        memories={memories}
        lastMessage={message}
        messageIndex={messageIndex}
        messages={messages}
        modelInfo={modelInfo}
        modelParameters={modelParameters}
        onCreateNewChatInFolder={onCreateNewChatInFolder}
        onDeleteChat={onDeleteChat}
        onEditChatTitle={onEditChatTitle}
        onExportChat={onExportChat}
        onGlobalModelSettingsClick={onGlobalModelSettingsClick}
        onNewChatRequested={onNewChatRequested}
        onNotification={onNotification}
        onOpenPluginsSetings={onOpenPluginsSetings}
        onOpenProjectSettings={onOpenProjectSettings}
        onOpenShareChatPopup={onOpenShareChatPopup}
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
        isSendWaitingRef={isSendWaitingRef}
        chatUploadsRef={chatUploadsRef}
        uploadDocumentButtonRef={uploadDocumentButtonRef}
        textInputRef={textInputRef}
        renderAvatar={renderAvatar}
        renderShortcut={renderShortcut}
        requireSelectCharacterBeforeChat={requireSelectCharacterBeforeChat}
        responseModels={responseModels}
        results={results}
        searchEngine={searchEngine}
        searchTarget={searchTarget}
        selectArtifact={selectArtifact}
        selectMode={selectMode}
        selectedMessageUUIDs={selectedMessageUUIDs}
        selectedMultimodelIDs={selectedMultimodelIDs}
        setCharacter={setCharacter}
        setChatTitle={setChatTitle}
        setEnableBackgroundMode={setEnableBackgroundMode}
        setEnterToSend={setEnterToSend}
        setFlag={setFlag}
        setIsMessageSplitEnabled={setIsMessageSplitEnabled}
        setIsVoiceInputOpen={setIsVoiceInputOpen}
        setIsHeaderBusy={setIsHeaderBusy}
        setIsOutputSettingsOpen={setIsOutputSettingsOpen}
        setIsCharacterListOpen={setIsCharacterListOpen}
        setHasSeenPromotion={setHasSeenPromotion}
        setIsPromptLibraryOpen={setIsPromptLibraryOpen}
        setIsTextInputFocused={setIsTextInputFocused}
        setIsInputMultiline={setIsInputMultiline}
        setHiddenInputActions={setHiddenInputActions}
        setIsOpen={setIsOpen}
        setIsOpen2={setIsOpen2}
        setIsOpen4={setIsOpen4}
        setIsOpen6={setIsOpen6}
        setModel={setModel}
        setOpenBuy={setOpenBuy}
        setOpenCharacterList={setOpenCharacterList}
        setOpenEditorClicked={setOpenEditorClicked}
        setPinArtifacts={setPinArtifacts}
        setPlugin={setPlugin}
        setSelectedMessageUUIDs={setSelectedMessageUUIDs}
        setSelectedPrompt={setSelectedPrompt}
        setDraftAttachments={setDraftAttachments}
        setPendingUploads={setPendingUploads}
        showBuyButton={showBuyButton}
        showEstimatedCost2={showEstimatedCost}
        showFirstMsgTooltip={showFirstMsgTooltip}
        showKnowledgeBaseResults={showKnowledgeBaseResults}
        showNavBar={showNavBar}
        showOpenInCodePen={showOpenInCodePen}
        showPlayButton={showPlayButton}
        showWelcomeMessage={showWelcomeMessage}
        sidebarOpen={sidebarOpen}
        skippedMessagesCount={skippedMessagesCount}
        modelInfo2={modelInfo2}
        draftAttachments={draftAttachments}
        pendingUploads={pendingUploads}
        uploadProgressByFile={uploadProgressByFile}
        failedUploads={failedUploads}
        activeThinkingOptions={activeThinkingOptions}
        systemCharacters={systemCharacters}
        systemModels={systemModels}
        text={text}
        agentErrorType={agentErrorType}
        align={align}
        router={router}
        useClientSideModel={useClientSideModel}
        currentUserProfile={currentUserProfile}
        attachmentTotals={attachmentTotals}
        handleToggleChatInfo={handleToggleChatInfo}
        messageCharacterLimit={messageCharacterLimit}
        updateThinkingOptions={updateThinkingOptions}
        clientSideModel={clientSideModel}
        isProviderConfigured={isProviderConfigured}
        handleClearContext={handleClearContext}
        handleDeleteMessage={handleDeleteMessage}
        handleRegenerateMessage={handleRegenerateMessage}
        handleExcludeFromContext2={handleExcludeFromContext2}
        handleSetMessageThreadIndex={handleSetMessageThreadIndex}
        handleResetChat={handleResetChat}
        handleToolCallClick={handleToolCallClick}
        handleShowResponseInfo={handleShowResponseInfo}
        handleCompleted={handleCompleted}
        canContinueResponse={canContinueResponse}
        setPrimaryResponse={setPrimaryResponse}
        handleAddFinalizeResponseClicked={handleAddFinalizeResponseClicked}
        handleAddNewResponseClicked={handleAddNewResponseClicked}
        handleResponseReplied={handleResponseReplied}
        handleRegenerateResponseMessage={handleRegenerateResponseMessage}
        handleDeleteResponseItem={handleDeleteResponseItem}
        getGeneratorByResponseID={getGeneratorByResponseID}
        handleForkChat={handleForkChat}
        pinnedMessages={pinnedMessages}
        openPinnedMessages={openPinnedMessages}
        handleShareChat={handleShareChat}
        shareArtifact={shareArtifact}
        setIsTemporaryChat={setIsTemporaryChat}
        voiceAutoSend={voiceAutoSend}
        welcomeMessage={welcomeMessage}
      />
      <ChatComposerChatRightPanel
        activePanel={activePanel}
        allowToShowCostEstimation={allowToShowCostEstimation}
        artifactsGroupsMap={artifactsGroupsMap}
        attachmentRegistry={attachmentRegistry}
        checkIsExampleChat={checkIsExampleChat}
        chatController={chatController}
        chatID={chatID}
        chatTitle={chatTitle}
        closePanel={closePanel}
        content={content}
        currentFolder={currentFolder}
        edittingIndex={edittingIndex}
        estimatedCost={estimatedCost}
        handleClose={handleClose}
        handleGetAIResponse={handleGetAIResponse}
        handleMessageContentUpdate={handleMessageContentUpdate}
        handleMessageSelected={handleMessageSelected}
        handleRegenerateTitleClicked={handleRegenerateTitleClicked}
        handleViewSnapshot={handleViewSnapshot}
        isTemporaryChat={isTemporaryChat}
        isAnonymousUser={isAnonymousUser}
        isDraftEditorOpen={isDraftEditorOpen}
        isChatInfoOpen={isChatInfoOpen}
        maxLength={maxLength}
        messages={messages}
        modelInfo={modelInfo}
        modelParameters={modelParameters}
        onRequestCloudLogin={onRequestCloudLogin}
        selectArtifact={selectArtifact}
        selectedArtifact={selectedArtifact}
        selectedMultimodelIDs={selectedMultimodelIDs}
        setPinArtifacts={setPinArtifacts}
        toolInfoLookup={toolInfoLookup}
        shareArtifact={shareArtifact}
      />
      {isChatFeatureEnabled("modelSettings", chatFeatures) && (
        <ModelSettingsDialog
          showSystemMessage={isChatFeatureEnabled(
            "systemMessage",
            chatFeatures,
          )}
          systemMessage={systemMessage}
          setSystemMessage={setSystemMessage}
          open={isOpen2}
          setOpen={setIsOpen2}
          modelInfo={modelInfo}
          setModel={(model) => {
            selectModel(model);
            setSelectedMultimodelIDs([model]);
            setTimeout(() => {
              focusTextInput();
            }, 400);
          }}
          modelParameters={modelParameters}
          onUpdateModelParameters={setModelParameters}
          streaming={streaming}
          setStreaming={setStreaming}
          allowChangeModel={
            allowChangeModel && !fallbackCharacter?.isEnforceDefaultModel
          }
          allowCustomModel={allowCustomModel}
          modelEnabledMap={orgModelSettings}
          systemModels={systemModels}
          isMultiModelMode={selectedMultimodelIDs.length > 1}
        />
      )}
      <AppDialog
        data-element-id="chat-pinned-messages-dialog"
        open={isOpen3}
        setOpen={setIsOpen3}
        wide={true}
      >
        <Heading level={3} scale="lg" weight="semibold" layout="center">
          <Trans id="AURbCJ" /* Pinned Messages */ />
        </Heading>
        <PinnedMessages
          allPlugins={allPlugins}
          handlePinMessage={handlePinMessage}
          scrollToMessageIndex={scrollToMessageIndex}
          contentWidth3={contentWidth}
          fontSize2={fontSize}
          handleWebSearchSourcesClick={handleWebSearchSourcesClick}
          lookupPluginByCallParam={lookupPluginByCallParam}
          messages={messages}
          renderAvatar={renderAvatar}
          setIsOpen3={setIsOpen3}
          showKnowledgeBaseResults={showKnowledgeBaseResults}
          showOpenInCodePen={showOpenInCodePen}
        />
      </AppDialog>
      <WebSearchSourcesDialog
        open={sourcesDialog.open}
        setOpen={(open) =>
          setRecord((previousRecord) => ({
            ...previousRecord,
            open,
          }))
        }
        sources={sourcesDialog.sources}
      />
      <AppDialog
        data-element-id="chat-agent-info-dialog"
        open={!!viewedCharacter}
        setOpen={setViewedCharacter}
        wide={true}
      >
        {viewedCharacter
          ? ((character2 = findCharacterByID(viewedCharacter.id)),
            (modelInfo3 = character2?.isEnforceDefaultModel
              ? getModelInfo(character2?.defaultModel)
              : null),
            (
              <CurrentCharacter
                character={character2}
                installedPlugins={allPlugins}
                responseModels={modelInfo3 ? [modelInfo3] : responseModels}
                allowChange={false}
                showDetails={true}
                modelTitle={modelInfo3?.title}
                showPlugins={isChatFeatureEnabled("usePlugins", chatFeatures)}
                memories={memories2}
                canUseTemporaryChats={canUseTemporaryChats}
              />
            ))
          : null}
      </AppDialog>
      <ChatModelInfoDialog
        allPlugins={allPlugins}
        canUseTemporaryChats={canUseTemporaryChats}
        chatFeatures={chatFeatures}
        customBrandSection={customBrandSection}
        fallbackCharacter={fallbackCharacter}
        getModelInfo={getModelInfo}
        memories={memories}
        model={model}
        responseModels={responseModels}
        setModel={setModel}
        activeBotAvatarURL={activeBotAvatarURL}
      />
      {isChatFeatureEnabled("showUsageLimitsMessage", chatFeatures) && (
        <ChatLimitsDialog
          open={isOpen4}
          setOpen={setIsOpen4}
          modelID={fallbackModel}
          characterID={fallbackCharacter?.id}
          pluginUUIDs={pluginsInUse?.map((item) => item.uuid)}
        />
      )}
      {inputQueue?.length ? (
        <Box
          position="fixed"
          px="10"
          layer="50"
          maxWidth="full"
          className="bottom-40 sm:end-20 sm:max-w-[300px]"
        >
          <InputQueue inputQueue={inputQueue} />
        </Box>
      ) : null}
      <OutputSettingsDialog
        open={isOpen}
        setOpen={setIsOpen}
        outputFormat={outputFormat}
        setOutputFormat={setOutputFormat}
        outputTone={outputTone}
        setOutputTone={setOutputTone}
        outputStyle={outputStyle}
        setOutputStyle={setOutputStyle}
        outputLanguage={outputLanguage}
        setOutputLanguage={setOutputLanguage}
        outputCustomInstructions={outputCustomInstructions}
        setOutputCustomInstructions={setOutputCustomInstructions}
        customInstructionsMaxLength={
          hasCharacterLimit ? messageCharacterLimit : undefined
        }
        actionButtonClassNames={composerActionButtonClasses}
      />
      <AppDialog
        data-element-id="chat-tool-call-detail-dialog"
        open={isOpen5}
        setOpen={setIsOpen5}
        wide2={true}
        position="top"
      >
        {isOpen5 ? (
          <ToolCallDetails
            toolCall={isOpen5?.toolCall}
            lookupPluginByCallParam={lookupPluginByCallParam}
            getToolResultMessage={getToolResultMessage}
          />
        ) : null}
      </AppDialog>
      {enableFloatingToolbar ? (
        <SelectionPanel
          cssSelector={'[data-element-id="response-block"]'}
          onQuote={(event) => {
            handleMessageContentUpdate((draft) => {
              const prefix = draft ? draft.trim() + "\n\n" : "";
              return `${prefix}> ${event.replace(/\n/g, "\n> ")}

`;
            });
            focusTextInput();
          }}
          onAsk={({ selectedText, position }) => {
            setSideChats((previousItems) => [
              ...previousItems,
              {
                id: uuidv4(),
                question: selectedText,
                historyMessages: messages,
                modelID: sideChatModel?.id,
                position,
              },
            ]);
          }}
        />
      ) : null}
      {sideChats.map((item) => (
        <SideChat
          question={item.question}
          position={item.position}
          historyMessages={item.historyMessages}
          modelID={item.modelID}
          showModelPicker={showModelPicker}
          onModelChange={(event) => {
            setSideChatSettings((previousSideChatSettings) => ({
              ...previousSideChatSettings,
              model: event,
            }));
            const title = getModelInfo(event)?.title || event;
            toast.success(
              CoreI18n._({
                id: "v_N3fQ" /* Side chat model set to {newModelTitle}. Future side chats will use this model. */,
                values: {
                  newModelTitle: title,
                },
              }),
            );
          }}
          onClose={() => {
            setSideChats((previousItems) =>
              previousItems.filter(
                (previousItem) => previousItem.id !== item.id,
              ),
            );
          }}
          key={item.id}
        />
      ))}
      <AppDialog
        data-element-id="chat-prompt-preview-dialog"
        open={isOpen6}
        setOpen={setIsOpen6}
        title={
          selectedPrompt?.title ||
          CoreI18n._({
            id: "mryL0B" /* Prompt Preview */,
          })
        }
        wide2={true}
        customZ="z-[80]"
        showCloseButton={false}
      >
        <Stack mt="4" space="4">
          <Box wrapText="keepAndWrap" textSize="sm">
            {selectedPrompt?.prompt || ""}
          </Box>
          <Row justify="end" gap="2">
            <Button
              data-element-id="chat-prompt-preview-use-button"
              variant="solid"
              rounded="xl"
              weight="semibold"
              layout="inlineCenter"
              gap="1.5"
              transition="colors"
              scale="sm"
              padding="wide"
              align="center"
              antialiased
              outlineOffset
              py="2.5"
              scaleSm="base"
              leading="normal"
              onClick={() => {
                setIsPromptLibraryOpen(false);
                selectPrompt(selectedPrompt);
                setIsOpen6(false);
              }}
            >
              <Trans id="v5uSXR" /* Use now */ />
            </Button>
            <Button
              data-element-id="chat-prompt-preview-close-button"
              onClick={() => {
                setIsOpen6(false);
              }}
              mutedWhenDisabled
              rounded="xl"
              weight="semibold"
              layout="inlineCenter"
              gap="1.5"
              transition="colors"
              scale="sm"
              padding="wide"
              align="center"
              antialiased
              outlineOffset
              fill="white"
              outlineColor="white"
              py="2.5"
              scaleSm="base"
              leading="normal"
              disabledFill="grayLight"
              className="text-slate-800 hover:bg-slate-200 active:bg-slate-300"
            >
              <Trans id="yz7wBu" /* Close */ />
            </Button>
          </Row>
        </Stack>
      </AppDialog>
      <ChatSnapshotViewerDialog
        open={isOpen7}
        setOpen={setIsOpen7}
        chatID={chatID}
        snapshotID={snapshotID}
        onRestore={(event) => {
          onRestoreToNewChat(event);
        }}
      />
      <AppDialog
        data-element-id="chat-share-artifact-dialog"
        open={!!pluginInputRequest}
        setOpen={(open) => {
          if (!open) {
            setPluginInputRequest(null);
          }
        }}
        wide={true}
      >
        {pluginInputRequest ? (
          <ShareArtifact
            source={pluginInputRequest.source}
            inputParams={pluginInputRequest.inputParams}
            title={chatTitle}
            onOpenManageSharedLinks={
              onOpenManageSharedLinks
                ? (shareType) => {
                    setPluginInputRequest(null);
                    onOpenManageSharedLinks(shareType);
                  }
                : undefined
            }
            showManageSharedLinks={!!onOpenManageSharedLinks}
          />
        ) : null}
      </AppDialog>
      <ResponseStatsDialog
        open={!!response}
        setOpen={(open) => {
          if (!open) {
            setResponse(null);
          }
        }}
        response={response}
        modelInfo={response ? getModelInfo(response.model) : undefined}
        showCostEstimation={allowToShowCostEstimation}
      />
      {viewedImage ? (
        <ImageViewerDialog
          {...viewedImage}
          onClose={() => setViewedImage(null)}
        />
      ) : null}
    </ContainerBox>
  );
}
