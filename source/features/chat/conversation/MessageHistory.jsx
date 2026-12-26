import { ChatStartDate } from "./ChatStartDate.jsx";
import { StreamingTypingIndicator, isWritingText } from "./StreamingTypingIndicator.jsx";
import { forwardRef, memo, useMemo, useState } from "react";
import { useFontSize, useContentWidth } from "../../settings/appearancePreferences.ts";
import { useCustomNumberMessagesToLoad } from "../chatPreferences.ts";
import { hasTextContent } from "./MessageContent.jsx";
import { DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD } from "../history/chatList.ts";
import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { DEFAULT_CONTENT_WIDTH } from "../../../shared/constants/ApplicationConstants.ts";
import classNames from "classnames";
import { ChatAvatarContainer } from "./ChatAvatarContainer.jsx";
import { MultiResponseGroup } from "./MultiResponseGroup.jsx";
import { LazyRenderInView } from "../ui/LazyRenderInView.jsx";
import { LoadMoreMessagesButton } from "./LoadMoreMessagesButton.jsx";
import { useMessageScrolling } from "./useMessageScrolling.ts";
import { HistoryMessage } from "./HistoryMessage.jsx";

export const MessageHistory = memo(
  forwardRef(function MessageHistory(history, ref) {
    const {
      messages,
      loading,
      deltaMessage,
      model,
      renderAvatar,
      character,
      installedModels,
      chatScrollerRef,
      chatFeatures,
      editingIndex,
      highlightedMessageIndex,
      matchedResponseID,
      assistantTitle,
      selectMode,
      setSelectedMessageUUIDs,
      getGeneratorByResponseID,
      getModelInfo,
      findCharacterByID,
      lookupPluginByCallParam,
      onDeleteResponseItem,
      onAddFinalizeResponseClicked,
      onAddNewResponseClicked,
      onResponseReplied,
      onShowResponseInfo,
      showMultiResponseInfo,
      setPrimaryResponse,
      selectArtifact,
      setArtifactsPinned,
    } = history;

    const [fontSize] = useFontSize("small");
    const [contentWidth] = useContentWidth(DEFAULT_CONTENT_WIDTH);
    const [customNumberMessagesToLoad] = useCustomNumberMessagesToLoad(
      DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD,
    );
    const messagesPerLoad = parseInt(customNumberMessagesToLoad);
    const showThinkingBlock = isChatFeatureEnabled("showThinkingProcess", chatFeatures);
    const [visibleRange, setVisibleRange] = useState(
      messagesPerLoad
        ? {
            start: Math.max(messages.length - messagesPerLoad, 0),
            end: Infinity,
          }
        : {
            start: -1 / 0,
            end: Infinity,
          },
    );
    const [focusedMessageUUID, setFocusedMessageUUID] = useState(-1);
    const streamingDelta = loading ? deltaMessage : null;
    const lastMessage = messages.at(-1);
    const streamingMessage = {
      role: "assistant",
      model,
      ...streamingDelta,
      inlineCharacterInfo:
        streamingDelta?.inlineCharacterInfo ??
        (lastMessage?.role === "user" ? lastMessage.inlineCharacterInfo : undefined),
    };
    const visibleActions = useMemo(
      () => ["copy", "show-raw", "fork", "play", "delete", "exclude-context", "regenerate"],
      [],
    );
    const { showMoreMessages, handleResponseSelected, handlePinArtifact } = useMessageScrolling({
      chatScrollerRef,
      setVisibleRange,
      messagesPerLoad,
      messages,
      setFocusedMessageUUID,
      visibleRange,
      setSelectedMessageUUIDs,
      setArtifactsPinned,
      selectArtifact,
      ref,
    });
    const hiddenBefore = visibleRange.start;
    const hiddenAfter = messages.length - 1 - visibleRange.end;
    return (
      <>
        {messages.length ? (
          <ChatStartDate startedAt={messages[0].createdAt} contentWidth={contentWidth} />
        ) : null}
        {visibleRange.start > 0 ? (
          <LoadMoreMessagesButton
            direction="previous"
            count={hiddenBefore}
            contentWidth={contentWidth}
            onClick={() => showMoreMessages("previous")}
            key={visibleRange.start}
          />
        ) : null}
        <ChatAvatarContainer
          showThinkingBlock={showThinkingBlock}
          messages={messages}
          loading={loading}
          deltaMessage={deltaMessage}
          expandAllActivityGroups={selectMode}
          visibleRange={visibleRange}
          renderAvatar={
            selectMode
              ? null
              : (avatarCharacter) => renderAvatar(avatarCharacter || streamingMessage)
          }
          contentWidth={contentWidth}
          activityGroupClassName="-mx-2"
          lookupPluginByCallParam={lookupPluginByCallParam}
          renderMessage={({ message, index, renderOnly, suppressAvatar, streaming = false }) => {
            const shownMessage = streaming ? streamingMessage : message;
            const isAlreadySaved =
              streaming &&
              renderOnly === "content" &&
              hasTextContent(shownMessage) &&
              shownMessage.content === lastMessage?.content;
            if (index > visibleRange.end || index < visibleRange.start) return null;
            const isLastMessageInThread = index === messages.length - 1;
            const isTmMultiResponses = shownMessage.type === "tm_multi_responses";
            const groupUUID = shownMessage.uuid;
            const renderMessage = ({
              message,
              indexInGroup,
              renderOnly,
              showAvatar,
              suppressAvatar,
              isStreaming,
              responseID,
            }) => {
              const messageCharacter =
                (message.inlineCharacterInfo
                  ? findCharacterByID(message.inlineCharacterInfo?.id)
                  : null) || character;
              const isActivityPart = ["thinking", "provider-tools"].includes(renderOnly);
              return (
                <HistoryMessage
                  isTmMultiResponses={isTmMultiResponses}
                  visibleActions={visibleActions}
                  showAvatar={showAvatar}
                  renderOnly={renderOnly}
                  isStreaming={isStreaming}
                  isActivityPart={isActivityPart}
                  suppressAvatar={suppressAvatar}
                  index={index}
                  message={message}
                  responseID={responseID}
                  indexInGroup={indexInGroup}
                  messageCharacter={messageCharacter}
                  fontSize={fontSize}
                  handlePinArtifact={handlePinArtifact}
                  contentWidth={contentWidth}
                  groupUUID={groupUUID}
                  showThinkingBlock={showThinkingBlock}
                  handleResponseSelected={handleResponseSelected}
                  history={history}
                />
              );
            };
            const renderMessageRow = () => {
              return (
                <div
                  data-element-id={streaming ? "streaming-block" : undefined}
                  className={classNames(
                    "-mx-2 rounded-lg",
                    isAlreadySaved ? "opacity-0" : "",
                    editingIndex > -1 && index > editingIndex ? "opacity-50" : "",
                    `message-index-${index}`,
                    `message-id-${shownMessage.uuid}`,
                  )}
                  id={index === highlightedMessageIndex ? "highlighted-message" : undefined}
                >
                  {isTmMultiResponses ? (
                    <MultiResponseGroup
                      searchMatchedResponseID={
                        index === highlightedMessageIndex ? matchedResponseID : undefined
                      }
                      showThinkingBlock={showThinkingBlock}
                      lookupPluginByCallParam={lookupPluginByCallParam}
                      getGenerator={getGeneratorByResponseID}
                      getModelInfo={getModelInfo}
                      availableModels={installedModels}
                      message={shownMessage}
                      onSetPrimaryResponse={setPrimaryResponse}
                      onDeleteResponseItem={onDeleteResponseItem}
                      onAddFinalizeResponseClicked={onAddFinalizeResponseClicked}
                      onAddNewResponseClicked={onAddNewResponseClicked}
                      showModelSelection={isChatFeatureEnabled("modelSettings", chatFeatures)}
                      onResponseReplied={onResponseReplied}
                      onShowResponseInfo={onShowResponseInfo}
                      showMultiResponseInfo={showMultiResponseInfo}
                      isLastMessageInThread={isLastMessageInThread}
                      renderMessage={renderMessage}
                      renderAvatar={renderAvatar}
                    />
                  ) : (
                    renderMessage({
                      message: shownMessage,
                      renderOnly,
                      suppressAvatar,
                      isStreaming: streaming,
                    })
                  )}
                  {streaming &&
                  renderOnly === "content" &&
                  loading &&
                  isWritingText(streamingDelta) ? (
                    <StreamingTypingIndicator
                      loading={loading}
                      assistantTitle={assistantTitle}
                      contentWidth={contentWidth}
                    />
                  ) : null}
                </div>
              );
            };
            const isShortEnoughToRenderAll =
              messages.length < 100 ||
              Math.min(visibleRange.end, messages.length) - visibleRange.start < 100 ||
              messagesPerLoad === 0;
            const isLastMessage = index >= messages.length - 1;
            return isLastMessage || isShortEnoughToRenderAll ? (
              renderMessageRow()
            ) : (
              <LazyRenderInView
                forceRender={
                  index === highlightedMessageIndex ||
                  shownMessage.isPinned ||
                  shownMessage.uuid === focusedMessageUUID
                }
                key={index}
              >
                {renderMessageRow()}
              </LazyRenderInView>
            );
          }}
        />
        {visibleRange.end < messages.length - 1 ? (
          <LoadMoreMessagesButton
            direction="next"
            count={hiddenAfter}
            contentWidth={contentWidth}
            onClick={() => showMoreMessages("next")}
            key={visibleRange.end}
          />
        ) : null}
      </>
    );
  }),
);
