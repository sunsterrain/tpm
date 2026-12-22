import { joinClassNames4 } from "../../ChatPage.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Trans } from "@lingui/react";
import { DelayEnterView } from "../DelayEnterView.jsx";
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
  callback16,
  callback17,
  callback33,
  callback36,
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
  contentWidth3,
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
  flag12,
  flag3,
  flag4,
  flag6,
  flag8,
  fontSize2,
  footerMessage,
  getModelInfo,
  getRootProps,
  handleMessageContentUpdate,
  handleModelSettingsClick,
  handleModelsSelected,
  handleRegenerate,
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
  onGlobalModelSettingsClick,
  onNewChatRequested,
  onNotification,
  onOpenPluginsSetings,
  openEditorClicked,
  orgForcedCharacter,
  orgModelSettings,
  orgPrompts,
  ref2,
  ref4,
  ref5,
  ref6,
  renderShortcut,
  selectMode,
  selectedMultimodelIDs,
  setCharacter,
  setEnableBackgroundMode,
  setEnterToSend,
  setFlag11,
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
  setState4,
  showBuyButton,
  showEstimatedCost2,
  showFirstMsgTooltip,
  sidebarOpen,
  state3,
  state4,
  state5,
  state6,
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
    <div
      className={joinClassNames4(
        "@container/chat-composer mx-auto w-full hide-when-print transition-all pt-2.5",
      )}
      style={{
        maxWidth: contentWidth3,
      }}
    >
      {isNewChat &&
      fallbackCharacter &&
      fallbackCharacter.conversationStarters?.length &&
      !isMissing10 ? (
        <Stack
          layout="grid"
          gap="2"
          columns="1"
          mb="1"
          columnsSm="2"
          className={joinClassNames4(
            fallbackCharacter.conversationStarters.length > 4 ||
              (fallbackCharacter.conversationStarters.length > 2 &&
                window.innerWidth < 768)
              ? "max-h-[148px] overflow-auto custom-scrollbar"
              : "",
          )}
        >
          <div className="col-span-full text-xs font-medium text-slate-500 dark:text-slate-400">
            <Trans id="eP1iDc" />
          </div>
          {fallbackCharacter.conversationStarters.map(
            (conversationStarter, index) => (
              <DelayEnterView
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
                  callback17={callback17}
                  callback33={callback33}
                  conversationStarter={conversationStarter}
                  handleMessageContentUpdate={handleMessageContentUpdate}
                />
              </DelayEnterView>
            ),
          )}
          <Tooltip id="starter-tooltip" place="top">
            <Trans id="MMcsI2" />
          </Tooltip>
        </Stack>
      ) : null}
      <ChatInputAttachmentList
        allowToShowCostEstimation={allowToShowCostEstimation}
        callback17={callback17}
        callback36={callback36}
        chatFeatures={chatFeatures}
        content={content}
        edittingIndex={edittingIndex}
        fallbackModel={fallbackModel}
        flag11={flag11}
        handleMessageContentUpdate={handleMessageContentUpdate}
        inert={inert}
        modelInfo={modelInfo}
        ref4={ref4}
        ref6={ref6}
        setFlag11={setFlag11}
        setState3={setState3}
        setState4={setState4}
        showEstimatedCost2={showEstimatedCost2}
        state3={state3}
        state4={state4}
        state5={state5}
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
        isMissing10={isMissing10}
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
        footerMessage={footerMessage}
        getRootProps={getRootProps}
        handleMessageContentUpdate={handleMessageContentUpdate}
        hasUsageLimits={hasUsageLimits}
        helper4={helper4}
        helper5={helper5}
        helper6={helper6}
        helper7={helper7}
        helper8={helper8}
        hiddenInputActions={hiddenInputActions}
        inert={inert}
        isChatFeatureEnabledResult3={isChatFeatureEnabledResult3}
        isChatFeatureEnabledResult4={isChatFeatureEnabledResult4}
        isDragActive={isDragActive}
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
        setIsOpen4={setIsOpen4}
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
        value22={value22}
        value24={value24}
        value32={value32}
        voiceAutoSend={voiceAutoSend}
      />
    </div>
  );
}
