import {
  useWorkspaceOptions,
  useChatPageActions,
  useChatSession,
  useComposerModel,
  useComposerDraft,
  useMessageActions,
  useMessageSelection,
  useChatPanels,
} from "./context/composerContexts.ts";

import { useStableObject } from "../../../shared/hooks/useStableObject.ts";
import { MessageHistory } from "../conversation/MessageHistory.tsx";

import { AgentWelcomeMessage } from "./AgentWelcomeMessage.tsx";
import { ConversationIntro } from "./ConversationIntro.tsx";
import { ConversationNotices } from "./ConversationNotices.tsx";

export function ConversationBody() {
  const {
    allPlugins,
    chatFeatures,
    isAnonymousUser,
    installedModels,
    canShowMultiResponseInfo,
    showOpenInCodePen,
    showPlayButton,
    showKnowledgeBaseResults,
    isTextToSpeechEnabled,
    fontSize,
    contentWidth,
  } = useWorkspaceOptions();
  const { onSpeechSettingClick } = useChatPageActions();
  const {
    messages,
    deltaMessage,
    loading,
    searchTarget,
    highlightedMessageIndex,
    lastMessageMinHeight,
    messageHistoryRef,
    chatMessagesScrollerRef,
    composerContainerRef,
  } = useChatSession();
  const {
    assistantTitle,
    fallbackCharacter,
    findCharacterByID,
    fallbackModel,
    getModelInfo,
    lookupPluginByCallParam,
  } = useComposerModel();
  const { editingIndex } = useComposerDraft();
  const {
    startEditingMessage,
    togglePinnedMessage,
    deleteMessage,
    regenerateMessage,
    excludeFromContext,
    setMessageThreadIndex,
    openToolCall,
    showResponseInfo,
    getWelcomeMessages,
    getToolResultMessage,
    handleWebSearchSourcesClick,
    renderAvatar,
    choosePrimaryResponse,
    combineResponses,
    addModelResponse,
    replyToResponse,
    regenerateResponseReply,
    removeResponseItem,
    getActiveGenerator,
    forkChat,
    shareArtifact,
  } = useMessageActions();
  const {
    selectMode,
    canSelectMessages,
    toggleSelectMode,
    selectedMessageUUIDs,
    setSelectedMessageUUIDs,
  } = useMessageSelection();
  const { artifactVersions, selectArtifact, pinArtifacts, setPinArtifacts } = useChatPanels();

  const historyModels = useStableObject({
    model: fallbackModel,
    character: fallbackCharacter,
    allPlugins,
    installedModels,
    getModelInfo,
    findCharacterByID,
    lookupPluginByCallParam,
  });
  const historyDisplay = useStableObject({
    chatFeatures,
    showPlayButton,
    audioEnabled: isTextToSpeechEnabled,
    showKnowledgeBaseResults,
    showOpenInCodePen,
    showMultiResponseInfo: canShowMultiResponseInfo,
  });
  const historyArtifacts = useStableObject({
    artifactsPinned: pinArtifacts,
    setArtifactsPinned: setPinArtifacts,
    artifactVersions,
    selectArtifact,
    onShareArtifact: isAnonymousUser ? undefined : shareArtifact,
  });
  const historySelection = useStableObject({
    selectMode,
    selectedMessageUUIDs,
    setSelectedMessageUUIDs,
    onToggleSelectMode: canSelectMessages ? toggleSelectMode : undefined,
  });
  const historyMessageActions = useStableObject({
    onDeleteMessage: deleteMessage,
    onEditMessage: startEditingMessage,
    onPinMessage: togglePinnedMessage,
    onForkChat: forkChat,
    onSpeechSettingClick,
    onWebSearchSourcesClick: handleWebSearchSourcesClick,
    onRegenerateMessage: regenerateMessage,
    onRegenerateResponseMessage: regenerateResponseReply,
    onSetMessageThreadIndex: setMessageThreadIndex,
    onExcludeFromContext: excludeFromContext,
    onToolCallClick: openToolCall,
    getToolResultMessage,
  });
  const historyResponseActions = useStableObject({
    getGeneratorByResponseID: getActiveGenerator,
    onDeleteResponseItem: removeResponseItem,
    onAddFinalizeResponseClicked: combineResponses,
    onAddNewResponseClicked: addModelResponse,
    onResponseReplied: replyToResponse,
    onShowResponseInfo: showResponseInfo,
    setPrimaryResponse: choosePrimaryResponse,
  });

  return (
    <div
      className="flex-grow overflow-y-auto overflow-x-hidden w-full min-h-0 custom-scrollbar"
      ref={chatMessagesScrollerRef}
      data-element-id="chat-space-middle-part"
    >
      <div className="p-4 relative dynamic-chat-content-container">
        <ConversationIntro />
        {messages.length === 0 && getWelcomeMessages().length
          ? getWelcomeMessages().map((welcomeMessage, index: number) => (
              <AgentWelcomeMessage
                key={"prefillMessage-" + welcomeMessage.type + "-" + index}
                welcomeMessage={welcomeMessage}
                index={index}
                renderAvatar={renderAvatar}
                fallbackModel={fallbackModel}
                handleWebSearchSourcesClick={handleWebSearchSourcesClick}
                isTextToSpeechEnabled={isTextToSpeechEnabled}
                fontSize={fontSize}
                contentWidth={contentWidth}
                showOpenInCodePen={showOpenInCodePen}
              />
            ))
          : null}
        <MessageHistory
          ref={messageHistoryRef}
          messages={messages}
          loading={loading}
          deltaMessage={deltaMessage}
          renderAvatar={renderAvatar}
          assistantTitle={assistantTitle}
          editingIndex={editingIndex}
          highlightedMessageIndex={highlightedMessageIndex}
          matchedResponseID={searchTarget?.matchedResponseID}
          chatScrollerRef={chatMessagesScrollerRef}
          models={historyModels}
          display={historyDisplay}
          artifacts={historyArtifacts}
          selection={historySelection}
          messageActions={historyMessageActions}
          responseActions={historyResponseActions}
        />
      </div>
      <div
        ref={composerContainerRef}
        className="post-message-content relative mx-auto"
        style={{
          maxWidth: contentWidth,
        }}
      >
        <ConversationNotices />
      </div>
      <div
        data-element-id="scroll-padding"
        style={{
          paddingBottom: lastMessageMinHeight || "100vh",
        }}
      />
    </div>
  );
}
