import { PinnedMessagesDialog } from "./PinnedMessagesDialog.jsx";
import { ViewedAgentDialog } from "./ViewedAgentDialog.jsx";
import { ChatOutputSettingsDialog } from "./ChatOutputSettingsDialog.jsx";
import { ToolCallDialog } from "./ToolCallDialog.jsx";
import { SelectedTextActions } from "./SelectedTextActions.jsx";
import { SideChatList } from "./SideChatList.jsx";
import { PromptPreviewDialog } from "./PromptPreviewDialog.jsx";
import { ShareArtifactDialog } from "./ShareArtifactDialog.jsx";
import { ChatResponseStatsDialog } from "./ChatResponseStatsDialog.jsx";
import {
  useWorkspaceOptions,
  useChatPageActions,
  useChatSession,
  useComposerModel,
  useComposerDraft,
  useChatPanels,
} from "./context/composerContexts.js";
import { isChatFeatureEnabled } from "../chatFeatures.js";
import { ModelSettingsDialog } from "../../models/ModelSettingsDialog.jsx";
import { WebSearchSourcesDialog } from "../conversation/WebSearchSourcesDialog.jsx";
import { InputQueue } from "./InputQueue.jsx";
import { ChatLimitsDialog } from "./ChatLimitsDialog.jsx";
import { ChatSnapshotViewerDialog } from "../history/ChatSnapshotViewerDialog.jsx";
import { ImageViewerDialog } from "../../attachments/AttachmentAndImageViewer.jsx";
import { ChatComposerChatRightPanel } from "./ChatComposerChatRightPanel.jsx";
import { ChatConversationColumn } from "./ChatConversationColumn.jsx";
import { ChatModelInfoDialog } from "./ChatModelInfoDialog.jsx";
import { ChatSpaceBackgroundCard, InputQueueDock } from "./ChatSpaceBackgroundElements.jsx";

export function ChatSpaceBackground() {
  const { allowChangeModel, allowCustomModel, chatFeatures, orgModelSettings, systemModels } =
    useWorkspaceOptions();
  const { onRestoreToNewChat } = useChatPageActions();
  const { chatID, isStreaming, setIsStreaming, activeSystemMessage, setActiveSystemMessage } =
    useChatSession();
  const {
    fallbackCharacter,
    modelInfo,
    fallbackModel,
    modelParameters,
    setModelParameters,
    selectedMultimodelIDs,
    pluginsInUse,
  } = useComposerModel();
  const { inputQueue } = useComposerDraft();
  const {
    viewedImage,
    setViewedImage,
    snapshotID,
    dialogs,
    modelSettings,
    webSearchSources,
    setWebSearchSources,
  } = useChatPanels();

  return (
    <ChatSpaceBackgroundCard data-element-id="chat-space-background">
      <ChatConversationColumn />
      <ChatComposerChatRightPanel />
      {isChatFeatureEnabled("modelSettings", chatFeatures) && (
        <ModelSettingsDialog
          showSystemMessage={isChatFeatureEnabled("systemMessage", chatFeatures)}
          systemMessage={activeSystemMessage}
          setSystemMessage={setActiveSystemMessage}
          open={modelSettings.isOpen}
          setOpen={modelSettings.setOpen}
          modelInfo={modelInfo}
          setModel={modelSettings.changeModel}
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
      <PinnedMessagesDialog />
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
      <ViewedAgentDialog />
      <ChatModelInfoDialog />
      {isChatFeatureEnabled("showUsageLimitsMessage", chatFeatures) && (
        <ChatLimitsDialog
          open={dialogs.chatLimits.isOpen}
          setOpen={dialogs.chatLimits.setOpen}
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
      <ChatOutputSettingsDialog />
      <ToolCallDialog />
      <SelectedTextActions />
      <SideChatList />
      <PromptPreviewDialog />
      <ChatSnapshotViewerDialog
        open={dialogs.chatSnapshot.isOpen}
        setOpen={dialogs.chatSnapshot.setOpen}
        chatID={chatID}
        snapshotID={snapshotID}
        onRestore={(snapshot) => {
          onRestoreToNewChat(snapshot);
        }}
      />
      <ShareArtifactDialog />
      <ChatResponseStatsDialog />
      {viewedImage ? (
        <ImageViewerDialog {...viewedImage} onClose={() => setViewedImage(null)} />
      ) : null}
    </ChatSpaceBackgroundCard>
  );
}
