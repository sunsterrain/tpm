import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatPage.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Trans } from "@lingui/react";
import { DelayedTransition } from "../DelayedTransition.jsx";
import { Tooltip } from "react-tooltip";
import { ChatComposerStack } from "./ChatComposerStack.jsx";
import { ChatConversationStarterItem } from "./ChatConversationStarterItem.jsx";
import { ChatInputAttachmentList } from "./ChatInputAttachmentList.jsx";
import { ChatSpaceEndPart } from "./ChatSpaceEndPart.jsx";
export function ChatComposerSection({
  allowChangeModel,
  allowToShowCostEstimation,
  appendReplyAndSubmit,
  availableProviderToolIDs,
  buttonRef,
  buttonRef2,
  selectModel,
  focusTextInput,
  callback33,
  callback36,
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
  contentWidth3: contentWidth,
  divRef,
  divRef2,
  divRef4,
  edittingIndex,
  enableBackgroundMode,
  enableKB,
  enterToSend,
  fallbackCharacter,
  fallbackModel,
  flag11,
  isVoiceInputButtonOpen,
  flag3,
  flag4,
  flag6,
  flag8,
  fontSize2: fontSize,
  footerMessage,
  getModelInfo,
  getRootProps,
  handleMessageContentUpdate,
  handleModelSettingsClick,
  handleModelsSelected,
  handleRegenerate,
  hasUsageLimits,
  helper4,
  handleThemedButtonClick2,
  handleAttachmentsParsed,
  handleSelected,
  setEnabled,
  hiddenInputActions,
  inert,
  isChatFeatureEnabledResult3: isChatFeatureEnabledResult,
  isChatFeatureEnabledResult4,
  isDragActive,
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
  setFlag11: setFlag,
  setFlag12,
  setFlag3,
  setFlag4,
  setFlag6,
  setFlag8,
  setFlag9,
  setHiddenInputActions,
  setIsOpen,
  setIsOpen4,
  setIsOpen6,
  setOpenEditorClicked,
  setState10: setState,
  setDraftAttachments: setState3,
  setPendingUploads: setState4,
  showBuyButton,
  showEstimatedCost2: showEstimatedCost,
  showFirstMsgTooltip,
  sidebarOpen,
  draftAttachments,
  pendingUploads,
  uploadProgressByFile,
  state6,
  activeThinkingOptions,
  systemCharacters,
  systemModels,
  attachmentTotals,
  messageCharacterLimit,
  updateThinkingOptions,
  value32,
  voiceAutoSend,
}) {
  return (
    <div
      className={joinClassNames(
        "@container/chat-composer mx-auto w-full hide-when-print transition-all pt-2.5",
      )}
      style={{
        maxWidth: contentWidth,
      }}
    >
      {isNewChat &&
      fallbackCharacter &&
      fallbackCharacter.conversationStarters?.length &&
      !isMissing ? (
        <Stack
          layout="grid"
          gap="2"
          columns="1"
          mb="1"
          columnsSm="2"
          className={joinClassNames(
            fallbackCharacter.conversationStarters.length > 4 ||
              (fallbackCharacter.conversationStarters.length > 2 &&
                window.innerWidth < 768)
              ? "max-h-[148px] overflow-auto custom-scrollbar"
              : "",
          )}
        >
          <div className="col-span-full text-xs font-medium text-slate-500 dark:text-slate-400">
            <Trans id="eP1iDc" /* Try asking */ />
          </div>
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
                  callback33={callback33}
                  conversationStarter={conversationStarter}
                  handleMessageContentUpdate={handleMessageContentUpdate}
                />
              </DelayedTransition>
            ),
          )}
          <Tooltip id="starter-tooltip" place="top">
            <Trans id="MMcsI2" /* Edit this message */ />
          </Tooltip>
        </Stack>
      ) : null}
      <ChatInputAttachmentList
        allowToShowCostEstimation={allowToShowCostEstimation}
        focusTextInput={focusTextInput}
        callback36={callback36}
        chatFeatures={chatFeatures}
        content={content}
        edittingIndex={edittingIndex}
        fallbackModel={fallbackModel}
        flag11={flag11}
        handleMessageContentUpdate={handleMessageContentUpdate}
        inert={inert}
        modelInfo={modelInfo}
        chatUploadsRef={chatUploadsRef}
        textInputRef={textInputRef}
        setFlag11={setFlag}
        setDraftAttachments={setState3}
        setPendingUploads={setState4}
        showEstimatedCost2={showEstimatedCost}
        draftAttachments={draftAttachments}
        pendingUploads={pendingUploads}
        uploadProgressByFile={uploadProgressByFile}
        state6={state6}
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
        isMissing10={isMissing}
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
        buttonRef2={buttonRef2}
        selectModel={selectModel}
        focusTextInput={focusTextInput}
        callback33={callback33}
        callback37={callback37}
        handleThemedButtonClick={handleThemedButtonClick}
        callback42={callback42}
        callback43={callback43}
        handleEditMessage={handleEditMessage}
        cancelWaitingSend={cancelWaitingSend}
        callback7={callback7}
        character={character}
        chatFeatures={chatFeatures}
        content={content}
        divRef={divRef}
        divRef2={divRef2}
        divRef4={divRef4}
        edittingIndex={edittingIndex}
        enableBackgroundMode={enableBackgroundMode}
        enableKB={enableKB}
        enterToSend={enterToSend}
        fallbackCharacter={fallbackCharacter}
        fallbackModel={fallbackModel}
        isVoiceInputButtonOpen={isVoiceInputButtonOpen}
        flag3={flag3}
        flag4={flag4}
        flag6={flag6}
        flag8={flag8}
        fontSize2={fontSize}
        footerMessage={footerMessage}
        getRootProps={getRootProps}
        handleMessageContentUpdate={handleMessageContentUpdate}
        hasUsageLimits={hasUsageLimits}
        helper4={helper4}
        handleThemedButtonClick2={handleThemedButtonClick2}
        handleAttachmentsParsed={handleAttachmentsParsed}
        handleSelected={handleSelected}
        setEnabled={setEnabled}
        hiddenInputActions={hiddenInputActions}
        inert={inert}
        isChatFeatureEnabledResult3={isChatFeatureEnabledResult}
        isChatFeatureEnabledResult4={isChatFeatureEnabledResult4}
        isDragActive={isDragActive}
        isMissing10={isMissing}
        hasOutputSettings={isMissing2}
        isMissing3={isMissing3}
        canUseOwnKeys={isMissing6}
        canToggleThinking={isMissing8}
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
        setFlag12={setFlag12}
        setFlag3={setFlag3}
        setFlag4={setFlag4}
        setFlag6={setFlag6}
        setFlag8={setFlag8}
        setFlag9={setFlag9}
        setHiddenInputActions={setHiddenInputActions}
        setIsOpen={setIsOpen}
        setIsOpen4={setIsOpen4}
        setIsOpen6={setIsOpen6}
        setOpenEditorClicked={setOpenEditorClicked}
        setState10={setState}
        setDraftAttachments={setState3}
        showEstimatedCost2={showEstimatedCost}
        showFirstMsgTooltip={showFirstMsgTooltip}
        sidebarOpen={sidebarOpen}
        draftAttachments={draftAttachments}
        activeThinkingOptions={activeThinkingOptions}
        systemCharacters={systemCharacters}
        systemModels={systemModels}
        attachmentTotals={attachmentTotals}
        messageCharacterLimit={messageCharacterLimit}
        updateThinkingOptions={updateThinkingOptions}
        value32={value32}
        voiceAutoSend={voiceAutoSend}
      />
    </div>
  );
}
