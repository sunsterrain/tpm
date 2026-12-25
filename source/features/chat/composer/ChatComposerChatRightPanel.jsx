import { ChatRightPanel } from "../conversation/ChatRightPanel.jsx";
import {
  LazyCanvas,
  LazyDocumentPreview,
  LazyArtifactsPanel,
  LazyChatFilesPanel,
} from "../ChatPage.jsx";

export function ChatComposerChatRightPanel({
  activePanel,
  allowToShowCostEstimation,
  artifactsGroupsMap,
  attachmentRegistry,
  checkIsExampleChat,
  chatController,
  chatID,
  chatTitle,
  closePanel,
  content,
  currentFolder,
  edittingIndex,
  estimatedCost,
  handleClose,
  handleGetAIResponse,
  handleMessageContentUpdate,
  handleMessageSelected,
  handleRegenerateTitleClicked,
  handleViewSnapshot,
  isTemporaryChat,
  isAnonymousUser,
  isDraftEditorOpen,
  isChatInfoOpen,
  maxLength,
  messages,
  modelInfo,
  modelParameters,
  onRequestCloudLogin,
  selectArtifact,
  selectedArtifact,
  selectedMultimodelIDs,
  setPinArtifacts,
  toolInfoLookup,
  shareArtifact,
}) {
  return (
    <ChatRightPanel
      open={activePanel !== null}
      maxWidth={activePanel?.maxWidth}
    >
      {isDraftEditorOpen ? (
        <LazyCanvas
          value={content}
          maxLength={maxLength}
          onMessageContentUpdate={handleMessageContentUpdate}
          onGetAIResponse={handleGetAIResponse}
          onClose={handleClose}
          key={`draft-${chatID}-${edittingIndex}`}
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
