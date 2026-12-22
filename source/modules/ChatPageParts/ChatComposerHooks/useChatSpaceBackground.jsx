import { useChatComposerRenderAvatar } from "./useChatComposerRenderAvatar.jsx";
import { isChatFeatureEnabled } from "../../ChatUtilities.jsx";
import { useChatComposerHandleModelsSelected } from "./useChatComposerHandleModelsSelected.jsx";
import { ChatSpaceBackground } from "../ChatComposerSections/ChatSpaceBackground.jsx";
export function useChatSpaceBackground({
  ActivePromotionHookResult,
  _ViewlSRef,
  allPlugins,
  allowChangeModel,
  allowCustomModel,
  allowResetCharacter,
  allowToShowCostEstimation,
  appendReplyAndSubmit,
  artifactVersions,
  artifactsGroupsMap,
  attachmentRegistry,
  buttonRef,
  buttonRef2,
  persistMessages,
  getResponseGenerator,
  getActiveModelParameters,
  getErrorMessage,
  getMultiResponse,
  handleSaveEditedMessage,
  callback38,
  getChatTitle,
  getPromptSearchRange,
  callback43,
  callback45,
  isChatID,
  callback48,
  setSideChatSettings,
  canUseTemporaryChats,
  character,
  composerState: charactersByMessageLimitsResult,
  chatController,
  chatFeatures,
  chatID,
  chatTitle,
  sidePanel: closePanelResult,
  content,
  content3,
  contentWidth3: contentWidth,
  customBrandSection,
  deltaMessage,
  divRef,
  divRef2,
  chatMessagesScrollerRef: divRef3,
  divRef4,
  dy,
  enableBackgroundMode,
  enableFloatingToolbar2: enableFloatingToolbar,
  enableKB,
  endDateShort,
  estimatedCost,
  chatModel: fallbackCharacterResult,
  selectArtifactResultFlag: flag,
  selectArtifactResultFlag2: flag10,
  selectArtifactResultFlag3: flag11,
  selectArtifactResultFlag4: flag12,
  selectArtifactResultFlag5: flag2,
  selectArtifactResultFlag6: flag8,
  footerMessage,
  handleExcludeFromContextResult,
  handleGetAIResponse,
  draftActions: handleMessageContentUpdateResult,
  handlePluginClick,
  handleRegenerate,
  helper4,
  handleStopAllGenerators,
  handleFocusTextInput,
  selectAgentOrModel,
  hiddenInputActions,
  initialChatSystemMessage,
  inputQueue,
  isChatFeatureEnabledResult,
  composerInput: isDragActiveResult,
  isMissing3: isMissing,
  isNewChat,
  isOpen4: isOpen,
  isOpen5,
  isOpen6,
  isOpen7,
  isTemporaryChat,
  selectArtifactResultItems,
  loading,
  canSelectMessages: matches,
  maxLengthResult,
  messages,
  model,
  modelParameters,
  onCreateNewChatInFolder,
  onDeleteChat,
  onEditChatTitle,
  onExportChat,
  onForkChat,
  onGlobalModelSettingsClick,
  onNewChatRequested,
  onNotification,
  onOpenManageSharedLinks,
  onOpenPluginsSetings,
  onOpenProjectSettings,
  onOpenShareChatPopup,
  onRequestCloudLogin,
  onRestoreToNewChat,
  onSidebarMenuClick,
  onSpeechSettingClick,
  onUserProfileClick,
  openEditorClicked,
  orgForcedCharacter,
  orgModelSettings,
  orgPrompts,
  os,
  part2: part,
  part4,
  percentOff,
  persisted,
  pinArtifacts,
  plugin,
  preloadChatData,
  chatUploadsRef,
  selectArtifactResultRef: ref5,
  renderShortcut,
  requireSelectCharacterBeforeChat,
  response,
  results,
  searchTarget,
  selectArtifact,
  selectMode,
  selectedArtifact,
  selectedMessageUUIDs,
  setCharacter,
  setChatTitle,
  setEnableBackgroundMode,
  setEnableKB,
  setFlag,
  setFlag10,
  setFlag11,
  setFlag12,
  setFlag2,
  setFlag8,
  setFlag9,
  setHiddenInputActions,
  setIsOpen4: setIsOpen,
  setIsOpen5,
  setIsOpen6,
  setIsOpen7,
  setIsTemporaryChat,
  setItems3: setItems,
  setKBWelcomePopup,
  setModel,
  setModelParameters,
  setOpenBuy,
  setOpenCharacterList,
  setOpenEditorClicked,
  setPinArtifacts,
  setPlugin,
  setResponse,
  setSelectedMessageUUIDs,
  setSnapshotID,
  setState10: setState,
  setState2,
  setIsStreaming: setStreaming,
  setActiveSystemMessage: setSystemMessage,
  showBuyButton,
  showEstimatedCost2: showEstimatedCost,
  showFirstMsgTooltip,
  showModelPicker,
  showNavBar,
  showOpenInCodePen,
  showWelcomeMessage,
  sidebarOpen,
  snapshotID,
  selectArtifactResultState: state10,
  selectArtifactResultState2: state11,
  selectArtifactResultState3: state2,
  selectArtifactResultState4: state6,
  activeThinkingOptions,
  isStreaming: streaming,
  systemCharacters,
  activeSystemMessage: systemMessage,
  systemModels,
  text,
  text2,
  useClientSideModel,
  value29,
  useClientSideModel2,
  handleClearContext,
  handleDeleteMessageByUUID,
  value36,
  handleExcludeMessagesFromContext,
  chatComposerPartValue,
  handleScrollToFirstResponse,
  updateIsOpen,
  updateResponse,
  value43,
  value44,
  welcomeMessage,
}) {
  const renderAvatarResult = useChatComposerRenderAvatar({
    allPlugins,
    persistMessages,
    callback23: getResponseGenerator,
    callback24: getActiveModelParameters,
    callback26: getErrorMessage,
    callback27: getMultiResponse,
    chatController,
    chatID,
    ...fallbackCharacterResult,
    enhancedRendering: charactersByMessageLimitsResult.enhancedRendering,
    handlePluginClick,
    items5: maxLengthResult.items5,
    messages,
    onUserProfileClick,
    setFlag10,
    setModel,
    trimmed: charactersByMessageLimitsResult.trimmed,
    currentUserProfile: charactersByMessageLimitsResult.currentUserProfile,
    activeMemorySettings: handleMessageContentUpdateResult.activeMemorySettings,
    activeBotAvatarURL: maxLengthResult.activeBotAvatarURL,
    activeModelParameters: maxLengthResult.activeModelParameters,
  });
  const isChatFeatureEnabledResult4 =
    isChatFeatureEnabled("pickCharacters", chatFeatures) && !orgForcedCharacter;
  const isMissing10 = !!(
    content.length || charactersByMessageLimitsResult.draftAttachments.length
  );
  const handleModelsSelectedResult = useChatComposerHandleModelsSelected({
    _ViewlSRef,
    selectModel: isDragActiveResult.selectModel,
    focusTextInput: isDragActiveResult.focusTextInput,
    callback40: getChatTitle,
    clearDraft: handleMessageContentUpdateResult.clearDraft,
    chatID,
    enableKB,
    ...fallbackCharacterResult,
    messages,
    onForkChat,
    onOpenShareChatPopup,
    setEnableKB,
    setIsOpen2: charactersByMessageLimitsResult.setIsOpen2,
    setIsOpen3: charactersByMessageLimitsResult.setIsOpen3,
    setIsOpen7,
    setIsTemporaryChat,
    setKBWelcomePopup,
    setRecord: charactersByMessageLimitsResult.setRecord,
    setSnapshotID,
    setState2,
  });
  const chatSpaceBackgroundNode = (
    <ChatSpaceBackground
      key={chatID}
      ActivePromotionHookResult={ActivePromotionHookResult}
      _ViewlSRef={_ViewlSRef}
      {...closePanelResult}
      allPlugins={allPlugins}
      allowChangeModel={allowChangeModel}
      allowCustomModel={allowCustomModel}
      allowResetCharacter={allowResetCharacter}
      allowToShowCostEstimation={allowToShowCostEstimation}
      appendReplyAndSubmit={appendReplyAndSubmit}
      artifactVersions={artifactVersions}
      artifactsGroupsMap={artifactsGroupsMap}
      {...charactersByMessageLimitsResult}
      attachmentRegistry={attachmentRegistry}
      {...handleModelsSelectedResult}
      buttonRef={buttonRef}
      buttonRef2={buttonRef2}
      {...isDragActiveResult}
      getWelcomeMessages={part.getWelcomeMessages}
      {...part4}
      callback37={handleSaveEditedMessage}
      callback38={callback38}
      callback40={getChatTitle}
      callback42={getPromptSearchRange}
      callback43={callback43}
      callback45={callback45}
      {...handleExcludeFromContextResult}
      callback47={isChatID}
      callback48={callback48}
      setSideChatSettings={setSideChatSettings}
      canUseTemporaryChats={canUseTemporaryChats}
      character={character}
      chatController={chatController}
      chatFeatures={chatFeatures}
      chatID={chatID}
      chatTitle={chatTitle}
      content={content}
      content3={content3}
      contentWidth3={contentWidth}
      {...fallbackCharacterResult}
      customBrandSection={customBrandSection}
      deltaMessage={deltaMessage}
      divRef={divRef}
      divRef2={divRef2}
      chatMessagesScrollerRef={divRef3}
      divRef4={divRef4}
      dy={dy}
      enableBackgroundMode={enableBackgroundMode}
      enableFloatingToolbar2={enableFloatingToolbar}
      enableKB={enableKB}
      endDateShort={endDateShort}
      estimatedCost={estimatedCost}
      flag={flag}
      flag10={flag10}
      flag11={flag11}
      flag12={flag12}
      flag2={flag2}
      flag8={flag8}
      footerMessage={footerMessage}
      handleGetAIResponse={handleGetAIResponse}
      {...handleMessageContentUpdateResult}
      handleRegenerate={handleRegenerate}
      helper4={helper4}
      helper5={handleStopAllGenerators}
      helper6={handleFocusTextInput}
      helper7={selectAgentOrModel}
      hiddenInputActions={hiddenInputActions}
      initialChatSystemMessage={initialChatSystemMessage}
      inputQueue={inputQueue}
      isChatFeatureEnabledResult={isChatFeatureEnabledResult}
      isChatFeatureEnabledResult4={isChatFeatureEnabledResult4}
      isMissing10={isMissing10}
      isMissing3={isMissing}
      {...maxLengthResult}
      isNewChat={isNewChat}
      isOpen4={isOpen}
      isOpen5={isOpen5}
      isOpen6={isOpen6}
      isOpen7={isOpen7}
      isTemporaryChat={isTemporaryChat}
      items3={selectArtifactResultItems}
      loading={loading}
      {...renderAvatarResult}
      canSelectMessages={matches}
      messages={messages}
      model={model}
      modelParameters={modelParameters}
      onCreateNewChatInFolder={onCreateNewChatInFolder}
      onDeleteChat={onDeleteChat}
      onEditChatTitle={onEditChatTitle}
      onExportChat={onExportChat}
      onGlobalModelSettingsClick={onGlobalModelSettingsClick}
      onNewChatRequested={onNewChatRequested}
      onNotification={onNotification}
      onOpenManageSharedLinks={onOpenManageSharedLinks}
      onOpenPluginsSetings={onOpenPluginsSetings}
      onOpenProjectSettings={onOpenProjectSettings}
      onOpenShareChatPopup={onOpenShareChatPopup}
      onRequestCloudLogin={onRequestCloudLogin}
      onRestoreToNewChat={onRestoreToNewChat}
      onSidebarMenuClick={onSidebarMenuClick}
      onSpeechSettingClick={onSpeechSettingClick}
      openEditorClicked={openEditorClicked}
      orgForcedCharacter={orgForcedCharacter}
      orgModelSettings={orgModelSettings}
      orgPrompts={orgPrompts}
      os={os}
      percentOff={percentOff}
      persisted={persisted}
      pinArtifacts={pinArtifacts}
      plugin={plugin}
      preloadChatData={preloadChatData}
      chatUploadsRef={chatUploadsRef}
      ref5={ref5}
      renderShortcut={renderShortcut}
      requireSelectCharacterBeforeChat={requireSelectCharacterBeforeChat}
      response={response}
      results={results}
      searchTarget={searchTarget}
      selectArtifact={selectArtifact}
      selectMode={selectMode}
      selectedArtifact={selectedArtifact}
      selectedMessageUUIDs={selectedMessageUUIDs}
      setCharacter={setCharacter}
      setChatTitle={setChatTitle}
      setEnableBackgroundMode={setEnableBackgroundMode}
      setFlag={setFlag}
      setFlag10={setFlag10}
      setFlag11={setFlag11}
      setFlag12={setFlag12}
      setFlag2={setFlag2}
      setFlag8={setFlag8}
      setFlag9={setFlag9}
      setHiddenInputActions={setHiddenInputActions}
      setIsOpen4={setIsOpen}
      setIsOpen5={setIsOpen5}
      setIsOpen6={setIsOpen6}
      setIsOpen7={setIsOpen7}
      setItems3={setItems}
      setModel={setModel}
      setModelParameters={setModelParameters}
      setOpenBuy={setOpenBuy}
      setOpenCharacterList={setOpenCharacterList}
      setOpenEditorClicked={setOpenEditorClicked}
      setPinArtifacts={setPinArtifacts}
      setPlugin={setPlugin}
      setResponse={setResponse}
      setSelectedMessageUUIDs={setSelectedMessageUUIDs}
      setState10={setState}
      setState2={setState2}
      setIsStreaming={setStreaming}
      setActiveSystemMessage={setSystemMessage}
      showBuyButton={showBuyButton}
      showEstimatedCost2={showEstimatedCost}
      showFirstMsgTooltip={showFirstMsgTooltip}
      showModelPicker={showModelPicker}
      showNavBar={showNavBar}
      showOpenInCodePen={showOpenInCodePen}
      showWelcomeMessage={showWelcomeMessage}
      sidebarOpen={sidebarOpen}
      snapshotID={snapshotID}
      state10={state10}
      state11={state11}
      state2={state2}
      state6={state6}
      activeThinkingOptions={activeThinkingOptions}
      isStreaming={streaming}
      systemCharacters={systemCharacters}
      activeSystemMessage={systemMessage}
      systemModels={systemModels}
      text={text}
      text2={text2}
      useClientSideModel={useClientSideModel}
      value29={value29}
      value32={useClientSideModel2}
      value34={handleClearContext}
      value35={handleDeleteMessageByUUID}
      value36={value36}
      value37={handleExcludeMessagesFromContext}
      value38={chatComposerPartValue}
      value39={handleScrollToFirstResponse}
      value40={updateIsOpen}
      value41={updateResponse}
      value43={value43}
      value44={value44}
      welcomeMessage={welcomeMessage}
    />
  );
  return {
    chatSpaceBackgroundValue: chatSpaceBackgroundNode,
  };
}
