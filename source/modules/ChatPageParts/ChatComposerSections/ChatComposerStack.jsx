import { Stack } from "../../components/ui/Stack.jsx";
import { renderChatHeader } from "../ChatComposerViews/ChatHeader.jsx";
import { renderConversationBody } from "../ChatComposerViews/ConversationBody.jsx";
import { joinClassNames4 } from "../../ChatPage.jsx";
import { Trans } from "@lingui/react";
import { BulkChatActions } from "../BulkChatActions.jsx";
import { ChatComposerSection2 } from "./ChatComposerSection2.jsx";
export function ChatComposerStack({
  ActivePromotionHookResult,
  _ViewlSRef,
  allPlugins,
  allowChangeModel,
  allowResetCharacter,
  allowToShowCostEstimation,
  appendReplyAndSubmit,
  artifactVersions,
  assistantTitle,
  availableProviderToolIDs,
  buttonRef,
  buttonRef2,
  callback15,
  callback16,
  callback17,
  callback21,
  callback32,
  callback33,
  callback34,
  callback35,
  callback36,
  callback37,
  callback38,
  callback40,
  callback42,
  callback43,
  callback45,
  callback46,
  callback47,
  callback5,
  callback7,
  canUseTemporaryChats,
  character,
  chatFeatures,
  chatID,
  chatTitle,
  content,
  content3,
  contentWidth3,
  count,
  currentFolder,
  customBrandSection,
  db,
  deltaMessage,
  divRef,
  divRef2,
  divRef3,
  divRef4,
  divRef5,
  divRef6,
  dx,
  dy,
  edittingIndex,
  enableBackgroundMode,
  enableKB,
  endDateShort,
  enterToSend,
  estimatedCost,
  fallbackCharacter,
  fallbackModel,
  findCharacterByID,
  flag,
  flag11,
  flag12,
  flag2,
  flag3,
  flag4,
  flag5,
  flag6,
  flag7,
  flag8,
  fontSize2,
  footerMessage,
  getModelInfo,
  getRootProps,
  getToolResultMessage,
  handleExcludeFromContext,
  handleExit,
  handleIncludeInContext,
  handleInvertSelections,
  handleMessageContentUpdate,
  handleMessageSelected,
  handleModelSettingsClick,
  handleModelsSelected,
  handleRegenerate,
  handleRegenerateTitleClicked,
  handleSelectAll,
  handleWebSearchSourcesClick,
  hasUsageLimits,
  helper4,
  helper5,
  helper6,
  helper7,
  helper8,
  hiddenInputActions,
  inert,
  initialChatSystemMessage,
  installedModels,
  isChatFeatureEnabledResult,
  isChatFeatureEnabledResult2,
  isChatFeatureEnabledResult3,
  isChatFeatureEnabledResult4,
  isDragActive,
  isMissing10,
  isMissing2,
  isMissing3,
  isMissing5,
  isMissing6,
  isMissing8,
  isNewChat,
  isTemporaryChat,
  items4,
  loading,
  lookupPluginByCallParam,
  matches3,
  matches4,
  matches5,
  matches6,
  maxLength,
  memories,
  message2,
  messageIndex,
  messages,
  modelInfo,
  modelParameters,
  onCreateNewChatInFolder,
  onDeleteChat,
  onEditChatTitle,
  onExportChat,
  onGlobalModelSettingsClick,
  onNewChatRequested,
  onNotification,
  onOpenPluginsSetings,
  onOpenProjectSettings,
  onOpenShareChatPopup,
  onSidebarMenuClick,
  onSpeechSettingClick,
  openEditorClicked,
  orgForcedCharacter,
  orgModelSettings,
  orgPrompts,
  os,
  percentOff,
  persisted,
  pinArtifacts,
  plugin,
  preloadChatData,
  ref2,
  ref4,
  ref5,
  ref6,
  renderAvatar,
  renderShortcut,
  requireSelectCharacterBeforeChat,
  responseModels,
  results,
  searchEngine,
  searchTarget,
  selectArtifact,
  selectMode,
  selectedMessageUUIDs,
  selectedMultimodelIDs,
  setCharacter,
  setChatTitle,
  setEnableBackgroundMode,
  setEnterToSend,
  setFlag,
  setFlag11,
  setFlag12,
  setFlag2,
  setFlag3,
  setFlag4,
  setFlag5,
  setFlag6,
  setFlag8,
  setFlag9,
  setHiddenInputActions,
  setIsOpen,
  setIsOpen2,
  setIsOpen4,
  setIsOpen6,
  setModel,
  setOpenBuy,
  setOpenCharacterList,
  setOpenEditorClicked,
  setPinArtifacts,
  setPlugin,
  setSelectedMessageUUIDs,
  setState10,
  setState3,
  setState4,
  showBuyButton,
  showEstimatedCost2,
  showFirstMsgTooltip,
  showKnowledgeBaseResults,
  showNavBar,
  showOpenInCodePen,
  showPlayButton,
  showWelcomeMessage,
  sidebarOpen,
  skippedMessagesCount,
  state11,
  state3,
  state4,
  state5,
  state6,
  state9,
  systemCharacters,
  systemModels,
  text,
  text2,
  text4,
  text6,
  useClientSideModel,
  value10,
  value11,
  value12,
  value22,
  value24,
  value32,
  value33,
  value34,
  value35,
  value36,
  value37,
  value38,
  value39,
  value40,
  value41,
  value43,
  value44,
  value45,
  value46,
  value47,
  value48,
  value49,
  value50,
  value51,
  value52,
  value53,
  value54,
  value55,
  value56,
  value57,
  voiceAutoSend,
  welcomeMessage,
}) {
  return (
    <Stack layout="column" grow minZero className="h-full">
      {renderChatHeader({
        chatFeatures,
        onSidebarMenuClick,
        sidebarOpen,
        e8: currentFolder,
        i6: isChatFeatureEnabledResult2,
        tc: findCharacterByID,
        onOpenProjectSettings,
        onCreateNewChatInFolder,
        e3: isNewChat,
        persisted,
        chatTitle,
        eQ: setFlag,
        onDeleteChat,
        chatID,
        onOpenShareChatPopup,
        onExportChat,
        eX: flag,
        setChatTitle,
        preloadChatData,
        onEditChatTitle,
        e2: flag2,
        e5: setFlag2,
        oe: callback40,
        messages,
        showBuyButton,
        eS: ActivePromotionHookResult,
        setOpenBuy,
        ag: setFlag5,
        af: flag5,
        percentOff,
        endDateShort,
        showNavBar,
        ny: matches5,
        nk: value12,
        dV: handleRegenerateTitleClicked,
        t_: modelInfo,
        allowToShowCostEstimation,
        dK: value53,
        d$: value54,
        estimatedCost,
        dG: handleMessageSelected,
        st: value10,
        selectedMultimodelIDs,
        dY: value55,
        dn: value39,
        or: value34,
        isTemporaryChat,
        dZ: value57,
        ni: canUseTemporaryChats,
        selectMode,
        iA: matches6,
        dm: handleExit,
      })}
      {renderConversationBody({
        divRef3,
        isTemporaryChat,
        fallbackCharacter,
        e3: isNewChat,
        customBrandSection,
        td: text4,
        welcomeMessage,
        showWelcomeMessage,
        contentWidth3,
        chatFeatures,
        orgForcedCharacter,
        systemCharacters,
        persisted,
        onNewChatRequested,
        rp: callback15,
        setOpenCharacterList,
        messages,
        allowResetCharacter,
        r_: text6,
        l2: callback34,
        allPlugins,
        dq: responseModels,
        i7: memories,
        setModel,
        fallbackModel,
        initialChatSystemMessage,
        sI: setIsOpen2,
        results,
        lA: callback21,
        dM: renderAvatar,
        t_: modelInfo,
        dH: handleWebSearchSourcesClick,
        dy,
        fontSize2,
        iM: showOpenInCodePen,
        _ViewlSRef,
        loading,
        deltaMessage,
        installedModels,
        edittingIndex,
        rz: messageIndex,
        searchTarget,
        showPlayButton,
        pinArtifacts,
        artifactVersions,
        showKnowledgeBaseResults,
        assistantTitle,
        selectMode,
        selectedMessageUUIDs,
        setSelectedMessageUUIDs,
        iA: matches6,
        dm: handleExit,
        dR: value51,
        getModelInfo,
        tc: findCharacterByID,
        dL: lookupPluginByCallParam,
        od: value35,
        op: callback45,
        du: callback46,
        dU: value50,
        dP: value46,
        dE: value47,
        dT: value48,
        dW: value52,
        onSpeechSettingClick,
        ou: value36,
        dD: value49,
        oh: value38,
        om: value37,
        dr: value40,
        dc: getToolResultMessage,
        dl: value41,
        iI: isChatFeatureEnabledResult,
        dA: value45,
        selectArtifact,
        setPinArtifacts,
        ah: matches3,
        dJ: value56,
        divRef6,
        plugin,
        setPlugin,
        lX: callback32,
        skippedMessagesCount,
        searchEngine,
        dv: callback47,
        useClientSideModel,
        dw: value43,
        dC: content3,
        d_: value44,
        l1: callback33,
        l5: callback35,
        rE: message2,
        l9: appendReplyAndSubmit,
        eP: text,
        l0: value33,
        aS: flag7,
        rI: isMissing5,
        i0: state11,
        eT: text2,
        os,
        oa: handleRegenerate,
        setOpenBuy,
        aM: count,
      })}
      {requireSelectCharacterBeforeChat && !fallbackCharacter && isNewChat ? (
        <div
          className={joinClassNames4("z-30 w-full transition-all duration-300")}
        >
          <div className="p-4 text-center text-gray-500 bg-white dark:bg-gray-950">
            <Trans id="rSHV7E" />
          </div>
        </div>
      ) : null}
      {selectMode ? (
        <BulkChatActions
          selectedCount={selectedMessageUUIDs.size}
          contentWidth={contentWidth3}
          onSelectAll={handleSelectAll}
          onDeselectAll={dx}
          onInvertSelections={handleInvertSelections}
          onIncludeInContext={handleIncludeInContext}
          onExcludeFromContext={handleExcludeFromContext}
          onDelete={db}
          onExit={handleExit}
        />
      ) : null}
      <div
        ref={divRef5}
        className={joinClassNames4(
          "z-30 transition-all duration-300 px-4",
          callback47() ||
            (requireSelectCharacterBeforeChat &&
              !fallbackCharacter &&
              isNewChat)
            ? "hidden"
            : "",
          selectMode || matches4 ? "hidden" : "",
        )}
      >
        <ChatComposerSection2
          allowChangeModel={allowChangeModel}
          allowToShowCostEstimation={allowToShowCostEstimation}
          appendReplyAndSubmit={appendReplyAndSubmit}
          availableProviderToolIDs={availableProviderToolIDs}
          buttonRef={buttonRef}
          buttonRef2={buttonRef2}
          callback16={callback16}
          callback17={callback17}
          callback33={callback33}
          callback36={callback36}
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
          contentWidth3={contentWidth3}
          divRef={divRef}
          divRef2={divRef2}
          divRef4={divRef4}
          edittingIndex={edittingIndex}
          enableBackgroundMode={enableBackgroundMode}
          enableKB={enableKB}
          enterToSend={enterToSend}
          fallbackCharacter={fallbackCharacter}
          fallbackModel={fallbackModel}
          flag11={flag11}
          flag12={flag12}
          flag3={flag3}
          flag4={flag4}
          flag6={flag6}
          flag8={flag8}
          fontSize2={fontSize2}
          footerMessage={footerMessage}
          getModelInfo={getModelInfo}
          getRootProps={getRootProps}
          handleMessageContentUpdate={handleMessageContentUpdate}
          handleModelSettingsClick={handleModelSettingsClick}
          handleModelsSelected={handleModelsSelected}
          handleRegenerate={handleRegenerate}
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
          onGlobalModelSettingsClick={onGlobalModelSettingsClick}
          onNewChatRequested={onNewChatRequested}
          onNotification={onNotification}
          onOpenPluginsSetings={onOpenPluginsSetings}
          openEditorClicked={openEditorClicked}
          orgForcedCharacter={orgForcedCharacter}
          orgModelSettings={orgModelSettings}
          orgPrompts={orgPrompts}
          ref2={ref2}
          ref4={ref4}
          ref5={ref5}
          ref6={ref6}
          renderShortcut={renderShortcut}
          selectMode={selectMode}
          selectedMultimodelIDs={selectedMultimodelIDs}
          setCharacter={setCharacter}
          setEnableBackgroundMode={setEnableBackgroundMode}
          setEnterToSend={setEnterToSend}
          setFlag11={setFlag11}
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
          setState4={setState4}
          showBuyButton={showBuyButton}
          showEstimatedCost2={showEstimatedCost2}
          showFirstMsgTooltip={showFirstMsgTooltip}
          sidebarOpen={sidebarOpen}
          state3={state3}
          state4={state4}
          state5={state5}
          state6={state6}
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
    </Stack>
  );
}
