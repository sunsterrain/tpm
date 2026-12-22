import { ChatRightPanelView } from "../ChatRightPanelView.jsx";
import {
  LazyCanvas,
  LazyDocumentPreview,
  LazyArtifactsPanel,
  LazyChatFilesPanel,
} from "../../ChatPage.jsx";
export function ChatComposerChatRightPanelView({
  activePanel,
  allowToShowCostEstimation,
  artifactsGroupsMap,
  attachmentRegistry,
  callback47,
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
  matches3,
  matches4,
  matches5,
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
  value56,
}) {
  return (
    <ChatRightPanelView
      open={activePanel !== null}
      maxWidth={activePanel?.maxWidth}
    >
      {matches4 ? (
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
          onShareArtifact={matches3 ? undefined : value56}
          isExampleChat={callback47()}
        />
      ) : matches5 ? (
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
    </ChatRightPanelView>
  );
}
