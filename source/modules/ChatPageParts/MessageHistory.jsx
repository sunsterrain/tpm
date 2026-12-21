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
    et,
  ) {
    let [fontSize] = useFontSize("small"),
      [contentWidth2] = useContentWidth2(DEFAULT_CONTENT_WIDTH),
      [customNumberMessagesToLoad] = useCustomNumberMessagesToLoad(
        DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD,
      ),
      ei = parseInt(customNumberMessagesToLoad),
      er = isChatFeatureEnabled("showThinkingProcess", chatFeatures),
      [visibleRange, setVisibleRange] = React.useState(
        ei
          ? {
              start: Math.max(messages.length - ei, 0),
              end: 1 / 0,
            }
          : {
              start: -1 / 0,
              end: 1 / 0,
            },
      ),
      [ed, ec] = React.useState(-1),
      eu = loading ? deltaMessage : null,
      em = messages.at(-1),
      eh = {
        role: "assistant",
        model,
        ...eu,
        inlineCharacterInfo:
          eu?.inlineCharacterInfo ??
          (em?.role === "user" ? em.inlineCharacterInfo : void 0),
      },
      ex = React.useMemo(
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
      ep = React.useCallback(
        (t = "previous") => {
          chatScrollerRef?.current &&
            chatScrollerRef.current.scrollTo({
              top: chatScrollerRef.current.scrollTop + 1,
            });
          "previous" === t &&
            setVisibleRange((e) => ({
              start: Math.max(e.start - ei, 0),
              end: e.end,
            }));
          "next" === t &&
            setVisibleRange((t) => ({
              start: t.start,
              end: Math.min(t.end + ei, messages.length - 1),
            }));
        },
        [chatScrollerRef, ei, messages.length],
      ),
      ef = React.useCallback(
        (t) => {
          if (!t) return;
          ec(t);
          let s = messages.findIndex((e) => e.uuid === t),
            a = s < visibleRange.start || s > visibleRange.end;
          a &&
            ei &&
            setVisibleRange({
              start: Math.max(s - parseInt(ei / 2), 0),
              end: Math.min(s + parseInt(ei / 2)),
            });
          setTimeout(() => {
            let e =
              document.querySelector(`.message-id-${t}`) ||
              document.querySelector(`.message-index-${s}`) ||
              document.querySelector(
                `[data-activity-message-uuids~="${CSS.escape(t)}"]`,
              );
            if (
              !e ||
              (e.scrollIntoView(
                a
                  ? {}
                  : {
                      behavior: "smooth",
                    },
              ),
              !e?.children?.[0])
            )
              return;
            let n = ["blink-focus", "bg-gray-50", "dark:bg-white/5"];
            n.forEach((t) => e.children[0].classList.add(t));
            setTimeout(() => {
              n.forEach((t) => e.children[0].classList.remove(t));
            }, 2e3);
          }, 150);
        },
        [visibleRange, messages, ei],
      ),
      eg = React.useCallback(
        ({ messageUUID, selected }) => {
          setSelectedMessageUUIDs((s) => {
            let a = new Set(s);
            selected ? a.add(messageUUID) : a.delete(messageUUID);
            return a;
          });
        },
        [setSelectedMessageUUIDs],
      ),
      eb = React.useCallback(
        (e) => {
          setArtifactsPinned(true);
          selectArtifact(e);
        },
        [setArtifactsPinned, selectArtifact],
      );
    React.useImperativeHandle(
      et,
      () => ({
        scrollToMessageUUID: ef,
        showMoreMessages: ep,
        setVisibleMessagesRange: setVisibleRange,
      }),
      [ef, ep],
    );
    let start = visibleRange.start,
      ev = messages.length - 1 - visibleRange.end;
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
            <div className="border-t flex-grow border-slate-200 dark:border-slate-700" />
            <span className="antialiased min-w-none sm:min-w-[240px] text-xs text-center px-2 leading-[18px] text-slate-600 dark:text-slate-400">
              {messages[0].createdAt
                ? formatLocalizedDate(
                    new Date(messages[0].createdAt),
                    "dd MMM yyyy",
                  )
                : null}
            </span>
            <div className="border-t flex-grow border-slate-200 dark:border-slate-700" />
          </div>
        ) : null}
        {visibleRange.start > 0 ? (
          <div
            className="flex justify-center items-center mx-auto"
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
              onClick={() => ep("previous")}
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
          </div>
        ) : null}
        <ChatAvatarContainerView
          showThinkingBlock={er}
          messages={messages}
          loading={loading}
          deltaMessage={deltaMessage}
          expandAllActivityGroups={selectMode}
          visibleRange={visibleRange}
          renderAvatar={selectMode ? null : (e) => renderAvatar(e || eh)}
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
            let E = streaming ? eh : message,
              Q =
                streaming &&
                "content" === renderOnly &&
                hasTextContent(E) &&
                E.content === em?.content;
            if (index > visibleRange.end || index < visibleRange.start)
              return null;
            let et = index === messages.length - 1,
              en = "tm_multi_responses" === E.type,
              uuid = E.uuid,
              ec = ({
                message: e,
                indexInGroup,
                renderOnly: o,
                showAvatar,
                suppressAvatar: m,
                isStreaming,
                responseID,
              }) => {
                let y =
                    (e.inlineCharacterInfo
                      ? findCharacterByID(e.inlineCharacterInfo?.id)
                      : null) || character,
                  C = ["thinking", "provider-tools"].includes(o);
                return (
                  <ArtifactErrorBoundary>
                    <ConversationMessages
                      onlyShowActions={en ? ex : void 0}
                      showAvatar={showAvatar}
                      renderOnlyPart={o}
                      showActions={!isStreaming && !C && void 0}
                      invisibleAvatar={m}
                      index={index}
                      isEditting={!isStreaming && index === edittingIndex}
                      renderAvatar={renderAvatar}
                      modelLabel={`${modelInfo.title} (${modelInfo.modelID})`}
                      lookupPluginByCallParam={lookupPluginByCallParam}
                      functionInfo={
                        e.function_call || "function" === e.role
                          ? allPlugins.find(
                              (t) =>
                                t.id === e.function_call?.name ||
                                t.id === e.name,
                            )
                          : null
                      }
                      message={e}
                      onWebSearchSourcesClick={onWebSearchSourcesClick}
                      onDeleteMessage={onDeleteMessage}
                      onEditMessage={onEditMessage}
                      onForkChat={
                        en
                          ? (e, t) =>
                              onForkChat(e, {
                                ...t,
                                responseID,
                                responseMessageIndex: indexInGroup,
                              })
                          : onForkChat
                      }
                      defaultShowAudio={
                        !isStreaming &&
                        !C &&
                        (showPlayButton ||
                          (y?.isEnforceSpeechSettings &&
                            y?.speechSettings?.autoSpeech))
                      }
                      onSpeechSettingClick={
                        y?.isEnforceSpeechSettings ? null : onSpeechSettingClick
                      }
                      speechSettings={y?.speechSettings}
                      audioEnabled={audioEnabled}
                      fontSize={fontSize}
                      onPinMessage={onPinMessage}
                      isPinned={e.isPinned}
                      artifactsPinned={
                        artifactsPinned && isHtmlOrMarkdownToolMessage(e)
                      }
                      onPinArtifact={eb}
                      onArtifactSelect={selectArtifact}
                      artifactVersion={artifactVersions.get(e.uuid)}
                      showPinArtifact={!isStreaming}
                      onShareArtifact={onShareArtifact}
                      onToolCallClick={onToolCallClick}
                      getToolResultMessage={getToolResultMessage}
                      contentWidth={contentWidth2}
                      onRegenerateMessage={
                        en
                          ? responseID
                            ? (e) =>
                                onRegenerateResponseMessage({
                                  messageUUID: uuid,
                                  responseID,
                                  responseMessageUUID: e.uuid,
                                })
                            : void 0
                          : onRegenerateMessage
                      }
                      onSetMessageThreadIndex={onSetMessageThreadIndex}
                      disabled={!isStreaming && loading}
                      showKnowledgeBaseResults={showKnowledgeBaseResults}
                      showOpenInCodePen={showOpenInCodePen}
                      showThinkingBlock={er}
                      showContextSummary={isChatFeatureEnabled(
                        "showContextSummary",
                        chatFeatures,
                      )}
                      changeExcludeContextStatus={onExcludeFromContext}
                      selectMode={!isStreaming && selectMode}
                      responseSelected={selectedMessageUUIDs.has(e.uuid)}
                      onResponseSelected={eg}
                      onToggleSelectMode={onToggleSelectMode}
                    />
                  </ArtifactErrorBoundary>
                );
              },
              ep = () => {
                let e;
                return (
                  <div
                    data-element-id={streaming ? "streaming-block" : void 0}
                    className={(0, Classnames.default)(
                      "-mx-2 rounded-lg",
                      Q ? "opacity-0" : "",
                      edittingIndex > -1 && index > edittingIndex
                        ? "opacity-50"
                        : "",
                      `message-index-${index}`,
                      `message-id-${E.uuid}`,
                    )}
                    id={
                      index === highlightedMessageIndex
                        ? "highlighted-message"
                        : void 0
                    }
                    key={void 0}
                  >
                    {en ? (
                      <MultiResponseGroup
                        searchMatchedResponseID={
                          index === highlightedMessageIndex
                            ? matchedResponseID
                            : void 0
                        }
                        showThinkingBlock={er}
                        lookupPluginByCallParam={lookupPluginByCallParam}
                        getGenerator={getGeneratorByResponseID}
                        getModelInfo={getModelInfo}
                        availableModels={installedModels}
                        message={E}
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
                        isLastMessageInThread={et}
                        renderMessage={ec}
                        renderAvatar={renderAvatar}
                      />
                    ) : (
                      ec({
                        message: E,
                        renderOnly,
                        suppressAvatar,
                        isStreaming: streaming,
                      })
                    )}
                    {streaming && "content" === renderOnly
                      ? ((e = !!(eu?.tool_calls?.length || eu?.function_call)),
                        loading && hasTextContent(eu) && !e ? (
                          <div
                            className="mx-auto mt-4"
                            style={{
                              maxWidth: contentWidth2,
                            }}
                          >
                            <LoadingIsAssistantTypingView
                              loading={loading}
                              isAssistantTyping={true}
                              assistantTitle={assistantTitle}
                            />
                          </div>
                        ) : null)
                      : null}
                  </div>
                );
              };
            return index >= messages.length - 1 ||
              messages.length < 100 ||
              Math.min(visibleRange.end, messages.length) - visibleRange.start <
                100 ||
              0 === ei ? (
              ep()
            ) : (
              <ForceRenderView
                forceRender={
                  index === highlightedMessageIndex ||
                  E.isPinned ||
                  E.uuid === ed
                }
                key={index}
              >
                {ep()}
              </ForceRenderView>
            );
          }}
        />
        {visibleRange.end < messages.length - 1 ? (
          <div
            className="flex justify-center items-center mx-auto"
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
              onClick={() => ep("next")}
            >
              <DoubleChevronDownIcon size={18} />
              <span>
                <Trans
                  id="71j7aG"
                  values={{
                    count: ev,
                  }}
                />
              </span>
            </button>
          </div>
        ) : null}
      </ReactJsxRuntime.Fragment>
    );
  });
}
