import type { Message } from "../../../shared/types";
import { ArtifactErrorBoundary } from "../../artifacts/ArtifactCardsAndSearchSources.tsx";
import { ChatMessage } from "./blocks/ChatMessage.tsx";
import { findCalledPlugin } from "./findCalledPlugin.ts";
import type { MessageHistoryProps } from "./messageHistoryProps.ts";
import { isHtmlOrMarkdownToolMessage } from "./messages.ts";
import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { useStableObject } from "../../../shared/hooks/useStableObject.ts";

const MULTI_RESPONSE_ACTIONS = [
  "copy",
  "show-raw",
  "fork",
  "play",
  "delete",
  "exclude-context",
  "regenerate",
];

export interface HistoryMessageProps {
  history: MessageHistoryProps;
  message: Message;
  index: number;
  /** The message in the chat that this one belongs to. */
  groupUUID: string;
  isMultiResponse: boolean;
  responseID?: string;
  indexInGroup?: any;
  renderOnly: string;
  isStreaming: boolean;
  showAvatar?: boolean;
  suppressAvatar: boolean;
  fontSize: string;
  contentWidth: string | number;
  showThinkingBlock: boolean;
  handlePinArtifact: (value: string) => void;
  handleResponseSelected: (value: { messageUUID: string; selected: boolean }) => void;
}

/** One message, or one part of it, as shown in the conversation. */
export function HistoryMessage({
  history,
  message,
  index,
  groupUUID,
  isMultiResponse,
  responseID,
  indexInGroup,
  renderOnly,
  isStreaming,
  showAvatar,
  suppressAvatar,
  fontSize,
  contentWidth,
  showThinkingBlock,
  handlePinArtifact,
  handleResponseSelected,
}: HistoryMessageProps) {
  const { editingIndex, renderAvatar, loading } = history;
  const { allPlugins, character, findCharacterByID, lookupPluginByCallParam } = history.models;
  const messageCharacter =
    (message.inlineCharacterInfo ? findCharacterByID(message.inlineCharacterInfo.id) : null) ||
    character;
  const isActivityPart = ["thinking", "provider-tools"].includes(renderOnly);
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
  const isFinished = !isStreaming && !isActivityPart;
  const appearance = useStableObject({
    fontSize,
    contentWidth,
    showAvatar,
    invisibleAvatar: suppressAvatar,
    renderAvatar,
    showOpenInCodePen,
    showThinkingBlock,
    showContextSummary: isChatFeatureEnabled("showContextSummary", chatFeatures),
  });
  const speech = useStableObject({
    audioEnabled,
    defaultShowAudio:
      isFinished &&
      (showPlayButton ||
        (messageCharacter?.isEnforceSpeechSettings &&
          messageCharacter?.speechSettings?.autoSpeech)),
    speechSettings: messageCharacter?.speechSettings,
    onSpeechSettingClick: messageCharacter?.isEnforceSpeechSettings ? null : onSpeechSettingClick,
  });
  const messageArtifacts = useStableObject({
    artifactsPinned: artifactsPinned && isHtmlOrMarkdownToolMessage(message),
    artifactVersion: artifactVersions.get(message.uuid),
    showPinArtifact: !isStreaming,
    onArtifactSelect: selectArtifact,
    onPinArtifact: handlePinArtifact,
    onShareArtifact,
  });
  const tools = useStableObject({
    functionInfo: findCalledPlugin(allPlugins, message),
    lookupPluginByCallParam,
    getToolResultMessage,
    showKnowledgeBaseResults,
    onToolCallClick,
    onWebSearchSourcesClick,
  });
  const messageSelection = useStableObject({
    selectMode: !isStreaming && selectMode,
    responseSelected: selectedMessageUUIDs.has(message.uuid),
    onResponseSelected: handleResponseSelected,
    onToggleSelectMode,
  });
  const forkFromResponse = (messageIndex: number, scrollOptions: any) =>
    onForkChat(messageIndex, {
      ...scrollOptions,
      responseID,
      responseMessageIndex: indexInGroup,
    });
  const regenerateResponse = responseID
    ? (response: Message) =>
        onRegenerateResponseMessage({
          messageUUID: groupUUID,
          responseID,
          responseMessageUUID: response.uuid,
        })
    : undefined;
  const actions = useStableObject({
    onlyShowActions: isMultiResponse ? MULTI_RESPONSE_ACTIONS : undefined,
    onDeleteMessage,
    onEditMessage,
    onForkChat: isMultiResponse ? forkFromResponse : onForkChat,
    onPinMessage,
    onRegenerateMessage: isMultiResponse ? regenerateResponse : onRegenerateMessage,
    changeExcludeContextStatus: onExcludeFromContext,
    onSetMessageThreadIndex,
  });
  return (
    <ArtifactErrorBoundary>
      <ChatMessage
        message={message}
        index={index}
        renderOnlyPart={renderOnly}
        showActions={isFinished}
        isEditing={!isStreaming && index === editingIndex}
        isPinned={message.isPinned}
        disabled={!isStreaming && loading}
        appearance={appearance}
        speech={speech}
        artifacts={messageArtifacts}
        tools={tools}
        selection={messageSelection}
        actions={actions}
      />
    </ArtifactErrorBoundary>
  );
}
