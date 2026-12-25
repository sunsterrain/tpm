import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatPage.jsx";

import { Trans } from "@lingui/react";
import { DelayedTransition } from "../DelayedTransition.jsx";
import { Tooltip } from "react-tooltip";
import { ChatComposerStack } from "./ChatComposerStack.jsx";
import { ChatConversationStarterItem } from "./ChatConversationStarterItem.jsx";
import { ChatInputAttachmentList } from "./ChatInputAttachmentList.jsx";
import { ChatSpaceEndPart } from "./ChatSpaceEndPart.jsx";

import {
  SuggestionsHeading,
  SuggestionsPanel,
  TryAskingSection,
} from "./ChatComposerSectionElements.jsx";
export function ChatComposerSection({
  allowChangeModel,
  allowToShowCostEstimation,
  appendReplyAndSubmit,
  availableProviderToolIDs,
  buttonRef,
  characterListButtonRef,
  selectModel,
  focusTextInput,
  ensureReadyToSend,
  splitQueuedContent,
  saveEditedMessage,
  handleThemedButtonClick,
  selectPrompt,
  selectNextPlaceholder,
  handleEditMessage,
  cancelWaitingSend,
  openDraftEditor,
  character,
  chatFeatures,
  content,
  contentWidth,
  divRef,
  characterListRef,
  promptLibraryRef,
  edittingIndex,
  enableBackgroundMode,
  enableKB,
  enterToSend,
  fallbackCharacter,
  fallbackModel,
  isMessageSplitEnabled,
  isVoiceInputButtonOpen,
  isOutputSettingsOpen,
  isCharacterListOpen,
  isPromptLibraryOpen,
  isTextInputFocused,
  fontSize2: fontSize,
  footerMessage,
  getModelInfo,
  getRootProps,
  handleMessageContentUpdate,
  handleModelSettingsClick,
  handleModelsSelected,
  handleRegenerate,
  hasUsageLimits,
  cancelEditing,
  stopGenerators,
  handleAttachmentsParsed,
  handleSelected,
  setEnabled,
  hiddenInputActions,
  inert,
  isChatFeatureEnabledResult3: isChatFeatureEnabledResult,
  isChatFeatureEnabledResult: isChatFeatureEnabledResult4,
  isDragActive,
  hasDraftContent,
  hasOutputSettings,
  shouldShowDraftEditorButton,
  canUseOwnKeys,
  canToggleThinking,
  isNewChat,
  supportedReasoningEfforts,
  loading,
  maxLength,
  messages,
  modelInfo,
  modelParameters,
  onGlobalModelSettingsClick,
  onNewChatRequested,
  onNotification,
  onOpenPluginsSetings,
  openEditorClicked,
  orgForcedCharacter,
  orgModelSettings,
  orgPrompts,
  isSendWaitingRef,
  chatUploadsRef,
  uploadDocumentButtonRef,
  textInputRef,
  renderShortcut,
  selectMode,
  selectedMultimodelIDs,
  setCharacter,
  setEnableBackgroundMode,
  setEnterToSend,
  setIsMessageSplitEnabled,
  setIsVoiceInputOpen,
  setIsOutputSettingsOpen,
  setIsCharacterListOpen,
  setIsPromptLibraryOpen,
  setIsTextInputFocused,
  setIsInputMultiline,
  setHiddenInputActions,
  setIsOpen,
  setIsChatLimitsDialogOpen,
  setIsPromptPreviewOpen,
  setOpenEditorClicked,
  setSelectedPrompt,
  setDraftAttachments,
  setPendingUploads,
  showBuyButton,
  showEstimatedCost,
  showFirstMsgTooltip,
  sidebarOpen,
  draftAttachments,
  pendingUploads,
  uploadProgressByFile,
  failedUploads,
  activeThinkingOptions,
  systemCharacters,
  systemModels,
  attachmentTotals,
  messageCharacterLimit,
  updateThinkingOptions,
  clientSideModel,
  voiceAutoSend,
}) {
  return (
    <SuggestionsPanel
      style={{
        maxWidth: contentWidth,
      }}
    >
      {isNewChat &&
      fallbackCharacter &&
      fallbackCharacter.conversationStarters?.length &&
      !hasDraftContent ? (
        <TryAskingSection
          className={joinClassNames(
            fallbackCharacter.conversationStarters.length > 4 ||
              (fallbackCharacter.conversationStarters.length > 2 &&
                window.innerWidth < 768)
              ? "max-h-[148px] overflow-auto custom-scrollbar"
              : "",
          )}
        >
          <SuggestionsHeading>
            <Trans id="eP1iDc" /* Try asking */ />
          </SuggestionsHeading>
          {fallbackCharacter.conversationStarters.map(
            (conversationStarter, index) => (
              <DelayedTransition
                style={{
                  transitionDelay: `${index / 10}s`,
                }}
                className="flex"
                enter="ease-out duration-300"
                enterFrom="opacity-0 translate-y-4"
                enterTo="opacity-100 translate-y-0"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 translate-y-0"
                leaveTo="opacity-0 translate-y-4 h-0"
                key={conversationStarter.id}
              >
                <ChatConversationStarterItem
                  appendReplyAndSubmit={appendReplyAndSubmit}
                  focusTextInput={focusTextInput}
                  ensureReadyToSend={ensureReadyToSend}
                  conversationStarter={conversationStarter}
                  handleMessageContentUpdate={handleMessageContentUpdate}
                />
              </DelayedTransition>
            ),
          )}
          <Tooltip id="starter-tooltip" place="top">
            <Trans id="MMcsI2" /* Edit this message */ />
          </Tooltip>
        </TryAskingSection>
      ) : null}
      <ChatInputAttachmentList
        allowToShowCostEstimation={allowToShowCostEstimation}
        focusTextInput={focusTextInput}
        splitQueuedContent={splitQueuedContent}
        chatFeatures={chatFeatures}
        content={content}
        edittingIndex={edittingIndex}
        fallbackModel={fallbackModel}
        isMessageSplitEnabled={isMessageSplitEnabled}
        handleMessageContentUpdate={handleMessageContentUpdate}
        inert={inert}
        modelInfo={modelInfo}
        chatUploadsRef={chatUploadsRef}
        textInputRef={textInputRef}
        setIsMessageSplitEnabled={setIsMessageSplitEnabled}
        setDraftAttachments={setDraftAttachments}
        setPendingUploads={setPendingUploads}
        showEstimatedCost={showEstimatedCost}
        draftAttachments={draftAttachments}
        pendingUploads={pendingUploads}
        uploadProgressByFile={uploadProgressByFile}
        failedUploads={failedUploads}
      />
      <ChatComposerStack
        allowChangeModel={allowChangeModel}
        appendReplyAndSubmit={appendReplyAndSubmit}
        availableProviderToolIDs={availableProviderToolIDs}
        chatFeatures={chatFeatures}
        edittingIndex={edittingIndex}
        fallbackCharacter={fallbackCharacter}
        getModelInfo={getModelInfo}
        handleModelSettingsClick={handleModelSettingsClick}
        handleModelsSelected={handleModelsSelected}
        handleRegenerate={handleRegenerate}
        inert={inert}
        hasDraftContent={hasDraftContent}
        isNewChat={isNewChat}
        loading={loading}
        messages={messages}
        modelInfo={modelInfo}
        onGlobalModelSettingsClick={onGlobalModelSettingsClick}
        onNewChatRequested={onNewChatRequested}
        onOpenPluginsSetings={onOpenPluginsSetings}
        selectMode={selectMode}
        selectedMultimodelIDs={selectedMultimodelIDs}
        showBuyButton={showBuyButton}
      />
      <ChatSpaceEndPart
        allowChangeModel={allowChangeModel}
        allowToShowCostEstimation={allowToShowCostEstimation}
        appendReplyAndSubmit={appendReplyAndSubmit}
        buttonRef={buttonRef}
        characterListButtonRef={characterListButtonRef}
        selectModel={selectModel}
        focusTextInput={focusTextInput}
        ensureReadyToSend={ensureReadyToSend}
        saveEditedMessage={saveEditedMessage}
        handleThemedButtonClick={handleThemedButtonClick}
        selectPrompt={selectPrompt}
        selectNextPlaceholder={selectNextPlaceholder}
        handleEditMessage={handleEditMessage}
        cancelWaitingSend={cancelWaitingSend}
        openDraftEditor={openDraftEditor}
        character={character}
        chatFeatures={chatFeatures}
        content={content}
        divRef={divRef}
        characterListRef={characterListRef}
        promptLibraryRef={promptLibraryRef}
        edittingIndex={edittingIndex}
        enableBackgroundMode={enableBackgroundMode}
        enableKB={enableKB}
        enterToSend={enterToSend}
        fallbackCharacter={fallbackCharacter}
        fallbackModel={fallbackModel}
        isVoiceInputButtonOpen={isVoiceInputButtonOpen}
        isOutputSettingsOpen={isOutputSettingsOpen}
        isCharacterListOpen={isCharacterListOpen}
        isPromptLibraryOpen={isPromptLibraryOpen}
        isTextInputFocused={isTextInputFocused}
        fontSize2={fontSize}
        footerMessage={footerMessage}
        getRootProps={getRootProps}
        handleMessageContentUpdate={handleMessageContentUpdate}
        hasUsageLimits={hasUsageLimits}
        cancelEditing={cancelEditing}
        stopGenerators={stopGenerators}
        handleAttachmentsParsed={handleAttachmentsParsed}
        handleSelected={handleSelected}
        setEnabled={setEnabled}
        hiddenInputActions={hiddenInputActions}
        inert={inert}
        isChatFeatureEnabledResult3={isChatFeatureEnabledResult}
        isChatFeatureEnabledResult={isChatFeatureEnabledResult4}
        isDragActive={isDragActive}
        hasDraftContent={hasDraftContent}
        hasOutputSettings={hasOutputSettings}
        shouldShowDraftEditorButton={shouldShowDraftEditorButton}
        canUseOwnKeys={canUseOwnKeys}
        canToggleThinking={canToggleThinking}
        isNewChat={isNewChat}
        supportedReasoningEfforts={supportedReasoningEfforts}
        loading={loading}
        maxLength={maxLength}
        messages={messages}
        modelInfo={modelInfo}
        modelParameters={modelParameters}
        onNewChatRequested={onNewChatRequested}
        onNotification={onNotification}
        openEditorClicked={openEditorClicked}
        orgForcedCharacter={orgForcedCharacter}
        orgModelSettings={orgModelSettings}
        orgPrompts={orgPrompts}
        isSendWaitingRef={isSendWaitingRef}
        uploadDocumentButtonRef={uploadDocumentButtonRef}
        textInputRef={textInputRef}
        renderShortcut={renderShortcut}
        setCharacter={setCharacter}
        setEnableBackgroundMode={setEnableBackgroundMode}
        setEnterToSend={setEnterToSend}
        setIsVoiceInputOpen={setIsVoiceInputOpen}
        setIsOutputSettingsOpen={setIsOutputSettingsOpen}
        setIsCharacterListOpen={setIsCharacterListOpen}
        setIsPromptLibraryOpen={setIsPromptLibraryOpen}
        setIsTextInputFocused={setIsTextInputFocused}
        setIsInputMultiline={setIsInputMultiline}
        setHiddenInputActions={setHiddenInputActions}
        setIsOpen={setIsOpen}
        setIsChatLimitsDialogOpen={setIsChatLimitsDialogOpen}
        setIsPromptPreviewOpen={setIsPromptPreviewOpen}
        setOpenEditorClicked={setOpenEditorClicked}
        setSelectedPrompt={setSelectedPrompt}
        setDraftAttachments={setDraftAttachments}
        showEstimatedCost={showEstimatedCost}
        showFirstMsgTooltip={showFirstMsgTooltip}
        sidebarOpen={sidebarOpen}
        draftAttachments={draftAttachments}
        activeThinkingOptions={activeThinkingOptions}
        systemCharacters={systemCharacters}
        systemModels={systemModels}
        attachmentTotals={attachmentTotals}
        messageCharacterLimit={messageCharacterLimit}
        updateThinkingOptions={updateThinkingOptions}
        clientSideModel={clientSideModel}
        voiceAutoSend={voiceAutoSend}
      />
    </SuggestionsPanel>
  );
}
