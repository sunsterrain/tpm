import * as React from "react";
import {
  useFontSize,
  useContentWidth2,
  useCustomNumberMessagesToLoad,
} from "../ChatPage.jsx";
import { ConversationMessages } from "../MessageContent.jsx";
import { ArtifactErrorBoundary } from "../chat/ArtifactCardsAndSearchSources.jsx";
import { hasTextContent } from "../MessageContent.jsx";
import {
  DoubleChevronUpIcon,
  DoubleChevronDownIcon,
} from "../icons/ReactIconsSevenGlyphPack.jsx";
import {
  DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD,
  isChatFeatureEnabled,
  formatLocalizedDate,
  isHtmlOrMarkdownToolMessage,
} from "../ChatUtilities.jsx";
import { DEFAULT_CONTENT_WIDTH } from "../state/ApplicationConstants.jsx";
import { Trans } from "@lingui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import * as Classnames from "classnames";
import { ChatAvatarContainerView } from "./ChatAvatarContainerView.jsx";
import { MultiResponseGroup } from "./MultiResponseGroup.jsx";
import { LoadingIsAssistantTypingView } from "./LoadingIsAssistantTypingView.jsx";
import { ForceRenderView } from "./ForceRenderView.jsx";
import { RuleLine } from "../components/common/RuleLine.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
export function createMessageHistory() {
  return React.forwardRef(function (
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
    value,
  ) {
    let [fontSize] = useFontSize("small"),
      [contentWidth2] = useContentWidth2(DEFAULT_CONTENT_WIDTH),
      [customNumberMessagesToLoad] = useCustomNumberMessagesToLoad(
        DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD,
      ),
      int = parseInt(customNumberMessagesToLoad),
      showThinkingBlock = isChatFeatureEnabled(
        "showThinkingProcess",
        chatFeatures,
      ),
      [visibleRange, setVisibleRange] = React.useState(
        int
          ? {
              start: Math.max(messages.length - int, 0),
              end: 1 / 0,
            }
          : {
              start: -1 / 0,
              end: 1 / 0,
            },
      ),
      [state, setState] = React.useState(-1),
      value2 = loading ? deltaMessage : null,
      entry = messages.at(-1),
      options = {
        role: "assistant",
        model,
        ...value2,
        inlineCharacterInfo:
          value2?.inlineCharacterInfo ??
          (entry?.role === "user" ? entry.inlineCharacterInfo : undefined),
      },
      value3 = React.useMemo(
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
      ),
      callback = React.useCallback(
        (value4 = "previous") => {
          chatScrollerRef?.current &&
            chatScrollerRef.current.scrollTo({
              top: chatScrollerRef.current.scrollTop + 1,
            });
          value4 === "previous" &&
            setVisibleRange((previousVisibleRange) => ({
              start: Math.max(previousVisibleRange.start - int, 0),
              end: previousVisibleRange.end,
            }));
          value4 === "next" &&
            setVisibleRange((previousVisibleRange) => ({
              start: previousVisibleRange.start,
              end: Math.min(
                previousVisibleRange.end + int,
                messages.length - 1,
              ),
            }));
        },
        [chatScrollerRef, int, messages.length],
      ),
      value5 = React.useCallback(
        (state2) => {
          if (!state2) return;
          setState(state2);
          let index = messages.findIndex((message) => message.uuid === state2),
            matches = index < visibleRange.start || index > visibleRange.end;
          matches &&
            int &&
            setVisibleRange({
              start: Math.max(index - parseInt(int / 2), 0),
              end: Math.min(index + parseInt(int / 2)),
            });
          setTimeout(() => {
            let element =
              document.querySelector(`.message-id-${state2}`) ||
              document.querySelector(`.message-index-${index}`) ||
              document.querySelector(
                `[data-activity-message-uuids~="${CSS.escape(state2)}"]`,
              );
            if (
              !element ||
              (element.scrollIntoView(
                matches
                  ? {}
                  : {
                      behavior: "smooth",
                    },
              ),
              !element?.children?.[0])
            )
              return;
            let items = ["blink-focus", "bg-gray-50", "dark:bg-white/5"];
            items.forEach((item) => element.children[0].classList.add(item));
            setTimeout(() => {
              items.forEach((item) =>
                element.children[0].classList.remove(item),
              );
            }, 2e3);
          }, 150);
        },
        [visibleRange, messages, int],
      ),
      handleResponseSelected = React.useCallback(
        ({ messageUUID, selected }) => {
          setSelectedMessageUUIDs((previousSelectedMessageUUIDs) => {
            let set = new Set(previousSelectedMessageUUIDs);
            selected ? set.add(messageUUID) : set.delete(messageUUID);
            return set;
          });
        },
        [setSelectedMessageUUIDs],
      ),
      handlePinArtifact = React.useCallback(
        (value4) => {
          setArtifactsPinned(true);
          selectArtifact(value4);
        },
        [setArtifactsPinned, selectArtifact],
      );
    React.useImperativeHandle(
      value,
      () => ({
        scrollToMessageUUID: value5,
        showMoreMessages: callback,
        setVisibleMessagesRange: setVisibleRange,
      }),
      [value5, callback],
    );
    let start = visibleRange.start,
      amount = messages.length - 1 - visibleRange.end;
    return (
      <ReactJsxRuntime.Fragment>
        {messages.length ? (
          <div
            data-element-id="chat-date-info"
            className={(0, Classnames.default)(
              "flex justify-center gap-x-2 px-4 my-4 first:mt-0 items-center mx-auto",
            )}
            style={{
              maxWidth: contentWidth2,
            }}
          >
            <RuleLine />
            <Text
              antialiased
              className="min-w-none sm:min-w-[240px]"
              scale="xs"
              layout="center"
              px="2"
              extraClassName="leading-[18px]"
              tone="body"
            >
              {messages[0].createdAt
                ? formatLocalizedDate(
                    new Date(messages[0].createdAt),
                    "dd MMM yyyy",
                  )
                : null}
            </Text>
            <RuleLine />
          </div>
        ) : null}
        {visibleRange.start > 0 ? (
          <Stack
            layout="row"
            justify="center"
            align="center"
            mx="auto"
            style={{
              maxWidth: contentWidth2,
            }}
            key={visibleRange.start}
          >
            <button
              data-element-id="chat-show-previous-messages-button"
              className={(0, Classnames.default)(
                "antialiased text-center text-sm font-semibold leading-5",
                "flex items-center gap-2 px-4 py-2 rounded-lg dark:hover:bg-white/20 dark:active:bg-white/25 dark:disabled:text-neutral-500 hover:bg-slate-900/20 active:bg-slate-900/25 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500 text-slate-900 dark:text-white",
              )}
              onClick={() => callback("previous")}
            >
              <DoubleChevronUpIcon size={18} />
              <span>
                <Trans
                  id="71j7aG"
                  values={{
                    count: start,
                  }}
                />
              </span>
            </button>
          </Stack>
        ) : null}
        <ChatAvatarContainerView
          showThinkingBlock={showThinkingBlock}
          messages={messages}
          loading={loading}
          deltaMessage={deltaMessage}
          expandAllActivityGroups={selectMode}
          visibleRange={visibleRange}
          renderAvatar={
            selectMode ? null : (value4) => renderAvatar(value4 || options)
          }
          contentWidth={contentWidth2}
          activityGroupClassName="-mx-2"
          lookupPluginByCallParam={lookupPluginByCallParam}
          renderMessage={({
            message,
            index,
            renderOnly,
            suppressAvatar,
            streaming = false,
          }) => {
            let message2 = streaming ? options : message,
              matches =
                streaming &&
                renderOnly === "content" &&
                hasTextContent(message2) &&
                message2.content === entry?.content;
            if (index > visibleRange.end || index < visibleRange.start)
              return null;
            let isLastMessageInThread = index === messages.length - 1,
              matches2 = message2.type === "tm_multi_responses",
              uuid = message2.uuid,
              renderMessage = ({
                message: message3,
                indexInGroup,
                renderOnly: renderOnly2,
                showAvatar,
                suppressAvatar: suppressAvatar2,
                isStreaming,
                responseID,
              }) => {
                let value4 =
                    (message3.inlineCharacterInfo
                      ? findCharacterByID(message3.inlineCharacterInfo?.id)
                      : null) || character,
                  value6 = ["thinking", "provider-tools"].includes(renderOnly2);
                return (
                  <ArtifactErrorBoundary>
                    <ConversationMessages
                      onlyShowActions={matches2 ? value3 : undefined}
                      showAvatar={showAvatar}
                      renderOnlyPart={renderOnly2}
                      showActions={!isStreaming && !value6 && undefined}
                      invisibleAvatar={suppressAvatar2}
                      index={index}
                      isEditting={!isStreaming && index === edittingIndex}
                      renderAvatar={renderAvatar}
                      modelLabel={`${modelInfo.title} (${modelInfo.modelID})`}
                      lookupPluginByCallParam={lookupPluginByCallParam}
                      functionInfo={
                        message3.function_call || message3.role === "function"
                          ? allPlugins.find(
                              (allPlugin) =>
                                allPlugin.id === message3.function_call?.name ||
                                allPlugin.id === message3.name,
                            )
                          : null
                      }
                      message={message3}
                      onWebSearchSourcesClick={onWebSearchSourcesClick}
                      onDeleteMessage={onDeleteMessage}
                      onEditMessage={onEditMessage}
                      onForkChat={
                        matches2
                          ? (value7, value8) =>
                              onForkChat(value7, {
                                ...value8,
                                responseID,
                                responseMessageIndex: indexInGroup,
                              })
                          : onForkChat
                      }
                      defaultShowAudio={
                        !isStreaming &&
                        !value6 &&
                        (showPlayButton ||
                          (value4?.isEnforceSpeechSettings &&
                            value4?.speechSettings?.autoSpeech))
                      }
                      onSpeechSettingClick={
                        value4?.isEnforceSpeechSettings
                          ? null
                          : onSpeechSettingClick
                      }
                      speechSettings={value4?.speechSettings}
                      audioEnabled={audioEnabled}
                      fontSize={fontSize}
                      onPinMessage={onPinMessage}
                      isPinned={message3.isPinned}
                      artifactsPinned={
                        artifactsPinned && isHtmlOrMarkdownToolMessage(message3)
                      }
                      onPinArtifact={handlePinArtifact}
                      onArtifactSelect={selectArtifact}
                      artifactVersion={artifactVersions.get(message3.uuid)}
                      showPinArtifact={!isStreaming}
                      onShareArtifact={onShareArtifact}
                      onToolCallClick={onToolCallClick}
                      getToolResultMessage={getToolResultMessage}
                      contentWidth={contentWidth2}
                      onRegenerateMessage={
                        matches2
                          ? responseID
                            ? (value7) =>
                                onRegenerateResponseMessage({
                                  messageUUID: uuid,
                                  responseID,
                                  responseMessageUUID: value7.uuid,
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
                      responseSelected={selectedMessageUUIDs.has(message3.uuid)}
                      onResponseSelected={handleResponseSelected}
                      onToggleSelectMode={onToggleSelectMode}
                    />
                  </ArtifactErrorBoundary>
                );
              },
              callback2 = () => {
                let isMissing;
                return (
                  <div
                    data-element-id={streaming ? "streaming-block" : undefined}
                    className={(0, Classnames.default)(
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
                    {matches2 ? (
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
                    {streaming && renderOnly === "content"
                      ? ((isMissing = !!(
                          value2?.tool_calls?.length || value2?.function_call
                        )),
                        loading && hasTextContent(value2) && !isMissing ? (
                          <Stack
                            mx="auto"
                            mt="4"
                            style={{
                              maxWidth: contentWidth2,
                            }}
                          >
                            <LoadingIsAssistantTypingView
                              loading={loading}
                              isAssistantTyping={true}
                              assistantTitle={assistantTitle}
                            />
                          </Stack>
                        ) : null)
                      : null}
                  </div>
                );
              };
            return index >= messages.length - 1 ||
              messages.length < 100 ||
              Math.min(visibleRange.end, messages.length) - visibleRange.start <
                100 ||
              int === 0 ? (
              callback2()
            ) : (
              <ForceRenderView
                forceRender={
                  index === highlightedMessageIndex ||
                  message2.isPinned ||
                  message2.uuid === state
                }
                key={index}
              >
                {callback2()}
              </ForceRenderView>
            );
          }}
        />
        {visibleRange.end < messages.length - 1 ? (
          <Stack
            layout="row"
            justify="center"
            align="center"
            mx="auto"
            style={{
              maxWidth: contentWidth2,
            }}
            key={visibleRange.end}
          >
            <button
              data-element-id="chat-show-next-messages-button"
              className={(0, Classnames.default)(
                "antialiased text-center text-sm font-semibold leading-5",
                "flex items-center gap-2 px-4 py-2 rounded-lg dark:hover:bg-white/20 dark:active:bg-white/25 dark:disabled:text-neutral-500 hover:bg-slate-900/20 active:bg-slate-900/25 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500 text-slate-900 dark:text-white",
              )}
              onClick={() => callback("next")}
            >
              <DoubleChevronDownIcon size={18} />
              <span>
                <Trans
                  id="71j7aG"
                  values={{
                    count: amount,
                  }}
                />
              </span>
            </button>
          </Stack>
        ) : null}
      </ReactJsxRuntime.Fragment>
    );
  });
}
