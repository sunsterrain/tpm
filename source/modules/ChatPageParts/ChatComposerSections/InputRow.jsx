import { Stack } from "../../components/ui/Stack.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatPage.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { Trans } from "@lingui/react";
import { ComposerTextArea } from "../ChatComposerViews/ComposerTextArea.jsx";
import { ChatInputActions } from "./ChatInputActions.jsx";

import {
  EnterMessageTip,
  EnterMessageTipArrow,
  EnterMessageTipBubble,
} from "./InputRowElements.jsx";
export function InputRow({
  allowChangeModel,
  allowToShowCostEstimation,
  appendReplyAndSubmit,
  buttonRef,
  characterListButtonRef,
  selectModel,
  focusTextInput,
  ensureReadyToSend,
  saveEditedMessage,
  handleThemedButtonClick,
  selectPrompt: selectPrompt,
  selectNextPlaceholder: acceptAutocomplete,
  handleEditMessage,
  cancelWaitingSend,
  openDraftEditor,
  character,
  chatFeatures,
  content,
  divRef: outputSettingsMenuRef,
  characterListRef,
  promptLibraryRef,
  edittingIndex,
  enableBackgroundMode,
  enableKB,
  enterToSend,
  fallbackCharacter,
  fallbackModel,
  isVoiceInputButtonOpen,
  isOutputSettingsOpen,
  isCharacterListOpen,
  isPromptLibraryOpen: showPromptSuggestions,
  isTextInputFocused,
  fontSize2: fontSize,
  handleMessageContentUpdate,
  cancelEditing,
  stopGenerators,
  handleAttachmentsParsed,
  handleSelected,
  setEnabled: setEnableKB,
  hiddenInputActions,
  inert,
  isChatFeatureEnabledResult3: isChatFeatureEnabledResult,
  isChatFeatureEnabledResult: isChatFeatureEnabledResult4,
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
  onNewChatRequested,
  onNotification,
  openEditorClicked,
  orgForcedCharacter,
  orgModelSettings,
  orgPrompts,
  isSendWaitingRef,
  uploadDocumentButtonRef,
  textInputRef,
  renderShortcut,
  setCharacter,
  setEnableBackgroundMode,
  setEnterToSend,
  setIsVoiceInputOpen,
  setIsOutputSettingsOpen,
  setIsCharacterListOpen,
  setIsPromptLibraryOpen,
  setIsTextInputFocused,
  setIsInputMultiline,
  setHiddenInputActions,
  setIsOpen,
  setIsPromptPreviewOpen,
  setOpenEditorClicked,
  setSelectedPrompt,
  setDraftAttachments,
  showEstimatedCost,
  showFirstMsgTooltip,
  sidebarOpen,
  draftAttachments,
  activeThinkingOptions,
  systemCharacters,
  systemModels,
  attachmentTotals,
  updateThinkingOptions,
  clientSideModel,
  voiceAutoSend,
}) {
  return (
    <Stack
      data-element-id="input-row"
      fullWidth
      position="relative"
      className={joinClassNames()}
    >
      {showFirstMsgTooltip ? (
        <EnterMessageTip>
          <EnterMessageTipBubble>
            <Paragraph scale="sm" weight="medium">
              <Trans id="irQm94" /* Enter your message here */ />
            </Paragraph>
            <EnterMessageTipArrow />
          </EnterMessageTipBubble>
        </EnterMessageTip>
      ) : null}
      <ComposerTextArea
        inert={inert}
        character={character}
        setCharacter={setCharacter}
        edittingIndex={edittingIndex}
        isOutputSettingsOpen={isOutputSettingsOpen}
        outputSettingsMenuRef={outputSettingsMenuRef}
        setIsOutputSettingsOpen={setIsOutputSettingsOpen}
        handleMessageContentUpdate={handleMessageContentUpdate}
        focusTextInput={focusTextInput}
        handleSelected={handleSelected}
        systemCharacters={systemCharacters}
        orgPrompts={orgPrompts}
        systemModels={systemModels}
        orgModelSettings={orgModelSettings}
        allowChangeModel={allowChangeModel}
        fallbackCharacter={fallbackCharacter}
        chatFeatures={chatFeatures}
        orgForcedCharacter={orgForcedCharacter}
        hasOutputEffect={hasOutputSettings}
        hiddenInputActions={hiddenInputActions}
        setHiddenInputActions={setHiddenInputActions}
        showKBToggle={canUseOwnKeys}
        showThinkingToggle={canToggleThinking}
        modelInfo={modelInfo}
        enableKB={enableKB}
        setEnabled={setEnableKB}
        activeThinkingOptions={activeThinkingOptions}
        supportedReasoningEfforts={supportedReasoningEfforts}
        updateThinkingOptions={updateThinkingOptions}
        enableBackgroundMode={enableBackgroundMode}
        setEnableBackgroundMode={setEnableBackgroundMode}
        renderShortcut={renderShortcut}
        isCharacterListOpen={isCharacterListOpen}
        characterListRef={characterListRef}
        setIsCharacterListOpen={setIsCharacterListOpen}
        showPromptSuggestions={showPromptSuggestions}
        promptLibraryRef={promptLibraryRef}
        selectPrompt={selectPrompt}
        setIsPromptLibraryOpen={setIsPromptLibraryOpen}
        setSelectedPrompt={setSelectedPrompt}
        setIsOpen={setIsPromptPreviewOpen}
        textInputRef={textInputRef}
        setIsInputMultiline={setIsInputMultiline}
        onNotification={onNotification}
        setIsTextInputFocused={setIsTextInputFocused}
        handleAttachmentsParsed={handleAttachmentsParsed}
        setDraftAttachments={setDraftAttachments}
        draftAttachments={draftAttachments}
        handleThemedButtonClick={handleThemedButtonClick}
        saveEditedMessage={saveEditedMessage}
        content={content}
        enterToSend={enterToSend}
        hasDraftContent={hasDraftContent}
        loading={loading}
        handleEditMessage={handleEditMessage}
        messages={messages}
        cancelEditing={cancelEditing}
        isNewChat={isNewChat}
        onNewChatRequested={onNewChatRequested}
        stopGenerators={stopGenerators}
        acceptAutocomplete={acceptAutocomplete}
        sidebarOpen={sidebarOpen}
        isChatFeatureEnabledResult={isChatFeatureEnabledResult4}
        isTextInputFocused={isTextInputFocused}
        fontSize2={fontSize}
        maxLength={maxLength}
      />
      <ChatInputActions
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
        cancelWaitingSend={cancelWaitingSend}
        openDraftEditor={openDraftEditor}
        chatFeatures={chatFeatures}
        content={content}
        edittingIndex={edittingIndex}
        enableBackgroundMode={enableBackgroundMode}
        enableKB={enableKB}
        enterToSend={enterToSend}
        fallbackCharacter={fallbackCharacter}
        fallbackModel={fallbackModel}
        isVoiceInputButtonOpen={isVoiceInputButtonOpen}
        handleMessageContentUpdate={handleMessageContentUpdate}
        cancelEditing={cancelEditing}
        stopGenerators={stopGenerators}
        handleAttachmentsParsed={handleAttachmentsParsed}
        handleSelected={handleSelected}
        setEnableKB={setEnableKB}
        hiddenInputActions={hiddenInputActions}
        inert={inert}
        isChatFeatureEnabledResult={isChatFeatureEnabledResult}
        hasDraftContent={hasDraftContent}
        hasOutputSettings={hasOutputSettings}
        shouldShowDraftEditorButton={shouldShowDraftEditorButton}
        canUseOwnKeys={canUseOwnKeys}
        canToggleThinking={canToggleThinking}
        supportedReasoningEfforts={supportedReasoningEfforts}
        loading={loading}
        messages={messages}
        modelInfo={modelInfo}
        modelParameters={modelParameters}
        openEditorClicked={openEditorClicked}
        orgForcedCharacter={orgForcedCharacter}
        orgModelSettings={orgModelSettings}
        orgPrompts={orgPrompts}
        isSendWaitingRef={isSendWaitingRef}
        uploadDocumentButtonRef={uploadDocumentButtonRef}
        textInputRef={textInputRef}
        renderShortcut={renderShortcut}
        setEnableBackgroundMode={setEnableBackgroundMode}
        setEnterToSend={setEnterToSend}
        setIsVoiceInputOpen={setIsVoiceInputOpen}
        setIsOutputSettingsOpen={setIsOutputSettingsOpen}
        setIsCharacterListOpen={setIsCharacterListOpen}
        setIsPromptLibraryOpen={setIsPromptLibraryOpen}
        setIsOpen={setIsOpen}
        setOpenEditorClicked={setOpenEditorClicked}
        showEstimatedCost={showEstimatedCost}
        draftAttachments={draftAttachments}
        activeThinkingOptions={activeThinkingOptions}
        systemCharacters={systemCharacters}
        systemModels={systemModels}
        attachmentTotals={attachmentTotals}
        updateThinkingOptions={updateThinkingOptions}
        clientSideModel={clientSideModel}
        voiceAutoSend={voiceAutoSend}
      />
    </Stack>
  );
}
