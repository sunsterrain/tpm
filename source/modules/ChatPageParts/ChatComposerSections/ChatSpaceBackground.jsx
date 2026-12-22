import { ContainerBox } from "../../components/ui/ContainerBox.jsx";
import { isChatFeatureEnabled } from "../../ChatUtilities.jsx";
import { ModelSettingsDialog } from "../ModelSettingsDialog.jsx";
import { AppDialog } from "../../Dialog.jsx";
import { Heading } from "../../components/ui/Heading.jsx";
import { Trans } from "@lingui/react";
import {
  WebSearchSourcesDialog,
  InputQueue,
  composerActionButtonClasses,
} from "../../ChatPage.jsx";
import { CurrentCharacter } from "../CurrentCharacter.jsx";
import { ChatLimitsDialog } from "../ChatLimitsDialog.jsx";
import { OutputSettingsDialog } from "../OutputSettingsDialog.jsx";
import { ToolCallDetails } from "../ToolCallDetails.jsx";
import { SelectionPanel } from "../SelectionPanel.jsx";
import { v4 as uuidv4 } from "uuid";
import { SideChat } from "../SideChat.jsx";
import { toast } from "react-hot-toast";
import { i18n as CoreI18n } from "@lingui/core";
import { Stack } from "../../components/ui/Stack.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { ChatSnapshotViewerDialog } from "../ChatSnapshotViewerDialog.jsx";
import { ShareArtifact } from "../ShareArtifact.jsx";
import { ResponseStatsDialog } from "../ResponseStatsDialog.jsx";
import { ImageViewerDialog } from "../../chat/AttachmentAndImageViewer.jsx";
import { ChatComposerChatRightPanel } from "./ChatComposerChatRightPanel.jsx";
import { ChatConversationColumn } from "./ChatConversationColumn.jsx";
import { PinnedMessages } from "./PinnedMessages.jsx";
import { ChatModelInfoDialog } from "./ChatModelInfoDialog.jsx";
export function ChatSpaceBackground({
  ActivePromotionHookResult,
  _ViewlSRef,
  activePanel,
  allPlugins,
  allowChangeModel,
  allowCustomModel,
  allowResetCharacter,
  allowToShowCostEstimation,
  appendReplyAndSubmit,
  artifactVersions,
  artifactsGroupsMap,
  assistantTitle,
  attachmentRegistry,
  availableProviderToolIDs,
  buttonRef,
  buttonRef2,
  selectCharacter,
  selectModel,
  focusTextInput,
  getWelcomeMessages,
  callback32,
  callback33,
  callback34,
  callback35,
  callback36,
  callback37,
  callback38: handleThemedButtonClick,
  callback40,
  callback42,
  callback43,
  callback45: handleEditMessage,
  callback46: handlePinMessage,
  callback47,
  callback48,
  cancelWaitingSend,
  callback7,
  setSideChatSettings,
  canUseTemporaryChats,
  character,
  chatController,
  chatFeatures,
  chatID,
  chatTitle,
  closePanel,
  content,
  content3,
  contentWidth3: contentWidth,
  count,
  currentFolder,
  customBrandSection,
  db,
  deltaMessage,
  divRef,
  divRef2,
  chatMessagesScrollerRef: divRef3,
  divRef4,
  divRef5,
  composerContainerRef: divRef6,
  dx,
  dy,
  edittingIndex,
  enableBackgroundMode,
  enableFloatingToolbar2: enableFloatingToolbar,
  enableKB,
  endDateShort,
  enterToSend,
  estimatedCost,
  fallbackCharacter,
  fallbackModel,
  findCharacterByID,
  flag: isAppDialogOpen,
  flag10,
  flag11,
  flag12: isVoiceInputButtonOpen,
  flag2,
  flag3,
  flag4,
  flag5,
  flag6,
  flag7,
  flag8,
  fontSize2: fontSize,
  footerMessage,
  getModelInfo,
  getRootProps,
  getToolResultMessage,
  handleClose,
  handleExcludeFromContext,
  handleExit,
  handleGetAIResponse,
  handleIncludeInContext,
  handleInvertSelections,
  handleMessageContentUpdate,
  handleMessageSelected,
  handleModelSettingsClick,
  handleModelsSelected,
  handleRegenerate,
  handleRegenerateTitleClicked,
  handleSelectAll,
  handleViewSnapshot,
  handleWebSearchSourcesClick,
  hasUsageLimits,
  helper4,
  helper5: handleThemedButtonClick2,
  helper6: handleAttachmentsParsed,
  helper7: handleSelected,
  helper8: setEnabled,
  hiddenInputActions,
  inert,
  initialChatSystemMessage,
  inputQueue,
  installedModels,
  isChatFeatureEnabledResult,
  isChatFeatureEnabledResult2,
  isChatFeatureEnabledResult3,
  isChatFeatureEnabledResult4,
  isDragActive,
  isMissing10: isMissing,
  hasOutputSettings: isMissing2,
  isMissing3,
  usesManagedKeysOnly: isMissing5,
  canUseOwnKeys: isMissing6,
  canToggleThinking: isMissing8,
  isNewChat,
  isOpen,
  isOpen2,
  isOpen3,
  isOpen4,
  isOpen5,
  isOpen6,
  isOpen7,
  isTemporaryChat,
  items3,
  items4: supportedReasoningEfforts,
  items5,
  loading,
  lookupPluginByCallParam,
  isAnonymousUser: matches,
  matches4,
  matches5,
  canSelectMessages: matches6,
  hasCharacterLimit: matches9,
  maxLength,
  memories,
  memories2,
  lastMessage: message,
  messageIndex,
  messages,
  model,
  modelInfo,
  modelParameters,
  onCreateNewChatInFolder,
  onDeleteChat,
  onEditChatTitle,
  onExportChat,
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
  openEditorClicked,
  orgForcedCharacter,
  orgModelSettings,
  orgPrompts,
  os,
  outputCustomInstructions,
  outputFormat,
  outputLanguage,
  outputStyle,
  outputTone,
  percentOff,
  persisted,
  pinArtifacts,
  plugin,
  preloadChatData,
  record,
  isSendWaitingRef,
  chatUploadsRef,
  ref5: uploadDocumentButtonRef,
  textInputRef,
  renderAvatar,
  renderShortcut,
  requireSelectCharacterBeforeChat,
  response,
  responseModels,
  results,
  searchEngine,
  searchTarget,
  selectArtifact,
  selectMode,
  selectedArtifact,
  selectedMessageUUIDs,
  selectedMultimodelIDs,
  setCharacter,
  setChatTitle,
  setEnableBackgroundMode,
  setEnterToSend,
  setFlag,
  setFlag10,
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
  setIsOpen3,
  setIsOpen4,
  setIsOpen5,
  setIsOpen6,
  setIsOpen7,
  setItems3: setItems,
  setModel,
  setModelParameters,
  setOpenBuy,
  setOpenCharacterList,
  setOpenEditorClicked,
  setOutputCustomInstructions,
  setOutputFormat,
  setOutputLanguage,
  setOutputStyle,
  setOutputTone,
  setPinArtifacts,
  setPlugin,
  setRecord,
  setResponse,
  setSelectedMessageUUIDs,
  setSelectedMultimodelIDs,
  setState10: setState,
  setState2,
  setDraftAttachments: setState3,
  setPendingUploads: setState4,
  setState8,
  setIsStreaming: setStreaming,
  setActiveSystemMessage: setSystemMessage,
  showBuyButton,
  showEstimatedCost2: showEstimatedCost,
  showFirstMsgTooltip,
  showKnowledgeBaseResults,
  showModelPicker,
  showNavBar,
  showOpenInCodePen,
  showPlayButton,
  showWelcomeMessage,
  sidebarOpen,
  skippedMessagesCount,
  snapshotID,
  state10,
  state11: modelInfo2,
  state2,
  draftAttachments,
  pendingUploads,
  uploadProgressByFile,
  state6,
  state8,
  activeThinkingOptions,
  isStreaming: streaming,
  systemCharacters,
  activeSystemMessage: systemMessage,
  systemModels,
  text,
  text2,
  text4: align,
  router,
  toolInfoLookup,
  useClientSideModel,
  currentUserProfile,
  attachmentTotals,
  value12: handleToggleChatInfo,
  activeBotAvatarURL,
  messageCharacterLimit,
  updateThinkingOptions,
  value29,
  value32,
  value33,
  value34: handleClearContext,
  value35: handleDeleteMessage,
  value36: handleRegenerateMessage,
  value37: handleExcludeFromContext2,
  value38: handleSetMessageThreadIndex,
  value39: handleResetChat,
  value40: handleToolCallClick,
  value41: handleShowResponseInfo,
  value43: handleCompleted,
  value44,
  value45: setPrimaryResponse,
  value46: handleAddFinalizeResponseClicked,
  value47: handleAddNewResponseClicked,
  value48: handleResponseReplied,
  value49: handleRegenerateResponseMessage,
  value50: handleDeleteResponseItem,
  value51: getGeneratorByResponseID,
  value52: handleForkChat,
  value53: pinnedMessages,
  value54,
  value55: handleShareChat,
  value56,
  value57: setIsTemporaryChat,
  voiceAutoSend,
  welcomeMessage,
}) {
  let character2;
  let modelInfo3;
  return (
    <ContainerBox
      className="resize-container"
      position="relative"
      extraClassName="dark:bg-[--main-dark-color]"
      layout="row"
      fullHeight
      minHeightZero
      grow
      data-element-id="chat-space-background"
    >
      <ChatConversationColumn
        ActivePromotionHookResult={ActivePromotionHookResult}
        _ViewlSRef={_ViewlSRef}
        allPlugins={allPlugins}
        allowChangeModel={allowChangeModel}
        allowResetCharacter={allowResetCharacter}
        allowToShowCostEstimation={allowToShowCostEstimation}
        appendReplyAndSubmit={appendReplyAndSubmit}
        artifactVersions={artifactVersions}
        assistantTitle={assistantTitle}
        availableProviderToolIDs={availableProviderToolIDs}
        buttonRef={buttonRef}
        buttonRef2={buttonRef2}
        selectCharacter={selectCharacter}
        selectModel={selectModel}
        focusTextInput={focusTextInput}
        getWelcomeMessages={getWelcomeMessages}
        callback32={callback32}
        callback33={callback33}
        callback34={callback34}
        callback35={callback35}
        callback36={callback36}
        callback37={callback37}
        handleThemedButtonClick={handleThemedButtonClick}
        callback40={callback40}
        callback42={callback42}
        callback43={callback43}
        handleEditMessage={handleEditMessage}
        handlePinMessage={handlePinMessage}
        callback47={callback47}
        cancelWaitingSend={cancelWaitingSend}
        callback7={callback7}
        canUseTemporaryChats={canUseTemporaryChats}
        character={character}
        chatFeatures={chatFeatures}
        chatID={chatID}
        chatTitle={chatTitle}
        content={content}
        content3={content3}
        contentWidth3={contentWidth}
        count={count}
        currentFolder={currentFolder}
        customBrandSection={customBrandSection}
        db={db}
        deltaMessage={deltaMessage}
        divRef={divRef}
        divRef2={divRef2}
        chatMessagesScrollerRef={divRef3}
        divRef4={divRef4}
        divRef5={divRef5}
        composerContainerRef={divRef6}
        dx={dx}
        dy={dy}
        edittingIndex={edittingIndex}
        enableBackgroundMode={enableBackgroundMode}
        enableKB={enableKB}
        endDateShort={endDateShort}
        enterToSend={enterToSend}
        estimatedCost={estimatedCost}
        fallbackCharacter={fallbackCharacter}
        fallbackModel={fallbackModel}
        findCharacterByID={findCharacterByID}
        isAppDialogOpen={isAppDialogOpen}
        flag11={flag11}
        isVoiceInputButtonOpen={isVoiceInputButtonOpen}
        flag2={flag2}
        flag3={flag3}
        flag4={flag4}
        flag5={flag5}
        flag6={flag6}
        flag7={flag7}
        flag8={flag8}
        fontSize2={fontSize}
        footerMessage={footerMessage}
        getModelInfo={getModelInfo}
        getRootProps={getRootProps}
        getToolResultMessage={getToolResultMessage}
        handleExcludeFromContext={handleExcludeFromContext}
        handleExit={handleExit}
        handleIncludeInContext={handleIncludeInContext}
        handleInvertSelections={handleInvertSelections}
        handleMessageContentUpdate={handleMessageContentUpdate}
        handleMessageSelected={handleMessageSelected}
        handleModelSettingsClick={handleModelSettingsClick}
        handleModelsSelected={handleModelsSelected}
        handleRegenerate={handleRegenerate}
        handleRegenerateTitleClicked={handleRegenerateTitleClicked}
        handleSelectAll={handleSelectAll}
        handleWebSearchSourcesClick={handleWebSearchSourcesClick}
        hasUsageLimits={hasUsageLimits}
        helper4={helper4}
        handleThemedButtonClick2={handleThemedButtonClick2}
        handleAttachmentsParsed={handleAttachmentsParsed}
        handleSelected={handleSelected}
        setEnabled={setEnabled}
        hiddenInputActions={hiddenInputActions}
        inert={inert}
        initialChatSystemMessage={initialChatSystemMessage}
        installedModels={installedModels}
        isChatFeatureEnabledResult={isChatFeatureEnabledResult}
        isChatFeatureEnabledResult2={isChatFeatureEnabledResult2}
        isChatFeatureEnabledResult3={isChatFeatureEnabledResult3}
        isChatFeatureEnabledResult4={isChatFeatureEnabledResult4}
        isDragActive={isDragActive}
        isMissing10={isMissing}
        hasOutputSettings={isMissing2}
        isMissing3={isMissing3}
        usesManagedKeysOnly={isMissing5}
        canUseOwnKeys={isMissing6}
        canToggleThinking={isMissing8}
        isNewChat={isNewChat}
        isTemporaryChat={isTemporaryChat}
        supportedReasoningEfforts={supportedReasoningEfforts}
        loading={loading}
        lookupPluginByCallParam={lookupPluginByCallParam}
        isAnonymousUser={matches}
        matches4={matches4}
        matches5={matches5}
        canSelectMessages={matches6}
        maxLength={maxLength}
        memories={memories}
        lastMessage={message}
        messageIndex={messageIndex}
        messages={messages}
        modelInfo={modelInfo}
        modelParameters={modelParameters}
        onCreateNewChatInFolder={onCreateNewChatInFolder}
        onDeleteChat={onDeleteChat}
        onEditChatTitle={onEditChatTitle}
        onExportChat={onExportChat}
        onGlobalModelSettingsClick={onGlobalModelSettingsClick}
        onNewChatRequested={onNewChatRequested}
        onNotification={onNotification}
        onOpenPluginsSetings={onOpenPluginsSetings}
        onOpenProjectSettings={onOpenProjectSettings}
        onOpenShareChatPopup={onOpenShareChatPopup}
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
        isSendWaitingRef={isSendWaitingRef}
        chatUploadsRef={chatUploadsRef}
        uploadDocumentButtonRef={uploadDocumentButtonRef}
        textInputRef={textInputRef}
        renderAvatar={renderAvatar}
        renderShortcut={renderShortcut}
        requireSelectCharacterBeforeChat={requireSelectCharacterBeforeChat}
        responseModels={responseModels}
        results={results}
        searchEngine={searchEngine}
        searchTarget={searchTarget}
        selectArtifact={selectArtifact}
        selectMode={selectMode}
        selectedMessageUUIDs={selectedMessageUUIDs}
        selectedMultimodelIDs={selectedMultimodelIDs}
        setCharacter={setCharacter}
        setChatTitle={setChatTitle}
        setEnableBackgroundMode={setEnableBackgroundMode}
        setEnterToSend={setEnterToSend}
        setFlag={setFlag}
        setFlag11={setFlag11}
        setFlag12={setFlag12}
        setFlag2={setFlag2}
        setFlag3={setFlag3}
        setFlag4={setFlag4}
        setFlag5={setFlag5}
        setFlag6={setFlag6}
        setFlag8={setFlag8}
        setFlag9={setFlag9}
        setHiddenInputActions={setHiddenInputActions}
        setIsOpen={setIsOpen}
        setIsOpen2={setIsOpen2}
        setIsOpen4={setIsOpen4}
        setIsOpen6={setIsOpen6}
        setModel={setModel}
        setOpenBuy={setOpenBuy}
        setOpenCharacterList={setOpenCharacterList}
        setOpenEditorClicked={setOpenEditorClicked}
        setPinArtifacts={setPinArtifacts}
        setPlugin={setPlugin}
        setSelectedMessageUUIDs={setSelectedMessageUUIDs}
        setState10={setState}
        setDraftAttachments={setState3}
        setPendingUploads={setState4}
        showBuyButton={showBuyButton}
        showEstimatedCost2={showEstimatedCost}
        showFirstMsgTooltip={showFirstMsgTooltip}
        showKnowledgeBaseResults={showKnowledgeBaseResults}
        showNavBar={showNavBar}
        showOpenInCodePen={showOpenInCodePen}
        showPlayButton={showPlayButton}
        showWelcomeMessage={showWelcomeMessage}
        sidebarOpen={sidebarOpen}
        skippedMessagesCount={skippedMessagesCount}
        modelInfo2={modelInfo2}
        draftAttachments={draftAttachments}
        pendingUploads={pendingUploads}
        uploadProgressByFile={uploadProgressByFile}
        state6={state6}
        activeThinkingOptions={activeThinkingOptions}
        systemCharacters={systemCharacters}
        systemModels={systemModels}
        text={text}
        text2={text2}
        align={align}
        router={router}
        useClientSideModel={useClientSideModel}
        currentUserProfile={currentUserProfile}
        attachmentTotals={attachmentTotals}
        handleToggleChatInfo={handleToggleChatInfo}
        messageCharacterLimit={messageCharacterLimit}
        updateThinkingOptions={updateThinkingOptions}
        value32={value32}
        value33={value33}
        handleClearContext={handleClearContext}
        handleDeleteMessage={handleDeleteMessage}
        handleRegenerateMessage={handleRegenerateMessage}
        handleExcludeFromContext2={handleExcludeFromContext2}
        handleSetMessageThreadIndex={handleSetMessageThreadIndex}
        handleResetChat={handleResetChat}
        handleToolCallClick={handleToolCallClick}
        handleShowResponseInfo={handleShowResponseInfo}
        handleCompleted={handleCompleted}
        value44={value44}
        setPrimaryResponse={setPrimaryResponse}
        handleAddFinalizeResponseClicked={handleAddFinalizeResponseClicked}
        handleAddNewResponseClicked={handleAddNewResponseClicked}
        handleResponseReplied={handleResponseReplied}
        handleRegenerateResponseMessage={handleRegenerateResponseMessage}
        handleDeleteResponseItem={handleDeleteResponseItem}
        getGeneratorByResponseID={getGeneratorByResponseID}
        handleForkChat={handleForkChat}
        pinnedMessages={pinnedMessages}
        value54={value54}
        handleShareChat={handleShareChat}
        value56={value56}
        setIsTemporaryChat={setIsTemporaryChat}
        voiceAutoSend={voiceAutoSend}
        welcomeMessage={welcomeMessage}
      />
      <ChatComposerChatRightPanel
        activePanel={activePanel}
        allowToShowCostEstimation={allowToShowCostEstimation}
        artifactsGroupsMap={artifactsGroupsMap}
        attachmentRegistry={attachmentRegistry}
        callback47={callback47}
        chatController={chatController}
        chatID={chatID}
        chatTitle={chatTitle}
        closePanel={closePanel}
        content={content}
        currentFolder={currentFolder}
        edittingIndex={edittingIndex}
        estimatedCost={estimatedCost}
        handleClose={handleClose}
        handleGetAIResponse={handleGetAIResponse}
        handleMessageContentUpdate={handleMessageContentUpdate}
        handleMessageSelected={handleMessageSelected}
        handleRegenerateTitleClicked={handleRegenerateTitleClicked}
        handleViewSnapshot={handleViewSnapshot}
        isTemporaryChat={isTemporaryChat}
        isAnonymousUser={matches}
        matches4={matches4}
        matches5={matches5}
        maxLength={maxLength}
        messages={messages}
        modelInfo={modelInfo}
        modelParameters={modelParameters}
        onRequestCloudLogin={onRequestCloudLogin}
        selectArtifact={selectArtifact}
        selectedArtifact={selectedArtifact}
        selectedMultimodelIDs={selectedMultimodelIDs}
        setPinArtifacts={setPinArtifacts}
        toolInfoLookup={toolInfoLookup}
        value56={value56}
      />
      {isChatFeatureEnabled("modelSettings", chatFeatures) && (
        <ModelSettingsDialog
          showSystemMessage={isChatFeatureEnabled(
            "systemMessage",
            chatFeatures,
          )}
          systemMessage={systemMessage}
          setSystemMessage={setSystemMessage}
          open={isOpen2}
          setOpen={setIsOpen2}
          modelInfo={modelInfo}
          setModel={(model) => {
            selectModel(model);
            setSelectedMultimodelIDs([model]);
            setTimeout(() => {
              focusTextInput();
            }, 400);
          }}
          modelParameters={modelParameters}
          onUpdateModelParameters={setModelParameters}
          streaming={streaming}
          setStreaming={setStreaming}
          allowChangeModel={
            allowChangeModel && !fallbackCharacter?.isEnforceDefaultModel
          }
          allowCustomModel={allowCustomModel}
          modelEnabledMap={orgModelSettings}
          systemModels={systemModels}
          isMultiModelMode={selectedMultimodelIDs.length > 1}
        />
      )}
      <AppDialog
        data-element-id="chat-pinned-messages-dialog"
        open={isOpen3}
        setOpen={setIsOpen3}
        wide={true}
      >
        <Heading level={3} scale="lg" weight="semibold" layout="center">
          <Trans id="AURbCJ" /* Pinned Messages */ />
        </Heading>
        <PinnedMessages
          allPlugins={allPlugins}
          handlePinMessage={handlePinMessage}
          callback48={callback48}
          contentWidth3={contentWidth}
          fontSize2={fontSize}
          handleWebSearchSourcesClick={handleWebSearchSourcesClick}
          lookupPluginByCallParam={lookupPluginByCallParam}
          messages={messages}
          renderAvatar={renderAvatar}
          setIsOpen3={setIsOpen3}
          showKnowledgeBaseResults={showKnowledgeBaseResults}
          showOpenInCodePen={showOpenInCodePen}
        />
      </AppDialog>
      <WebSearchSourcesDialog
        open={record.open}
        setOpen={(open) =>
          setRecord((previousRecord) => ({
            ...previousRecord,
            open,
          }))
        }
        sources={record.sources}
      />
      <AppDialog
        data-element-id="chat-agent-info-dialog"
        open={!!flag10}
        setOpen={setFlag10}
        wide={true}
      >
        {flag10
          ? ((character2 = findCharacterByID(flag10.id)),
            (modelInfo3 = character2?.isEnforceDefaultModel
              ? getModelInfo(character2?.defaultModel)
              : null),
            (
              <CurrentCharacter
                character={character2}
                installedPlugins={allPlugins}
                responseModels={modelInfo3 ? [modelInfo3] : responseModels}
                allowChange={false}
                showDetails={true}
                modelTitle={modelInfo3?.title}
                showPlugins={isChatFeatureEnabled("usePlugins", chatFeatures)}
                memories={memories2}
                canUseTemporaryChats={canUseTemporaryChats}
              />
            ))
          : null}
      </AppDialog>
      <ChatModelInfoDialog
        allPlugins={allPlugins}
        canUseTemporaryChats={canUseTemporaryChats}
        chatFeatures={chatFeatures}
        customBrandSection={customBrandSection}
        fallbackCharacter={fallbackCharacter}
        getModelInfo={getModelInfo}
        memories={memories}
        model={model}
        responseModels={responseModels}
        setModel={setModel}
        activeBotAvatarURL={activeBotAvatarURL}
      />
      {isChatFeatureEnabled("showUsageLimitsMessage", chatFeatures) && (
        <ChatLimitsDialog
          open={isOpen4}
          setOpen={setIsOpen4}
          modelID={fallbackModel}
          characterID={fallbackCharacter?.id}
          pluginUUIDs={items5?.map((item) => item.uuid)}
        />
      )}
      {inputQueue?.length ? (
        <div className="fixed z-50 bottom-40 sm:end-20 max-w-full sm:max-w-[300px] px-10">
          <InputQueue inputQueue={inputQueue} />
        </div>
      ) : null}
      <OutputSettingsDialog
        open={isOpen}
        setOpen={setIsOpen}
        outputFormat={outputFormat}
        setOutputFormat={setOutputFormat}
        outputTone={outputTone}
        setOutputTone={setOutputTone}
        outputStyle={outputStyle}
        setOutputStyle={setOutputStyle}
        outputLanguage={outputLanguage}
        setOutputLanguage={setOutputLanguage}
        outputCustomInstructions={outputCustomInstructions}
        setOutputCustomInstructions={setOutputCustomInstructions}
        customInstructionsMaxLength={
          matches9 ? messageCharacterLimit : undefined
        }
        actionButtonClassNames={composerActionButtonClasses}
      />
      <AppDialog
        data-element-id="chat-tool-call-detail-dialog"
        open={isOpen5}
        setOpen={setIsOpen5}
        wide2={true}
        position="top"
      >
        {isOpen5 ? (
          <ToolCallDetails
            toolCall={isOpen5?.toolCall}
            lookupPluginByCallParam={lookupPluginByCallParam}
            getToolResultMessage={getToolResultMessage}
          />
        ) : null}
      </AppDialog>
      {enableFloatingToolbar ? (
        <SelectionPanel
          cssSelector={'[data-element-id="response-block"]'}
          onQuote={(event) => {
            handleMessageContentUpdate((text5) => {
              const text7 = text5 ? text5.trim() + "\n\n" : "";
              return `${text7}> ${event.replace(/\n/g, "\n> ")}

`;
            });
            focusTextInput();
          }}
          onAsk={({ selectedText, position }) => {
            setItems((previousItems) => [
              ...previousItems,
              {
                id: uuidv4(),
                question: selectedText,
                historyMessages: messages,
                modelID: value29?.id,
                position,
              },
            ]);
          }}
        />
      ) : null}
      {items3.map((item) => (
        <SideChat
          question={item.question}
          position={item.position}
          historyMessages={item.historyMessages}
          modelID={item.modelID}
          showModelPicker={showModelPicker}
          onModelChange={(event) => {
            setSideChatSettings((previousSideChatSettings) => ({
              ...previousSideChatSettings,
              model: event,
            }));
            const title = getModelInfo(event)?.title || event;
            toast.success(
              CoreI18n._({
                id: "v_N3fQ" /* Side chat model set to {newModelTitle}. Future side chats will use this model. */,
                values: {
                  newModelTitle: title,
                },
              }),
            );
          }}
          onClose={() => {
            setItems((previousItems) =>
              previousItems.filter(
                (previousItem) => previousItem.id !== item.id,
              ),
            );
          }}
          key={item.id}
        />
      ))}
      <AppDialog
        data-element-id="chat-prompt-preview-dialog"
        open={isOpen6}
        setOpen={setIsOpen6}
        title={
          state10?.title ||
          CoreI18n._({
            id: "mryL0B" /* Prompt Preview */,
          })
        }
        wide2={true}
        customZ="z-[80]"
        showCloseButton={false}
      >
        <Stack mt="4" space="4">
          <div className="whitespace-pre-wrap break-words text-sm">
            {state10?.prompt || ""}
          </div>
          <Row justify="end" gap="2">
            <Button
              data-element-id="chat-prompt-preview-use-button"
              variant="solid"
              rounded="xl"
              weight="semibold"
              layout="inlineCenter"
              gap="1.5"
              transition="colors"
              scale="sm"
              padding="wide"
              align="center"
              antialiased
              outlineOffset
              className="py-2.5 sm:text-base leading-normal"
              onClick={() => {
                setFlag6(false);
                callback42(state10);
                setIsOpen6(false);
              }}
            >
              <Trans id="v5uSXR" /* Use now */ />
            </Button>
            <Button
              data-element-id="chat-prompt-preview-close-button"
              onClick={() => {
                setIsOpen6(false);
              }}
              mutedWhenDisabled
              rounded="xl"
              weight="semibold"
              layout="inlineCenter"
              gap="1.5"
              transition="colors"
              scale="sm"
              padding="wide"
              align="center"
              antialiased
              outlineOffset
              className="focus-visible:outline-white bg-white text-slate-800 hover:bg-slate-200 active:bg-slate-300 py-2.5 sm:text-base leading-normal disabled:bg-gray-200"
            >
              <Trans id="yz7wBu" /* Close */ />
            </Button>
          </Row>
        </Stack>
      </AppDialog>
      <ChatSnapshotViewerDialog
        open={isOpen7}
        setOpen={setIsOpen7}
        chatID={chatID}
        snapshotID={snapshotID}
        onRestore={(event) => {
          onRestoreToNewChat(event);
        }}
      />
      <AppDialog
        data-element-id="chat-share-artifact-dialog"
        open={!!state2}
        setOpen={(open) => {
          if (!open) {
            setState2(null);
          }
        }}
        wide={true}
      >
        {state2 ? (
          <ShareArtifact
            source={state2.source}
            inputParams={state2.inputParams}
            title={chatTitle}
            onOpenManageSharedLinks={
              onOpenManageSharedLinks
                ? (value6) => {
                    setState2(null);
                    onOpenManageSharedLinks(value6);
                  }
                : undefined
            }
            showManageSharedLinks={!!onOpenManageSharedLinks}
          />
        ) : null}
      </AppDialog>
      <ResponseStatsDialog
        open={!!response}
        setOpen={(open) => {
          if (!open) {
            setResponse(null);
          }
        }}
        response={response}
        modelInfo={response ? getModelInfo(response.model) : undefined}
        showCostEstimation={allowToShowCostEstimation}
      />
      {state8 ? (
        <ImageViewerDialog {...state8} onClose={() => setState8(null)} />
      ) : null}
    </ContainerBox>
  );
}
