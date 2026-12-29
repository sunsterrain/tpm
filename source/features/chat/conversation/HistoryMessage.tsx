import type { Agent, Message, Plugin } from "../../../shared/types";
import { ArtifactErrorBoundary } from "../../artifacts/ArtifactCardsAndSearchSources.tsx";
import { ConversationMessages } from "./blocks/ConversationMessages.tsx";
import type { MessageHistoryProps } from "./messageHistoryProps.ts";
import { isHtmlOrMarkdownToolMessage } from "./messages.ts";
import { isChatFeatureEnabled } from "../chatFeatures.ts";

interface HistoryMessageProps {
  isTmMultiResponses: boolean;
  visibleActions: string[];
  showAvatar: boolean | undefined;
  renderOnly: string;
  isStreaming: boolean;
  isActivityPart: boolean;
  suppressAvatar: boolean;
  index: number;
  message: Message;
  responseID: string | undefined;
  indexInGroup: any;
  messageCharacter: Agent;
  fontSize: string;
  handlePinArtifact: (value: string) => void;
  contentWidth: string | number;
  groupUUID: string;
  showThinkingBlock: boolean;
  handleResponseSelected: (value: { messageUUID: string; selected: boolean }) => void;
  history: MessageHistoryProps;
}

/** One message, or one part of it, as shown in the conversation. */
export function HistoryMessage({
  isTmMultiResponses,
  visibleActions,
  showAvatar,
  renderOnly,
  isStreaming,
  isActivityPart,
  suppressAvatar,
  index,
  message,
  responseID,
  indexInGroup,
  messageCharacter,
  fontSize,
  handlePinArtifact,
  contentWidth,
  groupUUID,
  showThinkingBlock,
  handleResponseSelected,
  history,
}: HistoryMessageProps) {
  const { editingIndex, renderAvatar, loading } = history;
  const { allPlugins, lookupPluginByCallParam } = history.models;
  const {
    chatFeatures,
    showPlayButton,
    audioEnabled,
    showKnowledgeBaseResults,
    showOpenInCodePen,
  } = history.display;
  const { artifactsPinned, artifactVersions, selectArtifact, onShareArtifact } = history.artifacts;
  const { selectMode, selectedMessageUUIDs, onToggleSelectMode } = history.selection;
  const {
    onDeleteMessage,
    onEditMessage,
    onPinMessage,
    onForkChat,
    onSpeechSettingClick,
    onWebSearchSourcesClick,
    onRegenerateMessage,
    onRegenerateResponseMessage,
    onSetMessageThreadIndex,
    onExcludeFromContext,
    onToolCallClick,
    getToolResultMessage,
  } = history.messageActions;
  return (
    <ArtifactErrorBoundary>
      <ConversationMessages
        onlyShowActions={isTmMultiResponses ? visibleActions : undefined}
        showAvatar={showAvatar}
        renderOnlyPart={renderOnly}
        showActions={!isStreaming && !isActivityPart && undefined}
        invisibleAvatar={suppressAvatar}
        index={index}
        isEditing={!isStreaming && index === editingIndex}
        renderAvatar={renderAvatar}
        lookupPluginByCallParam={lookupPluginByCallParam}
        functionInfo={
          message.function_call || message.role === "function"
            ? allPlugins.find(
                (plugin: Plugin) =>
                  plugin.id === message.function_call?.name || plugin.id === message.name,
              )
            : null
        }
        message={message}
        onWebSearchSourcesClick={onWebSearchSourcesClick}
        onDeleteMessage={onDeleteMessage}
        onEditMessage={onEditMessage}
        onForkChat={
          isTmMultiResponses
            ? (messageIndex: number, scrollOptions: any) =>
                onForkChat(messageIndex, {
                  ...scrollOptions,
                  responseID,
                  responseMessageIndex: indexInGroup,
                })
            : onForkChat
        }
        defaultShowAudio={
          !isStreaming &&
          !isActivityPart &&
          (showPlayButton ||
            (messageCharacter?.isEnforceSpeechSettings &&
              messageCharacter?.speechSettings?.autoSpeech))
        }
        onSpeechSettingClick={
          messageCharacter?.isEnforceSpeechSettings ? null : onSpeechSettingClick
        }
        speechSettings={messageCharacter?.speechSettings}
        audioEnabled={audioEnabled}
        fontSize={fontSize}
        onPinMessage={onPinMessage}
        isPinned={message.isPinned}
        artifactsPinned={artifactsPinned && isHtmlOrMarkdownToolMessage(message)}
        onPinArtifact={handlePinArtifact}
        onArtifactSelect={selectArtifact}
        artifactVersion={artifactVersions.get(message.uuid)}
        showPinArtifact={!isStreaming}
        onShareArtifact={onShareArtifact}
        onToolCallClick={onToolCallClick}
        getToolResultMessage={getToolResultMessage}
        contentWidth={contentWidth}
        onRegenerateMessage={
          isTmMultiResponses
            ? responseID
              ? (response) =>
                  onRegenerateResponseMessage({
                    messageUUID: groupUUID,
                    responseID,
                    responseMessageUUID: response.uuid,
                  })
              : undefined
            : onRegenerateMessage
        }
        onSetMessageThreadIndex={onSetMessageThreadIndex}
        disabled={!isStreaming && loading}
        showKnowledgeBaseResults={showKnowledgeBaseResults}
        showOpenInCodePen={showOpenInCodePen}
        showThinkingBlock={showThinkingBlock}
        showContextSummary={isChatFeatureEnabled("showContextSummary", chatFeatures)}
        changeExcludeContextStatus={onExcludeFromContext}
        selectMode={!isStreaming && selectMode}
        responseSelected={selectedMessageUUIDs.has(message.uuid)}
        onResponseSelected={handleResponseSelected}
        onToggleSelectMode={onToggleSelectMode}
      />
    </ArtifactErrorBoundary>
  );
}
