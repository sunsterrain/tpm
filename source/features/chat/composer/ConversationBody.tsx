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

import { MessageHistory } from "../conversation/MessageHistory.tsx";

import { Stack } from "../../../shared/ui/Stack.tsx";
import { ChatSpaceMiddlePartSection } from "./ConversationBodyElements.tsx";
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
    modelInfo,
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

  return (
    <ChatSpaceMiddlePartSection
      ref={chatMessagesScrollerRef}
      data-element-id="chat-space-middle-part"
    >
      <Stack padding="4" position="relative" className="dynamic-chat-content-container">
        <ConversationIntro />
        {messages.length === 0 && getWelcomeMessages().length
          ? getWelcomeMessages().map((welcomeMessage, index: number) => (
              <AgentWelcomeMessage
                key={"prefillMessage-" + welcomeMessage.type + "-" + index}
                welcomeMessage={welcomeMessage}
                index={index}
                renderAvatar={renderAvatar}
                modelInfo={modelInfo}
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
          model={fallbackModel}
          modelInfo={modelInfo}
          renderAvatar={renderAvatar}
          character={fallbackCharacter}
          allPlugins={allPlugins}
          installedModels={installedModels}
          chatScrollerRef={chatMessagesScrollerRef}
          chatFeatures={chatFeatures}
          editingIndex={editingIndex}
          highlightedMessageIndex={highlightedMessageIndex}
          matchedResponseID={searchTarget?.matchedResponseID}
          showPlayButton={showPlayButton}
          audioEnabled={isTextToSpeechEnabled}
          artifactsPinned={pinArtifacts}
          artifactVersions={artifactVersions}
          showKnowledgeBaseResults={showKnowledgeBaseResults}
          showOpenInCodePen={showOpenInCodePen}
          assistantTitle={assistantTitle}
          selectMode={selectMode}
          selectedMessageUUIDs={selectedMessageUUIDs}
          setSelectedMessageUUIDs={setSelectedMessageUUIDs}
          onToggleSelectMode={canSelectMessages ? toggleSelectMode : undefined}
          getGeneratorByResponseID={getActiveGenerator}
          getModelInfo={getModelInfo}
          findCharacterByID={findCharacterByID}
          lookupPluginByCallParam={lookupPluginByCallParam}
          onDeleteMessage={deleteMessage}
          onEditMessage={startEditingMessage}
          onPinMessage={togglePinnedMessage}
          onDeleteResponseItem={removeResponseItem}
          onAddFinalizeResponseClicked={combineResponses}
          onAddNewResponseClicked={addModelResponse}
          onResponseReplied={replyToResponse}
          onWebSearchSourcesClick={handleWebSearchSourcesClick}
          onForkChat={forkChat}
          onSpeechSettingClick={onSpeechSettingClick}
          onRegenerateMessage={regenerateMessage}
          onRegenerateResponseMessage={regenerateResponseReply}
          onSetMessageThreadIndex={setMessageThreadIndex}
          onExcludeFromContext={excludeFromContext}
          onToolCallClick={openToolCall}
          getToolResultMessage={getToolResultMessage}
          onShowResponseInfo={showResponseInfo}
          showMultiResponseInfo={canShowMultiResponseInfo}
          setPrimaryResponse={choosePrimaryResponse}
          selectArtifact={selectArtifact}
          setArtifactsPinned={setPinArtifacts}
          onShareArtifact={isAnonymousUser ? undefined : shareArtifact}
        />
      </Stack>
      <Stack
        ref={composerContainerRef}
        className="post-message-content"
        position="relative"
        mx="auto"
        style={{
          maxWidth: contentWidth,
        }}
      >
        <ConversationNotices />
      </Stack>
      <div
        data-element-id="scroll-padding"
        style={{
          paddingBottom: lastMessageMinHeight || "100vh",
        }}
      />
    </ChatSpaceMiddlePartSection>
  );
}
