import { ContainerBox } from "../../components/ui/ContainerBox.jsx";
import { isChatFeatureEnabled } from "../../ChatUtilities.jsx";
import { ModelSettingsDialog } from "../ModelSettingsDialog.jsx";
import { AppDialog } from "../../Dialog.jsx";
import { Heading } from "../../components/ui/Heading.jsx";
import { Trans } from "@lingui/react";
import {
  WebSearchSourcesDialogView,
  InputQueueView,
  composerActionButtonClasses,
} from "../../ChatPage.jsx";
import { CurrentCharacter } from "../CurrentCharacter.jsx";
import { ChatLimitsDialog } from "../ChatLimitsDialog.jsx";
import { OutputSettingsDialogView } from "../OutputSettingsDialogView.jsx";
import { ToolCallDetails } from "../ToolCallDetails.jsx";
import { SelectionPanel } from "../SelectionPanel.jsx";
import { v4 as uuidv4 } from "uuid";
import { SideChat } from "../SideChat.jsx";
import { toast } from "react-hot-toast";
import { i18n as CoreI18n } from "@lingui/core";
import { Stack } from "../../components/ui/Stack.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { ChatSnapshotViewerDialogView } from "../ChatSnapshotViewerDialogView.jsx";
import { ShareArtifact } from "../ShareArtifact.jsx";
import { ResponseStatsDialog } from "../ResponseStatsDialog.jsx";
import { ImageViewerDialog } from "../../chat/AttachmentAndImageViewer.jsx";
import { ChatComposerChatRightPanelView } from "./ChatComposerChatRightPanelView.jsx";
import { ChatComposerStack2 } from "./ChatComposerStack2.jsx";
import { ChatComposerStack3 } from "./ChatComposerStack3.jsx";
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
  callback48,
  callback5,
  callback7,
  callback8,
  canUseTemporaryChats,
  character,
  chatController,
  chatFeatures,
  chatID,
  chatTitle,
  closePanel,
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
  enableFloatingToolbar2,
  enableKB,
  endDateShort,
  enterToSend,
  estimatedCost,
  fallbackCharacter,
  fallbackModel,
  findCharacterByID,
  flag,
  flag10,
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
  helper5,
  helper6,
  helper7,
  helper8,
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
  isMissing10,
  isMissing2,
  isMissing3,
  isMissing5,
  isMissing6,
  isMissing8,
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
  items4,
  items5,
  loading,
  lookupPluginByCallParam,
  matches3,
  matches4,
  matches5,
  matches6,
  matches9,
  maxLength,
  memories,
  memories2,
  message2,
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
  ref2,
  ref4,
  ref5,
  ref6,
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
  setItems3,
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
  setState10,
  setState2,
  setState3,
  setState4,
  setState8,
  setStreaming3,
  setSystemMessage2,
  showBuyButton,
  showEstimatedCost2,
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
  state11,
  state2,
  state3,
  state4,
  state5,
  state6,
  state8,
  state9,
  streaming3,
  systemCharacters,
  systemMessage2,
  systemModels,
  text,
  text2,
  text4,
  text6,
  toolInfoLookup,
  useClientSideModel,
  value10,
  value11,
  value12,
  value21,
  value22,
  value24,
  value29,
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
  let value3, value4;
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
      <ChatComposerStack2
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
        callback15={callback15}
        callback16={callback16}
        callback17={callback17}
        callback21={callback21}
        callback32={callback32}
        callback33={callback33}
        callback34={callback34}
        callback35={callback35}
        callback36={callback36}
        callback37={callback37}
        callback38={callback38}
        callback40={callback40}
        callback42={callback42}
        callback43={callback43}
        callback45={callback45}
        callback46={callback46}
        callback47={callback47}
        callback5={callback5}
        callback7={callback7}
        canUseTemporaryChats={canUseTemporaryChats}
        character={character}
        chatFeatures={chatFeatures}
        chatID={chatID}
        chatTitle={chatTitle}
        content={content}
        content3={content3}
        contentWidth3={contentWidth3}
        count={count}
        currentFolder={currentFolder}
        customBrandSection={customBrandSection}
        db={db}
        deltaMessage={deltaMessage}
        divRef={divRef}
        divRef2={divRef2}
        divRef3={divRef3}
        divRef4={divRef4}
        divRef5={divRef5}
        divRef6={divRef6}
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
        flag={flag}
        flag11={flag11}
        flag12={flag12}
        flag2={flag2}
        flag3={flag3}
        flag4={flag4}
        flag5={flag5}
        flag6={flag6}
        flag7={flag7}
        flag8={flag8}
        fontSize2={fontSize2}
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
        helper5={helper5}
        helper6={helper6}
        helper7={helper7}
        helper8={helper8}
        hiddenInputActions={hiddenInputActions}
        inert={inert}
        initialChatSystemMessage={initialChatSystemMessage}
        installedModels={installedModels}
        isChatFeatureEnabledResult={isChatFeatureEnabledResult}
        isChatFeatureEnabledResult2={isChatFeatureEnabledResult2}
        isChatFeatureEnabledResult3={isChatFeatureEnabledResult3}
        isChatFeatureEnabledResult4={isChatFeatureEnabledResult4}
        isDragActive={isDragActive}
        isMissing10={isMissing10}
        isMissing2={isMissing2}
        isMissing3={isMissing3}
        isMissing5={isMissing5}
        isMissing6={isMissing6}
        isMissing8={isMissing8}
        isNewChat={isNewChat}
        isTemporaryChat={isTemporaryChat}
        items4={items4}
        loading={loading}
        lookupPluginByCallParam={lookupPluginByCallParam}
        matches3={matches3}
        matches4={matches4}
        matches5={matches5}
        matches6={matches6}
        maxLength={maxLength}
        memories={memories}
        message2={message2}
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
        ref2={ref2}
        ref4={ref4}
        ref5={ref5}
        ref6={ref6}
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
        setState10={setState10}
        setState3={setState3}
        setState4={setState4}
        showBuyButton={showBuyButton}
        showEstimatedCost2={showEstimatedCost2}
        showFirstMsgTooltip={showFirstMsgTooltip}
        showKnowledgeBaseResults={showKnowledgeBaseResults}
        showNavBar={showNavBar}
        showOpenInCodePen={showOpenInCodePen}
        showPlayButton={showPlayButton}
        showWelcomeMessage={showWelcomeMessage}
        sidebarOpen={sidebarOpen}
        skippedMessagesCount={skippedMessagesCount}
        state11={state11}
        state3={state3}
        state4={state4}
        state5={state5}
        state6={state6}
        state9={state9}
        systemCharacters={systemCharacters}
        systemModels={systemModels}
        text={text}
        text2={text2}
        text4={text4}
        text6={text6}
        useClientSideModel={useClientSideModel}
        value10={value10}
        value11={value11}
        value12={value12}
        value22={value22}
        value24={value24}
        value32={value32}
        value33={value33}
        value34={value34}
        value35={value35}
        value36={value36}
        value37={value37}
        value38={value38}
        value39={value39}
        value40={value40}
        value41={value41}
        value43={value43}
        value44={value44}
        value45={value45}
        value46={value46}
        value47={value47}
        value48={value48}
        value49={value49}
        value50={value50}
        value51={value51}
        value52={value52}
        value53={value53}
        value54={value54}
        value55={value55}
        value56={value56}
        value57={value57}
        voiceAutoSend={voiceAutoSend}
        welcomeMessage={welcomeMessage}
      />
      <ChatComposerChatRightPanelView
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
        matches3={matches3}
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
          systemMessage={systemMessage2}
          setSystemMessage={setSystemMessage2}
          open={isOpen2}
          setOpen={setIsOpen2}
          modelInfo={modelInfo}
          setModel={(value6) => {
            callback16(value6);
            setSelectedMultimodelIDs([value6]);
            setTimeout(() => {
              callback17();
            }, 400);
          }}
          modelParameters={modelParameters}
          onUpdateModelParameters={setModelParameters}
          streaming={streaming3}
          setStreaming={setStreaming3}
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
          <Trans id="AURbCJ" />
        </Heading>
        <ChatComposerStack3
          allPlugins={allPlugins}
          callback46={callback46}
          callback48={callback48}
          contentWidth3={contentWidth3}
          fontSize2={fontSize2}
          handleWebSearchSourcesClick={handleWebSearchSourcesClick}
          lookupPluginByCallParam={lookupPluginByCallParam}
          messages={messages}
          renderAvatar={renderAvatar}
          setIsOpen3={setIsOpen3}
          showKnowledgeBaseResults={showKnowledgeBaseResults}
          showOpenInCodePen={showOpenInCodePen}
        />
      </AppDialog>
      <WebSearchSourcesDialogView
        open={record.open}
        setOpen={(value6) =>
          setRecord((previousRecord) => ({
            ...previousRecord,
            open: value6,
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
          ? ((value3 = findCharacterByID(flag10.id)),
            (value4 = value3?.isEnforceDefaultModel
              ? getModelInfo(value3?.defaultModel)
              : null),
            (
              <CurrentCharacter
                character={value3}
                installedPlugins={allPlugins}
                responseModels={value4 ? [value4] : responseModels}
                allowChange={false}
                showDetails={true}
                modelTitle={value4?.title}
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
        value21={value21}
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
          <InputQueueView inputQueue={inputQueue} />
        </div>
      ) : null}
      <OutputSettingsDialogView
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
        customInstructionsMaxLength={matches9 ? value22 : undefined}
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
      {enableFloatingToolbar2 ? (
        <SelectionPanel
          cssSelector={'[data-element-id="response-block"]'}
          onQuote={(event) => {
            handleMessageContentUpdate((text5) => {
              let text7 = text5 ? text5.trim() + "\n\n" : "";
              return `${text7}> ${event.replace(/\n/g, "\n> ")}

`;
            });
            callback17();
          }}
          onAsk={({ selectedText, position }) => {
            setItems3((previousItems3) => [
              ...previousItems3,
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
            callback8((value6) => ({
              ...value6,
              model: event,
            }));
            let title = getModelInfo(event)?.title || event;
            toast.success(
              CoreI18n._({
                id: "v_N3fQ",
                values: {
                  newModelTitle: title,
                },
              }),
            );
          }}
          onClose={() => {
            setItems3((previousItems3) =>
              previousItems3.filter((item2) => item2.id !== item.id),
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
            id: "mryL0B",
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
              <Trans id="v5uSXR" />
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
              <Trans id="yz7wBu" />
            </Button>
          </Row>
        </Stack>
      </AppDialog>
      <ChatSnapshotViewerDialogView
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
        setOpen={(value6) => {
          value6 || setState2(null);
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
        setOpen={(value6) => {
          value6 || setResponse(null);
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
