import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { LazyRenderInView } from "../ui/LazyRenderInView.tsx";
import { HistoryMessage, type HistoryMessageProps } from "./HistoryMessage.tsx";
import { hasTextContent } from "./MessageContent.tsx";
import { MessageRowFrame } from "./MessageRowFrame.tsx";
import { MultiResponseGroup } from "./MultiResponseGroup.tsx";
import { StreamingTypingIndicator, isWritingText } from "./StreamingTypingIndicator.tsx";
import type { MessageHistoryProps } from "./messageHistoryProps.ts";
import type { Message } from "../../../shared/types";

/** The message, or part of a message, that a row shows. */
export interface MessageHistoryPart {
  message: Message;
  index: number;
  renderOnly: any;
  suppressAvatar: boolean;
  streaming?: boolean;
}

interface MessageHistoryRowProps extends MessageHistoryPart {
  history: MessageHistoryProps;
  /** The reply that is being written. */
  streamingMessage: Message;
  streamingDelta: any;
  visibleRange: { start: number; end: number };
  messagesPerLoad: number;
  focusedMessageUUID: string | number;
  fontSize: string;
  contentWidth: string | number;
  showThinkingBlock: boolean;
  handleResponseSelected: HistoryMessageProps["handleResponseSelected"];
  handlePinArtifact: HistoryMessageProps["handlePinArtifact"];
}

/** One row of the conversation. Rows out of view are left empty in long chats. */
export function MessageHistoryRow({
  message,
  index,
  renderOnly,
  suppressAvatar,
  streaming = false,
  history,
  streamingMessage,
  streamingDelta,
  visibleRange,
  messagesPerLoad,
  focusedMessageUUID,
  fontSize,
  contentWidth,
  showThinkingBlock,
  handleResponseSelected,
  handlePinArtifact,
}: MessageHistoryRowProps) {
  const {
    messages,
    loading,
    editingIndex,
    highlightedMessageIndex,
    matchedResponseID,
    assistantTitle,
    renderAvatar,
    models,
    display,
    responseActions,
  } = history;
  if (index > visibleRange.end || index < visibleRange.start) return null;
  const shownMessage = streaming ? streamingMessage : message;
  const isWritingContent = streaming && renderOnly === "content";
  const isAlreadySaved =
    isWritingContent &&
    hasTextContent(shownMessage) &&
    shownMessage.content === messages.at(-1)?.content;
  const isHighlighted = index === highlightedMessageIndex;
  const isMultiResponse = shownMessage.type === "tm_multi_responses";
  const sharedMessageProps = {
    history,
    index,
    groupUUID: shownMessage.uuid,
    isMultiResponse,
    fontSize,
    contentWidth,
    showThinkingBlock,
    handleResponseSelected,
    handlePinArtifact,
  };
  const row = (
    <MessageRowFrame
      data-element-id={streaming ? "streaming-block" : undefined}
      index={index}
      messageID={shownMessage.uuid}
      isInvisible={isAlreadySaved}
      isDimmed={editingIndex > -1 && index > editingIndex}
      id={isHighlighted ? "highlighted-message" : undefined}
    >
      {isMultiResponse ? (
        <MultiResponseGroup
          searchMatchedResponseID={isHighlighted ? matchedResponseID : undefined}
          showThinkingBlock={showThinkingBlock}
          lookupPluginByCallParam={models.lookupPluginByCallParam}
          getGenerator={responseActions.getGeneratorByResponseID}
          getModelInfo={models.getModelInfo}
          availableModels={models.installedModels}
          message={shownMessage}
          onSetPrimaryResponse={responseActions.setPrimaryResponse}
          onDeleteResponseItem={responseActions.onDeleteResponseItem}
          onAddFinalizeResponseClicked={responseActions.onAddFinalizeResponseClicked}
          onAddNewResponseClicked={responseActions.onAddNewResponseClicked}
          showModelSelection={isChatFeatureEnabled("modelSettings", display.chatFeatures)}
          onResponseReplied={responseActions.onResponseReplied}
          onShowResponseInfo={responseActions.onShowResponseInfo}
          showMultiResponseInfo={display.showMultiResponseInfo}
          isLastMessageInThread={index === messages.length - 1}
          renderMessage={(part: any) => <HistoryMessage {...sharedMessageProps} {...part} />}
          renderAvatar={renderAvatar}
        />
      ) : (
        <HistoryMessage
          {...sharedMessageProps}
          message={shownMessage}
          renderOnly={renderOnly}
          suppressAvatar={suppressAvatar}
          isStreaming={streaming}
        />
      )}
      {isWritingContent && loading && isWritingText(streamingDelta as Message) ? (
        <StreamingTypingIndicator
          loading={loading}
          assistantTitle={assistantTitle}
          contentWidth={contentWidth}
        />
      ) : null}
    </MessageRowFrame>
  );
  const isShortEnoughToRenderAll =
    messages.length < 100 ||
    Math.min(visibleRange.end, messages.length) - visibleRange.start < 100 ||
    messagesPerLoad === 0;
  const isLastMessage = index >= messages.length - 1;
  return isLastMessage || isShortEnoughToRenderAll ? (
    row
  ) : (
    <LazyRenderInView
      forceRender={
        isHighlighted || shownMessage.isPinned || shownMessage.uuid === focusedMessageUUID
      }
    >
      {row}
    </LazyRenderInView>
  );
}
