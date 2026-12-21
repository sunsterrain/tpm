import { joinClassNames4 } from "../../ChatPage.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Trans } from "@lingui/react";
import { renderComposerTextArea } from "../ChatComposerViews/ComposerTextArea.jsx";
import { ChatInputActions } from "./ChatInputActions.jsx";
export function InputRow({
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
  handleMessageContentUpdate,
  helper4,
  helper5,
  helper6,
  helper7,
  helper8,
  hiddenInputActions,
  inert,
  isChatFeatureEnabledResult3,
  isChatFeatureEnabledResult4,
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
  value24,
  value32,
  voiceAutoSend,
}) {
  return (
    <div
      data-element-id="input-row"
      className={joinClassNames4("relative w-full")}
    >
      {showFirstMsgTooltip ? (
        <div className="up-down-animation absolute -top-14 start-1/3 z-[100]">
          <div className="relative rounded-xl bg-blue-600 px-5 py-3 text-white z-50">
            <Text as="p" scale="sm" weight="medium">
              <Trans id="irQm94" />
            </Text>
            <div className="absolute -bottom-1 left-1/2 h-3 w-3 -translate-x-1/2 transform rotate-45 bg-blue-600" />
          </div>
        </div>
      ) : null}
      {renderComposerTextArea({
        inert,
        character,
        setCharacter,
        edittingIndex,
        sY: flag3,
        divRef,
        sJ: setFlag3,
        rt: handleMessageContentUpdate,
        rL: callback17,
        dk: helper7,
        systemCharacters,
        orgPrompts,
        systemModels,
        orgModelSettings,
        allowChangeModel,
        fallbackCharacter,
        chatFeatures,
        orgForcedCharacter,
        sC: isMissing2,
        hiddenInputActions,
        setHiddenInputActions,
        rA: isMissing6,
        lp: isMissing8,
        t_: modelInfo,
        enableKB,
        d0: helper8,
        nZ: state9,
        lx: items4,
        lg: value24,
        enableBackgroundMode,
        setEnableBackgroundMode,
        renderShortcut,
        sZ: flag4,
        divRef2,
        sX: setFlag4,
        aj: flag6,
        divRef4,
        ol: callback42,
        av: setFlag6,
        iB: setState10,
        iR: setIsOpen6,
        rw: ref6,
        aK: setFlag9,
        onNotification,
        aH: setFlag8,
        dj: helper6,
        aO: setState3,
        a_: state3,
        l6: callback38,
        l3: callback37,
        content,
        enterToSend,
        dF: isMissing10,
        loading,
        op: callback45,
        messages,
        on: helper4,
        e3: isNewChat,
        onNewChatRequested,
        oi: helper5,
        oo: callback43,
        sidebarOpen,
        dz: isChatFeatureEnabledResult4,
        aW: flag8,
        fontSize2,
        r5: maxLength,
      })}
      <ChatInputActions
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
        callback5={callback5}
        callback7={callback7}
        chatFeatures={chatFeatures}
        content={content}
        edittingIndex={edittingIndex}
        enableBackgroundMode={enableBackgroundMode}
        enableKB={enableKB}
        enterToSend={enterToSend}
        fallbackCharacter={fallbackCharacter}
        fallbackModel={fallbackModel}
        flag12={flag12}
        handleMessageContentUpdate={handleMessageContentUpdate}
        helper4={helper4}
        helper5={helper5}
        helper6={helper6}
        helper7={helper7}
        helper8={helper8}
        hiddenInputActions={hiddenInputActions}
        inert={inert}
        isChatFeatureEnabledResult3={isChatFeatureEnabledResult3}
        isMissing10={isMissing10}
        isMissing2={isMissing2}
        isMissing3={isMissing3}
        isMissing6={isMissing6}
        isMissing8={isMissing8}
        items4={items4}
        loading={loading}
        messages={messages}
        modelInfo={modelInfo}
        modelParameters={modelParameters}
        openEditorClicked={openEditorClicked}
        orgForcedCharacter={orgForcedCharacter}
        orgModelSettings={orgModelSettings}
        orgPrompts={orgPrompts}
        ref2={ref2}
        ref5={ref5}
        ref6={ref6}
        renderShortcut={renderShortcut}
        setEnableBackgroundMode={setEnableBackgroundMode}
        setEnterToSend={setEnterToSend}
        setFlag12={setFlag12}
        setFlag3={setFlag3}
        setFlag4={setFlag4}
        setFlag6={setFlag6}
        setIsOpen={setIsOpen}
        setOpenEditorClicked={setOpenEditorClicked}
        showEstimatedCost2={showEstimatedCost2}
        state3={state3}
        state9={state9}
        systemCharacters={systemCharacters}
        systemModels={systemModels}
        value11={value11}
        value24={value24}
        value32={value32}
        voiceAutoSend={voiceAutoSend}
      />
    </div>
  );
}
