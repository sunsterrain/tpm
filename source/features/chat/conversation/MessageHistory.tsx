import { type Ref, forwardRef, memo, useMemo, useState } from "react";
import { MessageRowFrame } from "./MessageRowFrame.tsx";
import { ChatStartDate } from "./ChatStartDate.tsx";
import { StreamingTypingIndicator, isWritingText } from "./StreamingTypingIndicator.tsx";
import { useFontSize, useContentWidth } from "../../settings/appearancePreferences.ts";
import { useCustomNumberMessagesToLoad } from "../chatPreferences.ts";
import { hasTextContent } from "./MessageContent.tsx";
import { DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD } from "../history/chatList.ts";
import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { DEFAULT_CONTENT_WIDTH } from "../../../shared/constants/ApplicationConstants.ts";
import { ChatAvatarContainer } from "./ChatAvatarContainer.tsx";
import { MultiResponseGroup } from "./MultiResponseGroup.tsx";
import { LazyRenderInView } from "../ui/LazyRenderInView.tsx";
import { LoadMoreMessagesButton } from "./LoadMoreMessagesButton.tsx";
import { useMessageScrolling } from "./useMessageScrolling.ts";
import { HistoryMessage } from "./HistoryMessage.tsx";
import type { MessageHistoryProps } from "./messageHistoryProps.ts";
import type { Message } from "../../../shared/types";

interface LocalInput {
  message: Message;
  index: number;
  renderOnly: any;
  suppressAvatar: boolean;
  streaming?: boolean;
}

interface RenderMessageInput {
  message: Message;
  indexInGroup?: any;
  renderOnly: string;
  showAvatar?: boolean;
  suppressAvatar: boolean;
  isStreaming: boolean;
  responseID?: string;
}

export const MessageHistory = memo(
  forwardRef(function MessageHistory(history: MessageHistoryProps, ref: Ref<any>) {
    const {
      messages,
      loading,
      deltaMessage,
      renderAvatar,
      chatScrollerRef,
      editingIndex,
      highlightedMessageIndex,
      matchedResponseID,
      assistantTitle,
      models,
      display,
      artifacts,
      selection,
      responseActions,
    } = history;
    const {
      model,
      character,
      installedModels,
      getModelInfo,
      findCharacterByID,
      lookupPluginByCallParam,
    } = models;
    const { chatFeatures, showMultiResponseInfo } = display;
    const { setArtifactsPinned, selectArtifact } = artifacts;
    const { selectMode, setSelectedMessageUUIDs } = selection;
    const {
      getGeneratorByResponseID,
      onDeleteResponseItem,
      onAddFinalizeResponseClicked,
      onAddNewResponseClicked,
      onResponseReplied,
      onShowResponseInfo,
      setPrimaryResponse,
    } = responseActions;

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
    const [focusedMessageUUID, setFocusedMessageUUID] = useState<string | number>(-1);
    const streamingDelta = loading ? deltaMessage : null;
    const lastMessage = messages.at(-1);
    const streamingMessage = {
      role: "assistant",
      model,
      ...streamingDelta,
      inlineCharacterInfo:
        streamingDelta?.inlineCharacterInfo ??
        (lastMessage?.role === "user" ? lastMessage.inlineCharacterInfo : undefined),
    } as Partial<Message> as Message;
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
      ref: ref as any,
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
          deltaMessage={deltaMessage as Message}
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
          renderMessage={({
            message,
            index,
            renderOnly,
            suppressAvatar,
            streaming = false,
          }: LocalInput) => {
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
            }: RenderMessageInput) => {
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
                <MessageRowFrame
                  data-element-id={streaming ? "streaming-block" : undefined}
                  index={index}
                  messageID={shownMessage.uuid}
                  isInvisible={isAlreadySaved}
                  isDimmed={editingIndex > -1 && index > editingIndex}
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
                  isWritingText(streamingDelta as Message) ? (
                    <StreamingTypingIndicator
                      loading={loading}
                      assistantTitle={assistantTitle}
                      contentWidth={contentWidth}
                    />
                  ) : null}
                </MessageRowFrame>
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
