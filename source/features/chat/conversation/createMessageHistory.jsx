import {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useMemo,
  useState,
} from "react";
import {
  useFontSize,
  useContentWidth,
} from "../../settings/appearancePreferences.js";
import { useCustomNumberMessagesToLoad } from "../chatPreferences.js";
import { ConversationMessages } from "./blocks/ConversationMessages.jsx";
import { hasTextContent } from "./MessageContent.jsx";
import { ArtifactErrorBoundary } from "../../artifacts/ArtifactCardsAndSearchSources.jsx";
import {
  DoubleChevronUpIcon,
  DoubleChevronDownIcon,
} from "../../../shared/icons/ReactIconsSevenGlyphPack.js";
import { DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD } from "../history/chatList.js";
import { isHtmlOrMarkdownToolMessage } from "./messages.js";
import { formatLocalizedDate } from "../../../shared/utils/formatLocalizedDate.js";
import { isChatFeatureEnabled } from "../chatFeatures.js";
import { DEFAULT_CONTENT_WIDTH } from "../../../shared/constants/ApplicationConstants.js";
import { Trans } from "@lingui/react";
import classNames from "classnames";
import { ChatAvatarContainer } from "./ChatAvatarContainer.jsx";
import { MultiResponseGroup } from "./MultiResponseGroup.jsx";
import { AssistantTypingIndicator } from "./AssistantTypingIndicator.jsx";
import { LazyRenderInView } from "../../../shared/ui/LazyRenderInView.jsx";
import { RuleLine } from "../../../shared/ui/common/RuleLine.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../../shared/ui/CenteredRow.jsx";
import { HistoryDateText } from "./HistoryDateText.jsx";

export function createMessageHistory() {
  return forwardRef(function (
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
      edittingIndex,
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
    const int = parseInt(customNumberMessagesToLoad);
    const showThinkingBlock = isChatFeatureEnabled(
      "showThinkingProcess",
      chatFeatures,
    );
    const [visibleRange, setVisibleRange] = useState(
      int
        ? {
            start: Math.max(messages.length - int, 0),
            end: 1 / 0,
          }
        : {
            start: -1 / 0,
            end: 1 / 0,
          },
    );
    const [messageUUID, setMessageUUID] = useState(-1);
    const message3 = loading ? deltaMessage : null;
    const message4 = messages.at(-1);
    const options = {
      role: "assistant",
      model,
      ...message3,
      inlineCharacterInfo:
        message3?.inlineCharacterInfo ??
        (message4?.role === "user" ? message4.inlineCharacterInfo : undefined),
    };
    const visibleActions = useMemo(
      () => [
        "copy",
        "show-raw",
        "fork",
        "play",
        "delete",
        "exclude-context",
        "regenerate",
      ],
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
            start: Math.max(previousVisibleRange.start - int, 0),
            end: previousVisibleRange.end,
          }));
        }
        if (direction === "next") {
          setVisibleRange((previousVisibleRange) => ({
            start: previousVisibleRange.start,
            end: Math.min(previousVisibleRange.end + int, messages.length - 1),
          }));
        }
      },
      [chatScrollerRef, int, messages.length],
    );
    const scrollToMessageUUID = useCallback(
      (messageUUID) => {
        if (!messageUUID) return;
        setMessageUUID(messageUUID);
        const index = messages.findIndex(
          (message) => message.uuid === messageUUID,
        );
        const matches = index < visibleRange.start || index > visibleRange.end;
        if (matches && int) {
          setVisibleRange({
            start: Math.max(index - parseInt(int / 2), 0),
            end: Math.min(index + parseInt(int / 2)),
          });
        }
        setTimeout(() => {
          const element =
            document.querySelector(`.message-id-${messageUUID}`) ||
            document.querySelector(`.message-index-${index}`) ||
            document.querySelector(
              `[data-activity-message-uuids~="${CSS.escape(messageUUID)}"]`,
            );
          if (!element) return;
          element.scrollIntoView(
            matches
              ? {}
              : {
                  behavior: "smooth",
                },
          );
          if (!element?.children?.[0]) return;
          const items = ["blink-focus", "bg-gray-50", "dark:bg-white/5"];
          items.forEach((item) => element.children[0].classList.add(item));
          setTimeout(() => {
            items.forEach((item) => element.children[0].classList.remove(item));
          }, 2e3);
        }, 150);
      },
      [visibleRange, messages, int],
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
    const start = visibleRange.start;
    const amount = messages.length - 1 - visibleRange.end;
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
                ? formatLocalizedDate(
                    new Date(messages[0].createdAt),
                    "dd MMM yyyy",
                  )
                : null}
            </HistoryDateText>
            <RuleLine />
          </div>
        ) : null}
        {visibleRange.start > 0 ? (
          <CenteredRow
            mx="auto"
            style={{
              maxWidth: contentWidth,
            }}
            key={visibleRange.start}
          >
            <button
              data-element-id="chat-show-previous-messages-button"
              className={classNames(
                "antialiased text-center text-sm font-semibold leading-5",
                "flex items-center gap-2 px-4 py-2 rounded-lg dark:hover:bg-white/20 dark:active:bg-white/25 dark:disabled:text-neutral-500 hover:bg-slate-900/20 active:bg-slate-900/25 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500 text-slate-900 dark:text-white",
              )}
              onClick={() => showMoreMessages("previous")}
            >
              <DoubleChevronUpIcon size={18} />
              <span>
                <Trans
                  id="71j7aG"
                  /* Load more ({count}) */ values={{
                    count: start,
                  }}
                />
              </span>
            </button>
          </CenteredRow>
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
              : (avatarCharacter) => renderAvatar(avatarCharacter || options)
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
          }) => {
            const message2 = streaming ? options : message;
            const matches =
              streaming &&
              renderOnly === "content" &&
              hasTextContent(message2) &&
              message2.content === message4?.content;
            if (index > visibleRange.end || index < visibleRange.start)
              return null;
            const isLastMessageInThread = index === messages.length - 1;
            const isTmMultiResponses = message2.type === "tm_multi_responses";
            const uuid = message2.uuid;
            const renderMessage = ({
              message,
              indexInGroup,
              renderOnly,
              showAvatar,
              suppressAvatar,
              isStreaming,
              responseID,
            }) => {
              const character2 =
                (message.inlineCharacterInfo
                  ? findCharacterByID(message.inlineCharacterInfo?.id)
                  : null) || character;
              const isActivityPart = ["thinking", "provider-tools"].includes(
                renderOnly,
              );
              return (
                <ArtifactErrorBoundary>
                  <ConversationMessages
                    onlyShowActions={
                      isTmMultiResponses ? visibleActions : undefined
                    }
                    showAvatar={showAvatar}
                    renderOnlyPart={renderOnly}
                    showActions={!isStreaming && !isActivityPart && undefined}
                    invisibleAvatar={suppressAvatar}
                    index={index}
                    isEditting={!isStreaming && index === edittingIndex}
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
                        (character2?.isEnforceSpeechSettings &&
                          character2?.speechSettings?.autoSpeech))
                    }
                    onSpeechSettingClick={
                      character2?.isEnforceSpeechSettings
                        ? null
                        : onSpeechSettingClick
                    }
                    speechSettings={character2?.speechSettings}
                    audioEnabled={audioEnabled}
                    fontSize={fontSize}
                    onPinMessage={onPinMessage}
                    isPinned={message.isPinned}
                    artifactsPinned={
                      artifactsPinned && isHtmlOrMarkdownToolMessage(message)
                    }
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
                                messageUUID: uuid,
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
                    showContextSummary={isChatFeatureEnabled(
                      "showContextSummary",
                      chatFeatures,
                    )}
                    changeExcludeContextStatus={onExcludeFromContext}
                    selectMode={!isStreaming && selectMode}
                    responseSelected={selectedMessageUUIDs.has(message.uuid)}
                    onResponseSelected={handleResponseSelected}
                    onToggleSelectMode={onToggleSelectMode}
                  />
                </ArtifactErrorBoundary>
              );
            };
            const renderDiv = () => {
              return (
                <div
                  data-element-id={streaming ? "streaming-block" : undefined}
                  className={classNames(
                    "-mx-2 rounded-lg",
                    matches ? "opacity-0" : "",
                    edittingIndex > -1 && index > edittingIndex
                      ? "opacity-50"
                      : "",
                    `message-index-${index}`,
                    `message-id-${message2.uuid}`,
                  )}
                  id={
                    index === highlightedMessageIndex
                      ? "highlighted-message"
                      : undefined
                  }
                  key={undefined}
                >
                  {isTmMultiResponses ? (
                    <MultiResponseGroup
                      searchMatchedResponseID={
                        index === highlightedMessageIndex
                          ? matchedResponseID
                          : undefined
                      }
                      showThinkingBlock={showThinkingBlock}
                      lookupPluginByCallParam={lookupPluginByCallParam}
                      getGenerator={getGeneratorByResponseID}
                      getModelInfo={getModelInfo}
                      availableModels={installedModels}
                      message={message2}
                      onSetPrimaryResponse={setPrimaryResponse}
                      onDeleteResponseItem={onDeleteResponseItem}
                      onAddFinalizeResponseClicked={
                        onAddFinalizeResponseClicked
                      }
                      onAddNewResponseClicked={onAddNewResponseClicked}
                      showModelSelection={isChatFeatureEnabled(
                        "modelSettings",
                        chatFeatures,
                      )}
                      onResponseReplied={onResponseReplied}
                      onShowResponseInfo={onShowResponseInfo}
                      showMultiResponseInfo={showMultiResponseInfo}
                      isLastMessageInThread={isLastMessageInThread}
                      renderMessage={renderMessage}
                      renderAvatar={renderAvatar}
                    />
                  ) : (
                    renderMessage({
                      message: message2,
                      renderOnly,
                      suppressAvatar,
                      isStreaming: streaming,
                    })
                  )}
                  {streaming && renderOnly === "content" ? (
                    loading &&
                    hasTextContent(message3) &&
                    !(
                      message3?.tool_calls?.length || message3?.function_call
                    ) ? (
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
              Math.min(visibleRange.end, messages.length) - visibleRange.start <
                100 ||
              int === 0 ? (
              renderDiv()
            ) : (
              <LazyRenderInView
                forceRender={
                  index === highlightedMessageIndex ||
                  message2.isPinned ||
                  message2.uuid === messageUUID
                }
                key={index}
              >
                {renderDiv()}
              </LazyRenderInView>
            );
          }}
        />
        {visibleRange.end < messages.length - 1 ? (
          <CenteredRow
            mx="auto"
            style={{
              maxWidth: contentWidth,
            }}
            key={visibleRange.end}
          >
            <button
              data-element-id="chat-show-next-messages-button"
              className={classNames(
                "antialiased text-center text-sm font-semibold leading-5",
                "flex items-center gap-2 px-4 py-2 rounded-lg dark:hover:bg-white/20 dark:active:bg-white/25 dark:disabled:text-neutral-500 hover:bg-slate-900/20 active:bg-slate-900/25 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500 text-slate-900 dark:text-white",
              )}
              onClick={() => showMoreMessages("next")}
            >
              <DoubleChevronDownIcon size={18} />
              <span>
                <Trans
                  id="71j7aG"
                  /* Load more ({count}) */ values={{
                    count: amount,
                  }}
                />
              </span>
            </button>
          </CenteredRow>
        ) : null}
      </>
    );
  });
}
