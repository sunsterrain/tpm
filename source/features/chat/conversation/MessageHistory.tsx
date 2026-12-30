import { type Ref, forwardRef, memo, useState } from "react";
import { ChatStartDate } from "./ChatStartDate.tsx";
import { useFontSize, useContentWidth } from "../../settings/appearancePreferences.ts";
import { useCustomNumberMessagesToLoad } from "../chatPreferences.ts";
import { DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD } from "../history/chatList.ts";
import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { DEFAULT_CONTENT_WIDTH } from "../../../shared/constants/ApplicationConstants.ts";
import { ChatAvatarContainer } from "./ChatAvatarContainer.tsx";
import { LoadMoreMessagesButton } from "./LoadMoreMessagesButton.tsx";
import { useMessageScrolling } from "./useMessageScrolling.ts";
import { MessageHistoryRow, type MessageHistoryPart } from "./MessageHistoryRow.tsx";
import type { MessageHistoryProps } from "./messageHistoryProps.ts";
import type { Message } from "../../../shared/types";

export const MessageHistory = memo(
  forwardRef(function MessageHistory(history: MessageHistoryProps, ref: Ref<any>) {
    const {
      messages,
      loading,
      deltaMessage,
      renderAvatar,
      chatScrollerRef,
      models,
      display,
      artifacts,
      selection,
    } = history;
    const { model, lookupPluginByCallParam } = models;
    const { chatFeatures } = display;
    const { setArtifactsPinned, selectArtifact } = artifacts;
    const { selectMode, setSelectedMessageUUIDs } = selection;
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
          renderMessage={(part: MessageHistoryPart) => (
            <MessageHistoryRow
              {...part}
              history={history}
              streamingMessage={streamingMessage}
              streamingDelta={streamingDelta}
              visibleRange={visibleRange}
              messagesPerLoad={messagesPerLoad}
              focusedMessageUUID={focusedMessageUUID}
              fontSize={fontSize}
              contentWidth={contentWidth}
              showThinkingBlock={showThinkingBlock}
              handleResponseSelected={handleResponseSelected}
              handlePinArtifact={handlePinArtifact}
            />
          )}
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
