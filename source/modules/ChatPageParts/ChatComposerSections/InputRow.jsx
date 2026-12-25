import { Stack } from "../../components/ui/Stack.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatPage.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { Trans } from "@lingui/react";
import { ComposerTextArea } from "../ChatComposerViews/ComposerTextArea.jsx";
import { ChatInputActions } from "./ChatInputActions.jsx";
import { Box } from "../../components/ui/Box.jsx";
export function InputRow({
  allowChangeModel,
  allowToShowCostEstimation,
  appendReplyAndSubmit,
  buttonRef,
  buttonRef2,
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
  handleThemedButtonClick2,
  handleAttachmentsParsed,
  handleSelected,
  setEnabled,
  hiddenInputActions,
  inert,
  isChatFeatureEnabledResult3: isChatFeatureEnabledResult,
  isChatFeatureEnabledResult4,
  hasDraftContent,
  hasOutputSettings: isMissing2,
  shouldShowDraftEditorButton,
  canUseOwnKeys: isMissing6,
  canToggleThinking: isMissing8,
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
  setIsOpen6,
  setOpenEditorClicked,
  setSelectedPrompt,
  setDraftAttachments,
  showEstimatedCost2: showEstimatedCost,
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
        <Box
          position="absolute"
          layer="100"
          className="up-down-animation -top-14 start-1/3"
        >
          <Box
            position="relative"
            rounded="xl"
            px="5"
            py="3"
            tone="white"
            fill="accent"
            layer="50"
          >
            <Paragraph scale="sm" weight="medium">
              <Trans id="irQm94" /* Enter your message here */ />
            </Paragraph>
            <Box
              box="3"
              position="absolute"
              fill="accent"
              className="-bottom-1 left-1/2 -translate-x-1/2 transform rotate-45"
            />
          </Box>
        </Box>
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
        hasOutputEffect={isMissing2}
        hiddenInputActions={hiddenInputActions}
        setHiddenInputActions={setHiddenInputActions}
        showKBToggle={isMissing6}
        showThinkingToggle={isMissing8}
        modelInfo={modelInfo}
        enableKB={enableKB}
        setEnabled={setEnabled}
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
        setIsOpen={setIsOpen6}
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
        isMissing={hasDraftContent}
        loading={loading}
        handleEditMessage={handleEditMessage}
        messages={messages}
        cancelEditing={cancelEditing}
        isNewChat={isNewChat}
        onNewChatRequested={onNewChatRequested}
        handleThemedButtonClick2={handleThemedButtonClick2}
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
        buttonRef2={buttonRef2}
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
        handleThemedButtonClick2={handleThemedButtonClick2}
        handleAttachmentsParsed={handleAttachmentsParsed}
        handleSelected={handleSelected}
        setEnableKB={setEnabled}
        hiddenInputActions={hiddenInputActions}
        inert={inert}
        isChatFeatureEnabledResult3={isChatFeatureEnabledResult}
        hasDraftContent={hasDraftContent}
        hasOutputSettings={isMissing2}
        shouldShowDraftEditorButton={shouldShowDraftEditorButton}
        canUseOwnKeys={isMissing6}
        canToggleThinking={isMissing8}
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
        showEstimatedCost2={showEstimatedCost}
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
