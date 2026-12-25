import {
  useWorkspaceOptions,
  useChatPageActions,
  useChatSession,
  useComposerModel,
  useComposerDraft,
  useComposerTools,
  useMessageActions,
  useChatPanels,
} from "./context/composerContexts.js";
import { isChatFeatureEnabled } from "../chatFeatures.js";
import { ModelSettingsDialog } from "../../models/ModelSettingsDialog.jsx";
import { AppDialog } from "../../../shared/ui/Dialog.jsx";
import { Trans } from "@lingui/react";
import { WebSearchSourcesDialog } from "../conversation/WebSearchSourcesDialog.jsx";
import { InputQueue } from "./InputQueue.jsx";
import { composerActionButtonClasses } from "./composerActionButtonClasses.js";
import { CurrentCharacter } from "../../agents/CurrentCharacter.jsx";
import { ChatLimitsDialog } from "./ChatLimitsDialog.jsx";
import { OutputSettingsDialog } from "./OutputSettingsDialog.jsx";
import { ToolCallDetails } from "../conversation/ToolCallDetails.jsx";
import { SelectionPanel } from "../sidebar/SelectionPanel.jsx";
import { v4 as uuidv4 } from "uuid";
import { SideChat } from "../conversation/SideChat.jsx";
import { toast } from "react-hot-toast";
import { i18n } from "@lingui/core";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { ChatSnapshotViewerDialog } from "../history/ChatSnapshotViewerDialog.jsx";
import { ShareArtifact } from "../sharing/ShareArtifact.jsx";
import { ResponseStatsDialog } from "../conversation/ResponseStatsDialog.jsx";
import { ImageViewerDialog } from "../../attachments/AttachmentAndImageViewer.jsx";
import { ChatComposerChatRightPanel } from "./ChatComposerChatRightPanel.jsx";
import { ChatConversationColumn } from "./ChatConversationColumn.jsx";
import { PinnedMessages } from "./PinnedMessages.jsx";
import { ChatModelInfoDialog } from "./ChatModelInfoDialog.jsx";
import { Box } from "../../../shared/ui/Box.jsx";
import {
  ChatPromptPreviewCloseButton,
  ChatPromptPreviewUseButton,
  ChatSpaceBackgroundCard,
  InputQueueDock,
  PinnedMessagesHeading,
} from "./ChatSpaceBackgroundElements.jsx";

export function ChatSpaceBackground() {
  const {
    allPlugins,
    allowChangeModel,
    allowCustomModel,
    allowToShowCostEstimation,
    chatFeatures,
    orgModelSettings,
    systemModels,
    enableFloatingToolbar,
  } = useWorkspaceOptions();
  const { onOpenManageSharedLinks, onRestoreToNewChat } = useChatPageActions();
  const {
    chatID,
    chatTitle,
    messages,
    isStreaming,
    setIsStreaming,
    canUseTemporaryChats,
    activeSystemMessage,
    setActiveSystemMessage,
  } = useChatSession();
  const {
    fallbackCharacter,
    findCharacterByID,
    modelInfo,
    fallbackModel,
    getModelInfo,
    modelParameters,
    setModelParameters,
    selectedMultimodelIDs,
    setSelectedMultimodelIDs,
    responseModels,
    showModelPicker,
    selectModel,
    pluginsInUse,
    lookupPluginByCallParam,
    sideChatModel,
  } = useComposerModel();
  const {
    handleMessageContentUpdate,
    inputQueue,
    messageCharacterLimit,
    hasCharacterLimit,
    selectPrompt,
    selectedPrompt,
    focusTextInput,
  } = useComposerDraft();
  const {
    setIsPromptLibraryOpen,
    outputCustomInstructions,
    setOutputCustomInstructions,
    outputFormat,
    setOutputFormat,
    outputLanguage,
    setOutputLanguage,
    outputStyle,
    setOutputStyle,
    outputTone,
    setOutputTone,
  } = useComposerTools();
  const { getToolResultMessage } = useMessageActions();
  const {
    viewedImage,
    setViewedImage,
    viewedCharacter,
    setViewedCharacter,
    viewedCharacterMemories,
    sideChats,
    setSideChats,
    setSideChatSettings,
    snapshotID,
    isChatSnapshotViewerDialogOpen,
    setIsChatSnapshotViewerDialogOpen,
    isPromptPreviewOpen,
    setIsPromptPreviewOpen,
    isChatLimitsDialogOpen,
    setIsChatLimitsDialogOpen,
    isPinnedMessagesOpen,
    setIsPinnedMessagesOpen,
    isModelSettingsDialogOpen,
    setIsModelSettingsDialogOpen,
    isOutputSettingsDialogOpen,
    setIsOutputSettingsDialogOpen,
    openedToolCall,
    setOpenedToolCall,
    responseInfo,
    setResponseInfo,
    webSearchSources,
    setWebSearchSources,
    pluginInputRequest,
    setPluginInputRequest,
  } = useChatPanels();

  const character2 = viewedCharacter ? findCharacterByID(viewedCharacter.id) : undefined;
  const modelInfo3 = character2?.isEnforceDefaultModel
    ? getModelInfo(character2?.defaultModel)
    : null;
  return (
    <ChatSpaceBackgroundCard data-element-id="chat-space-background">
      <ChatConversationColumn />
      <ChatComposerChatRightPanel />
      {isChatFeatureEnabled("modelSettings", chatFeatures) && (
        <ModelSettingsDialog
          showSystemMessage={isChatFeatureEnabled("systemMessage", chatFeatures)}
          systemMessage={activeSystemMessage}
          setSystemMessage={setActiveSystemMessage}
          open={isModelSettingsDialogOpen}
          setOpen={setIsModelSettingsDialogOpen}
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
          streaming={isStreaming}
          setStreaming={setIsStreaming}
          allowChangeModel={allowChangeModel && !fallbackCharacter?.isEnforceDefaultModel}
          allowCustomModel={allowCustomModel}
          modelEnabledMap={orgModelSettings}
          systemModels={systemModels}
          isMultiModelMode={selectedMultimodelIDs.length > 1}
        />
      )}
      <AppDialog
        data-element-id="chat-pinned-messages-dialog"
        open={isPinnedMessagesOpen}
        setOpen={setIsPinnedMessagesOpen}
        wide={true}
      >
        <PinnedMessagesHeading>
          <Trans id="AURbCJ" /* Pinned Messages */ />
        </PinnedMessagesHeading>
        <PinnedMessages />
      </AppDialog>
      <WebSearchSourcesDialog
        open={webSearchSources.open}
        setOpen={(open) =>
          setWebSearchSources((previousRecord) => ({
            ...previousRecord,
            open,
          }))
        }
        sources={webSearchSources.sources}
      />
      <AppDialog
        data-element-id="chat-agent-info-dialog"
        open={!!viewedCharacter}
        setOpen={setViewedCharacter}
        wide={true}
      >
        {viewedCharacter ? (
          <CurrentCharacter
            character={character2}
            installedPlugins={allPlugins}
            responseModels={modelInfo3 ? [modelInfo3] : responseModels}
            allowChange={false}
            showDetails={true}
            modelTitle={modelInfo3?.title}
            showPlugins={isChatFeatureEnabled("usePlugins", chatFeatures)}
            memories={viewedCharacterMemories}
            canUseTemporaryChats={canUseTemporaryChats}
          />
        ) : null}
      </AppDialog>
      <ChatModelInfoDialog />
      {isChatFeatureEnabled("showUsageLimitsMessage", chatFeatures) && (
        <ChatLimitsDialog
          open={isChatLimitsDialogOpen}
          setOpen={setIsChatLimitsDialogOpen}
          modelID={fallbackModel}
          characterID={fallbackCharacter?.id}
          pluginUUIDs={pluginsInUse?.map((item) => item.uuid)}
        />
      )}
      {inputQueue?.length ? (
        <InputQueueDock>
          <InputQueue inputQueue={inputQueue} />
        </InputQueueDock>
      ) : null}
      <OutputSettingsDialog
        open={isOutputSettingsDialogOpen}
        setOpen={setIsOutputSettingsDialogOpen}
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
        customInstructionsMaxLength={hasCharacterLimit ? messageCharacterLimit : undefined}
        actionButtonClassNames={composerActionButtonClasses}
      />
      <AppDialog
        data-element-id="chat-tool-call-detail-dialog"
        open={openedToolCall}
        setOpen={setOpenedToolCall}
        extraWide={true}
        position="top"
      >
        {openedToolCall ? (
          <ToolCallDetails
            toolCall={openedToolCall?.toolCall}
            lookupPluginByCallParam={lookupPluginByCallParam}
            getToolResultMessage={getToolResultMessage}
          />
        ) : null}
      </AppDialog>
      {enableFloatingToolbar ? (
        <SelectionPanel
          cssSelector={'[data-element-id="response-block"]'}
          onQuote={(event) => {
            handleMessageContentUpdate((draft) => {
              const prefix = draft ? draft.trim() + "\n\n" : "";
              return `${prefix}> ${event.replace(/\n/g, "\n> ")}

`;
            });
            focusTextInput();
          }}
          onAsk={({ selectedText, position }) => {
            setSideChats((previousItems) => [
              ...previousItems,
              {
                id: uuidv4(),
                question: selectedText,
                historyMessages: messages,
                modelID: sideChatModel?.id,
                position,
              },
            ]);
          }}
        />
      ) : null}
      {sideChats.map((sideChat) => (
        <SideChat
          question={sideChat.question}
          position={sideChat.position}
          historyMessages={sideChat.historyMessages}
          modelID={sideChat.modelID}
          showModelPicker={showModelPicker}
          onModelChange={(event) => {
            setSideChatSettings((previousSideChatSettings) => ({
              ...previousSideChatSettings,
              model: event,
            }));
            const title = getModelInfo(event)?.title || event;
            toast.success(
              i18n._({
                id: "v_N3fQ" /* Side chat model set to {newModelTitle}. Future side chats will use this model. */,
                values: {
                  newModelTitle: title,
                },
              }),
            );
          }}
          onClose={() => {
            setSideChats((previousItems) =>
              previousItems.filter((previousItem) => previousItem.id !== sideChat.id),
            );
          }}
          key={sideChat.id}
        />
      ))}
      <AppDialog
        data-element-id="chat-prompt-preview-dialog"
        open={isPromptPreviewOpen}
        setOpen={setIsPromptPreviewOpen}
        title={
          selectedPrompt?.title ||
          i18n._({
            id: "mryL0B" /* Prompt Preview */,
          })
        }
        extraWide={true}
        customZ="z-[80]"
        showCloseButton={false}
      >
        <Stack mt="4" space="4">
          <Box wrapText="keepAndWrap" textSize="sm">
            {selectedPrompt?.prompt || ""}
          </Box>
          <Row justify="end" gap="2">
            <ChatPromptPreviewUseButton
              data-element-id="chat-prompt-preview-use-button"
              onClick={() => {
                setIsPromptLibraryOpen(false);
                selectPrompt(selectedPrompt);
                setIsPromptPreviewOpen(false);
              }}
            >
              <Trans id="v5uSXR" /* Use now */ />
            </ChatPromptPreviewUseButton>
            <ChatPromptPreviewCloseButton
              data-element-id="chat-prompt-preview-close-button"
              onClick={() => {
                setIsPromptPreviewOpen(false);
              }}
            >
              <Trans id="yz7wBu" /* Close */ />
            </ChatPromptPreviewCloseButton>
          </Row>
        </Stack>
      </AppDialog>
      <ChatSnapshotViewerDialog
        open={isChatSnapshotViewerDialogOpen}
        setOpen={setIsChatSnapshotViewerDialogOpen}
        chatID={chatID}
        snapshotID={snapshotID}
        onRestore={(event) => {
          onRestoreToNewChat(event);
        }}
      />
      <AppDialog
        data-element-id="chat-share-artifact-dialog"
        open={!!pluginInputRequest}
        setOpen={(open) => {
          if (!open) {
            setPluginInputRequest(null);
          }
        }}
        wide={true}
      >
        {pluginInputRequest ? (
          <ShareArtifact
            source={pluginInputRequest.source}
            inputParams={pluginInputRequest.inputParams}
            title={chatTitle}
            onOpenManageSharedLinks={
              onOpenManageSharedLinks
                ? (shareType) => {
                    setPluginInputRequest(null);
                    onOpenManageSharedLinks(shareType);
                  }
                : undefined
            }
            showManageSharedLinks={!!onOpenManageSharedLinks}
          />
        ) : null}
      </AppDialog>
      <ResponseStatsDialog
        open={!!responseInfo}
        setOpen={(open) => {
          if (!open) {
            setResponseInfo(null);
          }
        }}
        response={responseInfo}
        modelInfo={responseInfo ? getModelInfo(responseInfo.model) : undefined}
        showCostEstimation={allowToShowCostEstimation}
      />
      {viewedImage ? (
        <ImageViewerDialog {...viewedImage} onClose={() => setViewedImage(null)} />
      ) : null}
    </ChatSpaceBackgroundCard>
  );
}
