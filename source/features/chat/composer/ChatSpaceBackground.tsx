import type { ComponentProps } from "react";

import { AppDialog } from "../../../shared/ui/Dialog.tsx";
import { Trans } from "@lingui/react";
import { PinnedMessages } from "./PinnedMessages.tsx";
import { ViewedAgentDialog } from "./ViewedAgentDialog.tsx";
import { ChatOutputSettingsDialog } from "./ChatOutputSettingsDialog.tsx";
import { ToolCallDetails } from "../conversation/ToolCallDetails.tsx";
import { SelectedTextActions } from "./SelectedTextActions.tsx";
import { SideChatList } from "./SideChatList.tsx";
import { PromptPreviewDialog } from "./PromptPreviewDialog.tsx";
import { ShareArtifactDialog } from "./ShareArtifactDialog.tsx";
import { ResponseStatsDialog } from "../conversation/ResponseStatsDialog.tsx";
import {
  useWorkspaceOptions,
  useChatPageActions,
  useChatSession,
  useComposerModel,
  useComposerDraft,
  useChatPanels,
  useMessageActions,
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

/** What a plugin was asked and what it answered. */
function ToolCallDialog() {
  const { lookupPluginByCallParam } = useComposerModel();
  const { getToolResultMessage } = useMessageActions();
  const { openedToolCall, setOpenedToolCall } = useChatPanels();
  return (
    <AppDialog
      data-element-id="chat-tool-call-detail-dialog"
      open={openedToolCall}
      setOpen={setOpenedToolCall}
      size="xl"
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
  );
}

/** Tokens, cost and speed of one answer. */
function ChatResponseStatsDialog() {
  const { allowToShowCostEstimation } = useWorkspaceOptions();
  const { getModelInfo } = useComposerModel();
  const { responseInfo, setResponseInfo } = useChatPanels();
  return (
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
  );
}

/** The pinned messages of the chat. */
function PinnedMessagesDialog() {
  const { messages } = useChatSession();
  const { dialogs } = useChatPanels();
  return (
    <AppDialog
      data-element-id="chat-pinned-messages-dialog"
      open={dialogs.pinnedMessages.isOpen}
      setOpen={dialogs.pinnedMessages.setOpen}
      size="lg"
    >
      <h3 className="text-lg font-semibold text-center">
        <Trans id="Pinned Messages" />
      </h3>
      <PinnedMessages />
    </AppDialog>
  );
}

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
        <div className="fixed px-10 z-50 max-w-full bottom-40 sm:end-20 sm:max-w-[300px]">
          <InputQueue inputQueue={inputQueue} />
        </div>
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

function ChatSpaceBackgroundCard(props: ComponentProps<"div">) {
  return (
    <div
      className="@container resize-container relative flex h-full min-h-0 flex-1 dark:bg-[--main-dark-color]"
      {...props}
    />
  );
}
