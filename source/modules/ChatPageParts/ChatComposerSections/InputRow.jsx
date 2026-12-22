import { Stack } from "../../components/ui/Stack.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatPage.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { Trans } from "@lingui/react";
import { ComposerTextArea } from "../ChatComposerViews/ComposerTextArea.jsx";
import { ChatInputActions } from "./ChatInputActions.jsx";
export function InputRow({
  allowChangeModel,
  allowToShowCostEstimation,
  appendReplyAndSubmit,
  buttonRef,
  buttonRef2,
  selectModel,
  focusTextInput,
  callback33,
  callback37,
  handleThemedButtonClick,
  callback42,
  callback43,
  handleEditMessage,
  cancelWaitingSend,
  callback7,
  character,
  chatFeatures,
  content,
  divRef,
  divRef2,
  divRef4,
  edittingIndex,
  enableBackgroundMode,
  enableKB,
  enterToSend,
  fallbackCharacter,
  fallbackModel,
  isVoiceInputButtonOpen,
  flag3,
  flag4,
  flag6,
  flag8,
  fontSize2: fontSize,
  handleMessageContentUpdate,
  helper4,
  handleThemedButtonClick2,
  handleAttachmentsParsed,
  handleSelected,
  setEnabled,
  hiddenInputActions,
  inert,
  isChatFeatureEnabledResult3: isChatFeatureEnabledResult,
  isChatFeatureEnabledResult4,
  isMissing10: isMissing,
  hasOutputSettings: isMissing2,
  isMissing3,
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
  setFlag12: setFlag,
  setFlag3,
  setFlag4,
  setFlag6,
  setFlag8,
  setFlag9,
  setHiddenInputActions,
  setIsOpen,
  setIsOpen6,
  setOpenEditorClicked,
  setState10: setState,
  setDraftAttachments: setState3,
  showEstimatedCost2: showEstimatedCost,
  showFirstMsgTooltip,
  sidebarOpen,
  draftAttachments,
  activeThinkingOptions,
  systemCharacters,
  systemModels,
  attachmentTotals,
  updateThinkingOptions,
  value32,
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
        <div className="up-down-animation absolute -top-14 start-1/3 z-[100]">
          <div className="relative rounded-xl bg-blue-600 px-5 py-3 text-white z-50">
            <Paragraph scale="sm" weight="medium">
              <Trans id="irQm94" /* Enter your message here */ />
            </Paragraph>
            <div className="absolute -bottom-1 left-1/2 h-3 w-3 -translate-x-1/2 transform rotate-45 bg-blue-600" />
          </div>
        </div>
      ) : null}
      <ComposerTextArea
        inert={inert}
        character={character}
        setCharacter={setCharacter}
        edittingIndex={edittingIndex}
        sY={flag3}
        divRef={divRef}
        setFlag={setFlag3}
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
        sZ={flag4}
        divRef2={divRef2}
        setFlag2={setFlag4}
        aj2={flag6}
        divRef4={divRef4}
        ol2={callback42}
        setFlag3={setFlag6}
        setState={setState}
        setIsOpen={setIsOpen6}
        textInputRef={textInputRef}
        setFlag4={setFlag9}
        onNotification={onNotification}
        setFlag5={setFlag8}
        handleAttachmentsParsed={handleAttachmentsParsed}
        setState2={setState3}
        draftAttachments={draftAttachments}
        handleThemedButtonClick={handleThemedButtonClick}
        callback2={callback37}
        content={content}
        enterToSend={enterToSend}
        isMissing={isMissing}
        loading={loading}
        handleEditMessage={handleEditMessage}
        messages={messages}
        on={helper4}
        isNewChat={isNewChat}
        onNewChatRequested={onNewChatRequested}
        handleThemedButtonClick2={handleThemedButtonClick2}
        oo2={callback43}
        sidebarOpen={sidebarOpen}
        isChatFeatureEnabledResult={isChatFeatureEnabledResult4}
        aW={flag8}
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
        callback33={callback33}
        callback37={callback37}
        handleThemedButtonClick={handleThemedButtonClick}
        cancelWaitingSend={cancelWaitingSend}
        callback7={callback7}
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
        helper4={helper4}
        handleThemedButtonClick2={handleThemedButtonClick2}
        handleAttachmentsParsed={handleAttachmentsParsed}
        handleSelected={handleSelected}
        setEnableKB={setEnabled}
        hiddenInputActions={hiddenInputActions}
        inert={inert}
        isChatFeatureEnabledResult3={isChatFeatureEnabledResult}
        isMissing10={isMissing}
        hasOutputSettings={isMissing2}
        isMissing3={isMissing3}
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
        setFlag12={setFlag}
        setFlag3={setFlag3}
        setFlag4={setFlag4}
        setFlag6={setFlag6}
        setIsOpen={setIsOpen}
        setOpenEditorClicked={setOpenEditorClicked}
        showEstimatedCost2={showEstimatedCost}
        draftAttachments={draftAttachments}
        activeThinkingOptions={activeThinkingOptions}
        systemCharacters={systemCharacters}
        systemModels={systemModels}
        attachmentTotals={attachmentTotals}
        updateThinkingOptions={updateThinkingOptions}
        value32={value32}
        voiceAutoSend={voiceAutoSend}
      />
    </Stack>
  );
}
