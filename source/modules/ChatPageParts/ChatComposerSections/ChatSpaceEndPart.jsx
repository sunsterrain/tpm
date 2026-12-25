import { Stack } from "../../components/ui/Stack.jsx";
import { CenteredActions } from "../../components/ui/CenteredActions.jsx";
import { CenteredRow } from "../../components/ui/CenteredRow.jsx";
import { Trans } from "@lingui/react";
import { PencilFilledIcon } from "../../ChatPage.jsx";
import { CaretDownIcon } from "../../icons/ReactIconsMediumPack.jsx";
import { isChatFeatureEnabled } from "../../ChatUtilities.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { InputRow } from "./InputRow.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
export function ChatSpaceEndPart({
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
  selectPrompt,
  selectNextPlaceholder,
  handleEditMessage,
  cancelWaitingSend,
  openDraftEditor,
  character,
  chatFeatures,
  content,
  divRef,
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
  isPromptLibraryOpen,
  isTextInputFocused,
  fontSize2: fontSize,
  footerMessage,
  getRootProps,
  handleMessageContentUpdate,
  hasUsageLimits,
  cancelEditing,
  handleThemedButtonClick2,
  handleAttachmentsParsed,
  handleSelected,
  setEnabled,
  hiddenInputActions,
  inert,
  isChatFeatureEnabledResult3: isChatFeatureEnabledResult,
  isChatFeatureEnabledResult4,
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
  setIsOpen4,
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
  messageCharacterLimit,
  updateThinkingOptions,
  clientSideModel,
  voiceAutoSend,
}) {
  return (
    <div data-element-id="chat-space-end-part" className="pb-safe">
      {edittingIndex > -1 ? (
        <Stack
          data-element-id="edit-message-label"
          layout="inline"
          align="center"
          justify="center"
          gap="1"
          textSize="xs"
          weight="normal"
          px="3"
          py="1"
          truncate
          fitWidth
          tone="white"
          fill="accent"
          className="rounded-ss-lg rounded-se-lg leading-4"
        >
          <span>
            <Trans id="QjH-ZX" /* Edit message */ />
          </span>
          <PencilFilledIcon className="w-3 h-3 shrink-0" />
        </Stack>
      ) : null}
      <div
        {...getRootProps()}
        className={joinClassNames(
          "transition-colors rounded-xl pt-0 mb-4",
          inert
            ? "bg-gray-200 dark:bg-neutral-900"
            : "bg-slate-100 dark:bg-slate-950",
          edittingIndex > -1 ? "border border-blue-600 rounded-ss-none" : "",
          showFirstMsgTooltip ? "outline-2 outline-blue-500 outline" : "",
        )}
      >
        {isDragActive ? (
          <CenteredActions
            className="border-dashed border-2 border-gray-500"
            rounded="lg"
            padding="4"
            extraClassName="text-gray-500"
            weight="medium"
            gap="2"
          >
            <CaretDownIcon className="w-6 h-6 animate-bounce" />
            <span>
              <Trans id="jZbL7w" /* Drop files here... */ />
            </span>
          </CenteredActions>
        ) : null}
        <Stack data-element-id="message-input" fullWidth>
          <InputRow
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
            handleMessageContentUpdate={handleMessageContentUpdate}
            cancelEditing={cancelEditing}
            handleThemedButtonClick2={handleThemedButtonClick2}
            handleAttachmentsParsed={handleAttachmentsParsed}
            handleSelected={handleSelected}
            setEnabled={setEnabled}
            hiddenInputActions={hiddenInputActions}
            inert={inert}
            isChatFeatureEnabledResult3={isChatFeatureEnabledResult}
            isChatFeatureEnabledResult4={isChatFeatureEnabledResult4}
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
            setIsOpen6={setIsOpen6}
            setOpenEditorClicked={setOpenEditorClicked}
            setSelectedPrompt={setSelectedPrompt}
            setDraftAttachments={setDraftAttachments}
            showEstimatedCost2={showEstimatedCost}
            showFirstMsgTooltip={showFirstMsgTooltip}
            sidebarOpen={sidebarOpen}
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
        {hasDraftContent &&
        ((contentText) => {
          const draftText =
            typeof contentText == "string"
              ? contentText
              : Array.isArray(contentText)
                ? contentText.find((item) => item.type === "text")?.text
                : "";
          if (!draftText) return false;
          const match = draftText.match(/{{(.*?)}}/g);
          return !!match && !!(match.length > 1);
        })(content) ? (
          <Stack textSize="xs" padding="2">
            {"💡"}{" "}
            <Trans
              id="PeRQRx" /* Press [Tab] to move to the next fill-in-the-blank position. */
            />
          </Stack>
        ) : null}
      </div>
      {messageCharacterLimit ||
      footerMessage ||
      isChatFeatureEnabled("showUsageLimitsMessage", chatFeatures) ? (
        <CenteredRow wrapItems tone="captionGray" gap="2" px="4" pb="2">
          {hasDraftContent && messageCharacterLimit ? (
            <Stack textSize="xs" textAlign="center">
              ({content?.length || 0}/{maxLength})
            </Stack>
          ) : null}
          {footerMessage ? (
            <Stack textSize="xs" textAlign="center">
              {footerMessage}
            </Stack>
          ) : isChatFeatureEnabled("showUsageLimitsMessage", chatFeatures) &&
            hasUsageLimits ? (
            <Text scale="xs" layout="center">
              <Trans
                id="SaOL3y"
                /* The current chat may come with limits. <0>See details</0> */ components={{
                  0: (
                    <button
                      data-element-id="chat-input-usage-limits-details-button"
                      onClick={() => {
                        setIsOpen4(true);
                      }}
                      className="underline font-bold"
                    />
                  ),
                }}
              />
            </Text>
          ) : null}
        </CenteredRow>
      ) : null}
    </div>
  );
}
