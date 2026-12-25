import { forwardRef, memo, useCallback, useImperativeHandle, useMemo, useState } from "react";
import { useFontSize, useContentWidth } from "../../settings/appearancePreferences.js";
import { useCustomNumberMessagesToLoad } from "../chatPreferences.js";
import { ConversationMessages } from "./blocks/ConversationMessages.jsx";
import { hasTextContent } from "./MessageContent.jsx";
import { ArtifactErrorBoundary } from "../../artifacts/ArtifactCardsAndSearchSources.jsx";
import { DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD } from "../history/chatList.js";
import { isHtmlOrMarkdownToolMessage } from "./messages.js";
import { formatLocalizedDate } from "../../../shared/utils/formatLocalizedDate.js";
import { isChatFeatureEnabled } from "../chatFeatures.js";
import { DEFAULT_CONTENT_WIDTH } from "../../../shared/constants/ApplicationConstants.js";
import classNames from "classnames";
import { ChatAvatarContainer } from "./ChatAvatarContainer.jsx";
import { MultiResponseGroup } from "./MultiResponseGroup.jsx";
import { AssistantTypingIndicator } from "./AssistantTypingIndicator.jsx";
import { LazyRenderInView } from "../ui/LazyRenderInView.jsx";
import { RuleLine } from "../ui/RuleLine.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { LoadMoreMessagesButton } from "./LoadMoreMessagesButton.jsx";
import { HistoryDateText } from "./HistoryDateText.jsx";

export const MessageHistory = memo(
  forwardRef(function MessageHistory(
    {
      messages,
      loading,
      deltaMessage,
      model,
      modelInfo,
      renderAvatar,
      character,
      allPlugins,
      installedModels,
      chatScrollerRef,
      chatFeatures,
      editingIndex,
      highlightedMessageIndex,
      matchedResponseID,
      showPlayButton,
      audioEnabled,
      artifactsPinned,
      artifactVersions,
      showKnowledgeBaseResults,
      showOpenInCodePen,
      assistantTitle,
      selectMode,
      selectedMessageUUIDs,
      setSelectedMessageUUIDs,
      onToggleSelectMode,
      getGeneratorByResponseID,
      getModelInfo,
      findCharacterByID,
      lookupPluginByCallParam,
      onDeleteMessage,
      onEditMessage,
      onPinMessage,
      onDeleteResponseItem,
      onAddFinalizeResponseClicked,
      onAddNewResponseClicked,
      onResponseReplied,
      onWebSearchSourcesClick,
      onForkChat,
      onSpeechSettingClick,
      onRegenerateMessage,
      onRegenerateResponseMessage,
      onSetMessageThreadIndex,
      onExcludeFromContext,
      onToolCallClick,
      getToolResultMessage,
      onShowResponseInfo,
      showMultiResponseInfo,
      setPrimaryResponse,
      selectArtifact,
      setArtifactsPinned,
      onShareArtifact,
    },
    ref,
  ) {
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
            end: 1 / 0,
          }
        : {
            start: -1 / 0,
            end: 1 / 0,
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
    const showMoreMessages = useCallback(
      (direction = "previous") => {
        if (chatScrollerRef?.current) {
          chatScrollerRef.current.scrollTo({
            top: chatScrollerRef.current.scrollTop + 1,
          });
        }
        if (direction === "previous") {
          setVisibleRange((previousVisibleRange) => ({
            start: Math.max(previousVisibleRange.start - messagesPerLoad, 0),
            end: previousVisibleRange.end,
          }));
        }
        if (direction === "next") {
          setVisibleRange((previousVisibleRange) => ({
            start: previousVisibleRange.start,
            end: Math.min(previousVisibleRange.end + messagesPerLoad, messages.length - 1),
          }));
        }
      },
      [chatScrollerRef, messagesPerLoad, messages.length],
    );
    const scrollToMessageUUID = useCallback(
      (messageUUID) => {
        if (!messageUUID) return;
        setFocusedMessageUUID(messageUUID);
        const messageIndex = messages.findIndex((message) => message.uuid === messageUUID);
        const isOutsideVisibleRange =
          messageIndex < visibleRange.start || messageIndex > visibleRange.end;
        if (isOutsideVisibleRange && messagesPerLoad) {
          setVisibleRange({
            start: Math.max(messageIndex - parseInt(messagesPerLoad / 2), 0),
            end: Math.min(messageIndex + parseInt(messagesPerLoad / 2)),
          });
        }
        setTimeout(() => {
          const messageElement =
            document.querySelector(`.message-id-${messageUUID}`) ||
            document.querySelector(`.message-index-${messageIndex}`) ||
            document.querySelector(`[data-activity-message-uuids~="${CSS.escape(messageUUID)}"]`);
          if (!messageElement) return;
          messageElement.scrollIntoView(
            isOutsideVisibleRange
              ? {}
              : {
                  behavior: "smooth",
                },
          );
          if (!messageElement?.children?.[0]) return;
          const items = ["blink-focus", "bg-gray-50", "dark:bg-white/5"];
          items.forEach((item) => messageElement.children[0].classList.add(item));
          setTimeout(() => {
            items.forEach((item) => messageElement.children[0].classList.remove(item));
          }, 2e3);
        }, 150);
      },
      [visibleRange, messages, messagesPerLoad],
    );
    const handleResponseSelected = useCallback(
      ({ messageUUID, selected }) => {
        setSelectedMessageUUIDs((previousSelectedMessageUUIDs) => {
          const set = new Set(previousSelectedMessageUUIDs);
          if (selected) {
            set.add(messageUUID);
          } else {
            set.delete(messageUUID);
          }
          return set;
        });
      },
      [setSelectedMessageUUIDs],
    );
    const handlePinArtifact = useCallback(
      (artifact) => {
        setArtifactsPinned(true);
        selectArtifact(artifact);
      },
      [setArtifactsPinned, selectArtifact],
    );
    useImperativeHandle(
      ref,
      () => ({
        scrollToMessageUUID,
        showMoreMessages,
        setVisibleMessagesRange: setVisibleRange,
      }),
      [scrollToMessageUUID, showMoreMessages],
    );
    const hiddenBefore = visibleRange.start;
    const hiddenAfter = messages.length - 1 - visibleRange.end;
    return (
      <>
        {messages.length ? (
          <div
            data-element-id="chat-date-info"
            className={classNames(
              "flex justify-center gap-x-2 px-4 my-4 first:mt-0 items-center mx-auto",
            )}
            style={{
              maxWidth: contentWidth,
            }}
          >
            <RuleLine />
            <HistoryDateText>
              {messages[0].createdAt
                ? formatLocalizedDate(new Date(messages[0].createdAt), "dd MMM yyyy")
                : null}
            </HistoryDateText>
            <RuleLine />
          </div>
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
                <ArtifactErrorBoundary>
                  <ConversationMessages
                    onlyShowActions={isTmMultiResponses ? visibleActions : undefined}
                    showAvatar={showAvatar}
                    renderOnlyPart={renderOnly}
                    showActions={!isStreaming && !isActivityPart && undefined}
                    invisibleAvatar={suppressAvatar}
                    index={index}
                    isEditting={!isStreaming && index === editingIndex}
                    renderAvatar={renderAvatar}
                    modelLabel={`${modelInfo.title} (${modelInfo.modelID})`}
                    lookupPluginByCallParam={lookupPluginByCallParam}
                    functionInfo={
                      message.function_call || message.role === "function"
                        ? allPlugins.find(
                            (plugin) =>
                              plugin.id === message.function_call?.name ||
                              plugin.id === message.name,
                          )
                        : null
                    }
                    message={message}
                    onWebSearchSourcesClick={onWebSearchSourcesClick}
                    onDeleteMessage={onDeleteMessage}
                    onEditMessage={onEditMessage}
                    onForkChat={
                      isTmMultiResponses
                        ? (messageIndex, scrollOptions) =>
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
                  {streaming && renderOnly === "content" ? (
                    loading &&
                    hasTextContent(streamingDelta) &&
                    !(streamingDelta?.tool_calls?.length || streamingDelta?.function_call) ? (
                      <Stack
                        mx="auto"
                        mt="4"
                        style={{
                          maxWidth: contentWidth,
                        }}
                      >
                        <AssistantTypingIndicator
                          loading={loading}
                          isAssistantTyping={true}
                          assistantTitle={assistantTitle}
                        />
                      </Stack>
                    ) : null
                  ) : null}
                </div>
              );
            };
            return index >= messages.length - 1 ||
              messages.length < 100 ||
              Math.min(visibleRange.end, messages.length) - visibleRange.start < 100 ||
              messagesPerLoad === 0 ? (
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
