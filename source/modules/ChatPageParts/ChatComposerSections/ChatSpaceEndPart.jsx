import { Stack } from "../../components/ui/Stack.jsx";
import { Trans } from "@lingui/react";
import { PencilFilledIcon, joinClassNames4 } from "../../ChatPage.jsx";
import { CaretDownIcon } from "../../icons/ReactIconsMediumPack.jsx";
import { isChatFeatureEnabled } from "../../ChatUtilities.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { InputRow } from "./InputRow.jsx";
export function ChatSpaceEndPart({
  allowChangeModel,
  allowToShowCostEstimation,
  appendReplyAndSubmit,
  buttonRef,
  buttonRef2,
  callback16,
  callback17,
  callback33,
  callback37,
  callback38,
  callback42,
  callback43,
  callback45,
  callback5,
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
  flag12,
  flag3,
  flag4,
  flag6,
  flag8,
  fontSize2,
  footerMessage,
  getRootProps,
  handleMessageContentUpdate,
  hasUsageLimits,
  helper4,
  helper5,
  helper6,
  helper7,
  helper8,
  hiddenInputActions,
  inert,
  isChatFeatureEnabledResult3,
  isChatFeatureEnabledResult4,
  isDragActive,
  isMissing10,
  isMissing2,
  isMissing3,
  isMissing6,
  isMissing8,
  isNewChat,
  items4,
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
  ref2,
  ref5,
  ref6,
  renderShortcut,
  setCharacter,
  setEnableBackgroundMode,
  setEnterToSend,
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
  setState10,
  setState3,
  showEstimatedCost2,
  showFirstMsgTooltip,
  sidebarOpen,
  state3,
  state9,
  systemCharacters,
  systemModels,
  value11,
  value22,
  value24,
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
            <Trans id="QjH-ZX" />
          </span>
          <PencilFilledIcon className="w-3 h-3 shrink-0" />
        </Stack>
      ) : null}
      <div
        {...getRootProps()}
        className={joinClassNames4(
          "transition-colors rounded-xl pt-0 mb-4",
          inert
            ? "bg-gray-200 dark:bg-neutral-900"
            : "bg-slate-100 dark:bg-slate-950",
          edittingIndex > -1 ? "border border-blue-600 rounded-ss-none" : "",
          showFirstMsgTooltip ? "outline-2 outline-blue-500 outline" : "",
        )}
      >
        {isDragActive ? (
          <Stack
            className="border-dashed border-2 border-gray-500"
            rounded="lg"
            padding="4"
            textAlign="center"
            extraClassName="text-gray-500"
            weight="medium"
            layout="row"
            align="center"
            justify="center"
            gap="2"
          >
            <CaretDownIcon className="w-6 h-6 animate-bounce" />
            <span>
              <Trans id="jZbL7w" />
            </span>
          </Stack>
        ) : null}
        <Stack data-element-id="message-input" fullWidth>
          <InputRow
            allowChangeModel={allowChangeModel}
            allowToShowCostEstimation={allowToShowCostEstimation}
            appendReplyAndSubmit={appendReplyAndSubmit}
            buttonRef={buttonRef}
            buttonRef2={buttonRef2}
            callback16={callback16}
            callback17={callback17}
            callback33={callback33}
            callback37={callback37}
            callback38={callback38}
            callback42={callback42}
            callback43={callback43}
            callback45={callback45}
            callback5={callback5}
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
            flag12={flag12}
            flag3={flag3}
            flag4={flag4}
            flag6={flag6}
            flag8={flag8}
            fontSize2={fontSize2}
            handleMessageContentUpdate={handleMessageContentUpdate}
            helper4={helper4}
            helper5={helper5}
            helper6={helper6}
            helper7={helper7}
            helper8={helper8}
            hiddenInputActions={hiddenInputActions}
            inert={inert}
            isChatFeatureEnabledResult3={isChatFeatureEnabledResult3}
            isChatFeatureEnabledResult4={isChatFeatureEnabledResult4}
            isMissing10={isMissing10}
            isMissing2={isMissing2}
            isMissing3={isMissing3}
            isMissing6={isMissing6}
            isMissing8={isMissing8}
            isNewChat={isNewChat}
            items4={items4}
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
            ref2={ref2}
            ref5={ref5}
            ref6={ref6}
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
            setIsOpen6={setIsOpen6}
            setOpenEditorClicked={setOpenEditorClicked}
            setState10={setState10}
            setState3={setState3}
            showEstimatedCost2={showEstimatedCost2}
            showFirstMsgTooltip={showFirstMsgTooltip}
            sidebarOpen={sidebarOpen}
            state3={state3}
            state9={state9}
            systemCharacters={systemCharacters}
            systemModels={systemModels}
            value11={value11}
            value24={value24}
            value32={value32}
            voiceAutoSend={voiceAutoSend}
          />
        </Stack>
        {isMissing10 &&
        ((text5) => {
          let text7 =
            typeof text5 == "string"
              ? text5
              : Array.isArray(text5)
                ? text5.find((item) => item.type === "text")?.text
                : "";
          if (!text7) return false;
          let match = text7.match(/{{(.*?)}}/g);
          return !!match && !!(match.length > 1);
        })(content) ? (
          <Stack textSize="xs" padding="2">
            {"💡"} <Trans id="PeRQRx" />
          </Stack>
        ) : null}
      </div>
      {value22 ||
      footerMessage ||
      isChatFeatureEnabled("showUsageLimitsMessage", chatFeatures) ? (
        <Stack
          layout="row"
          align="center"
          justify="center"
          wrapItems
          className="text-gray-500"
          gap="2"
          px="4"
          pb="2"
        >
          {isMissing10 && value22 ? (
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
                components={{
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
        </Stack>
      ) : null}
    </div>
  );
}
