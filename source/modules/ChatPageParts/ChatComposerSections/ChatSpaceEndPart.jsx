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
  footerMessage,
  getRootProps,
  handleMessageContentUpdate,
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
  setIsOpen4,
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
  messageCharacterLimit,
  updateThinkingOptions,
  value32,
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
          className="text-white bg-blue-600 rounded-ss-lg rounded-se-lg leading-4"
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
            handleMessageContentUpdate={handleMessageContentUpdate}
            helper4={helper4}
            handleThemedButtonClick2={handleThemedButtonClick2}
            handleAttachmentsParsed={handleAttachmentsParsed}
            handleSelected={handleSelected}
            setEnabled={setEnabled}
            hiddenInputActions={hiddenInputActions}
            inert={inert}
            isChatFeatureEnabledResult3={isChatFeatureEnabledResult}
            isChatFeatureEnabledResult4={isChatFeatureEnabledResult4}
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
            setFlag12={setFlag}
            setFlag3={setFlag3}
            setFlag4={setFlag4}
            setFlag6={setFlag6}
            setFlag8={setFlag8}
            setFlag9={setFlag9}
            setHiddenInputActions={setHiddenInputActions}
            setIsOpen={setIsOpen}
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
            updateThinkingOptions={updateThinkingOptions}
            value32={value32}
            voiceAutoSend={voiceAutoSend}
          />
        </Stack>
        {isMissing &&
        ((text5) => {
          const text7 =
            typeof text5 == "string"
              ? text5
              : Array.isArray(text5)
                ? text5.find((item) => item.type === "text")?.text
                : "";
          if (!text7) return false;
          const match = text7.match(/{{(.*?)}}/g);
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
        <CenteredRow wrapItems className="text-gray-500" gap="2" px="4" pb="2">
          {isMissing && messageCharacterLimit ? (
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
