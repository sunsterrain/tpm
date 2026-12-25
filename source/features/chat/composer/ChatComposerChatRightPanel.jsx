import dynamic from "next/dynamic";
import { DynamicImportReloadButton } from "../../workspace/DynamicImportReloadButton.jsx";
import {
  useWorkspaceOptions,
  useChatPageActions,
  useChatSession,
  useComposerModel,
  useComposerDraft,
  useMessageActions,
  useChatHeaderActions,
  useChatPanels,
} from "./context/composerContexts.js";
import { ChatRightPanel } from "../conversation/ChatRightPanel.jsx";

const LazyCanvas = dynamic(
  () => import("../../canvas/Canvas.jsx").then((module) => module.CanvasApi),
  {
    loading: DynamicImportReloadButton,
  },
);

const LazyDocumentPreview = dynamic(
  () => import("../../attachments/DocumentPreview.jsx").then((module) => module.DocumentPreviewApi),
  {
    loading: DynamicImportReloadButton,
  },
);

const LazyArtifactsPanel = dynamic(
  () => import("../../artifacts/ArtifactsPanel.jsx").then((module) => module.ArtifactsPanelApi),
  {
    loading: DynamicImportReloadButton,
  },
);

const LazyChatFilesPanel = dynamic(
  () => import("../conversation/ChatFilesPanel.jsx").then((module) => module.ChatFilesPanelApi),
  {
    loading: DynamicImportReloadButton,
  },
);

export function ChatComposerChatRightPanel() {
  const { allowToShowCostEstimation, isAnonymousUser } = useWorkspaceOptions();
  const { onRequestCloudLogin } = useChatPageActions();
  const {
    chatID,
    chatController,
    chatTitle,
    currentFolder,
    messages,
    isTemporaryChat,
    estimatedCost,
    checkIsExampleChat,
  } = useChatSession();
  const { modelInfo, modelParameters, selectedMultimodelIDs, toolInfoLookup } = useComposerModel();
  const { draftContent, handleMessageContentUpdate, editingIndex, attachmentRegistry, maxLength } =
    useComposerDraft();
  const { getCanvasResponse, shareArtifact } = useMessageActions();
  const { handleRegenerateTitleClicked } = useChatHeaderActions();
  const {
    activePanel,
    closePanel,
    closePanelAndFocus,
    isDraftEditorOpen,
    isChatInfoOpen,
    handleMessageSelected,
    handleViewSnapshot,
    artifactsGroupsMap,
    selectArtifact,
    selectedArtifact,
    setPinArtifacts,
  } = useChatPanels();

  return (
    <ChatRightPanel open={activePanel !== null} maxWidth={activePanel?.maxWidth}>
      {isDraftEditorOpen ? (
        <LazyCanvas
          value={draftContent}
          maxLength={maxLength}
          onMessageContentUpdate={handleMessageContentUpdate}
          onGetAIResponse={getCanvasResponse}
          onClose={closePanelAndFocus}
          key={`draft-${chatID}-${editingIndex}`}
        />
      ) : activePanel?.type === "attachment" ? (
        <LazyDocumentPreview
          attachment={activePanel.attachment}
          onClose={closePanel}
          key={activePanel.attachment.id}
        />
      ) : selectedArtifact ? (
        <LazyArtifactsPanel
          onClose={closePanel}
          toolInfoLookup={toolInfoLookup}
          selectedArtifact={selectedArtifact}
          artifactsGroupsMap={artifactsGroupsMap}
          selectArtifact={selectArtifact}
          onUnpinArtifacts={() => {
            setPinArtifacts(false);
            closePanel();
          }}
          onShareArtifact={isAnonymousUser ? undefined : shareArtifact}
          isExampleChat={checkIsExampleChat()}
        />
      ) : isChatInfoOpen ? (
        <LazyChatFilesPanel
          chatID={chatID}
          modelInfo={modelInfo}
          messages={messages}
          estimatedCost={estimatedCost}
          promptCachingEnabled={modelParameters.promptCachingEnabled}
          chatTitle={chatTitle}
          attachmentRegistry={attachmentRegistry}
          onDeleteAttachment={chatController.deleteAttachment}
          selectedMultimodelIDs={selectedMultimodelIDs}
          isTemporaryChat={isTemporaryChat}
          onRegenerateTitleClicked={handleRegenerateTitleClicked}
          currentFolder={currentFolder}
          showCostEstimation={allowToShowCostEstimation}
          onMessageSelected={handleMessageSelected}
          onRequestCloudLogin={onRequestCloudLogin}
          onViewSnapshot={handleViewSnapshot}
          onClose={closePanel}
          key={chatID}
        />
      ) : null}
    </ChatRightPanel>
  );
}
