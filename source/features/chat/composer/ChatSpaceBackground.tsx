import { PinnedMessagesDialog } from "./PinnedMessagesDialog.tsx";
import { ViewedAgentDialog } from "./ViewedAgentDialog.tsx";
import { ChatOutputSettingsDialog } from "./ChatOutputSettingsDialog.tsx";
import { ToolCallDialog } from "./ToolCallDialog.tsx";
import { SelectedTextActions } from "./SelectedTextActions.tsx";
import { SideChatList } from "./SideChatList.tsx";
import { PromptPreviewDialog } from "./PromptPreviewDialog.tsx";
import { ShareArtifactDialog } from "./ShareArtifactDialog.tsx";
import { ChatResponseStatsDialog } from "./ChatResponseStatsDialog.tsx";
import {
  useWorkspaceOptions,
  useChatPageActions,
  useChatSession,
  useComposerModel,
  useComposerDraft,
  useChatPanels,
} from "./context/composerContexts.ts";
import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { ModelSettingsDialog } from "../../models/ModelSettingsDialog.tsx";
import { WebSearchSourcesDialog } from "../conversation/WebSearchSourcesDialog.tsx";
import { InputQueue } from "./InputQueue.tsx";
import { ChatLimitsDialog } from "./ChatLimitsDialog.tsx";
import { ChatSnapshotViewerDialog } from "../history/ChatSnapshotViewerDialog.tsx";
import { ImageViewerDialog } from "../../attachments/AttachmentAndImageViewer.tsx";
import { ChatComposerChatRightPanel } from "./ChatComposerChatRightPanel.tsx";
import { ChatConversationColumn } from "./ChatConversationColumn.tsx";
import { ChatModelInfoDialog } from "./ChatModelInfoDialog.tsx";
import { ChatSpaceBackgroundCard, InputQueueDock } from "./ChatSpaceBackgroundElements.tsx";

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
          setWebSearchSources((previousRecord: any) => ({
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
          pluginUUIDs={pluginsInUse?.map((item: any) => item.uuid)}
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
