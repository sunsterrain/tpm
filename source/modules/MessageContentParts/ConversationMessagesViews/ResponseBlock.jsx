import { ChevronRightIcon } from "../../icons/ChevronRightIcon.jsx";
import { PinFilledIcon } from "../../icons/PinFilledIcon.jsx";
import { LabeledCheckbox } from "../../ui/LabeledCheckbox.jsx";
import {
  joinClassNames2,
  MessageItem,
  BlockView,
  MessageContentView,
} from "../../MessageContent.jsx";
import { SearchSourcesPopover } from "../../chat/ArtifactCardsAndSearchSources.jsx";
import { ResponseTruncatedNotice } from "../../chat/ArtifactCardsAndSearchSources.jsx";
import { SpeechPlayer } from "../../audio/SpeechPlayer.jsx";
import { PluginIcon } from "../../plugins/PluginIcon.jsx";
import { ArtifactCards } from "../../chat/ArtifactCardsAndSearchSources.jsx";
import { ArtifactPreviewAndToolbar } from "../../chat/ArtifactPreviewAndToolbar.jsx";
import { REMARK_PLUGINS, REHYPE_PLUGINS } from "../../MessageRendering.jsx";
import { MathRenderer } from "../../MathRenderer.jsx";
import { ArtifactCardsAndSearchSources as ArtifactCardsAndSearchSources_ArtifactCardsAndSearchSources_f } from "../../chat/ArtifactCardsAndSearchSources.jsx";
import { isHtmlOrMarkdownToolMessage } from "../../ChatUtilities.jsx";
import { RawContentPreview } from "../../icons/ReactIconsSingleGlyph.jsx";
import { BranchSplitIcon } from "../../icons/EditChatAndExternalLinkIcons.jsx";
import { PaperclipIcon } from "../../ChatStorage.jsx";
import { ArtifactErrorBoundary } from "../../chat/ArtifactCardsAndSearchSources.jsx";
import { Trans } from "@lingui/react";
import { Tooltip } from "react-tooltip";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { UserMessageView } from "../UserMessageView.jsx";
import { ThinkingBlockView } from "../ThinkingBlockView.jsx";
import { WebsearchCallsBlockView } from "../WebsearchCallsBlockView.jsx";
import { ToolUseDetailsButtonView } from "../ToolUseDetailsButtonView.jsx";
import { ResponseCitationsToggleButtonView } from "../ResponseCitationsToggleButtonView.jsx";
import { WebsearchSourcesButtonView } from "../WebsearchSourcesButtonView.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { GrayCaptionBlock } from "../../components/common/GrayCaptionBlock.jsx";
import { GrayItalicNote } from "../../components/common/GrayItalicNote.jsx";
export function ResponseBlock({
  message,
  showAvatar,
  selectMode,
  isPinned,
  renderOnlyPart,
  responseSelected,
  contentWidth,
  onResponseSelected,
  invisibleAvatar,
  renderAvatar,
  isEditting,
  showActions,
  inView,
  index,
  tn: tn2,
  tx: tx2,
  onRegenerateMessage,
  tp: tp2,
  audioEnabled,
  ts: ts2,
  showRaw,
  setShowRaw,
  onDeleteMessage,
  onEditMessage,
  e0: callback,
  setPlayOnMount,
  te: te2,
  onPinMessage,
  onForkChat,
  showTimestamp,
  tr: tr2,
  disabled,
  onlyShowActions,
  changeExcludeContextStatus,
  onToggleSelectMode,
  ref,
  fontSize,
  generalInstructions,
  eV: eV2,
  th: th2,
  divRef,
  eq: eq2,
  showThinkingBlock,
  tu: tu2,
  showPinArtifact,
  artifactsPinned,
  td: td2,
  artifactVersion,
  onArtifactSelect,
  tl: tl2,
  ti: ti2,
  onShareArtifact,
  eK: eK2,
  ez: ez2,
  tt: tt2,
  tm: tm2,
  functionInfo,
  ta: ta2,
  to: to2,
  getToolResultMessage,
  lookupPluginByCallParam,
  onToolCallClick,
  eQ: eQ2,
  onSpeechSettingClick,
  playOnMount,
  speechSettings,
  e7: list,
  onWebSearchSourcesClick,
  onSetMessageThreadIndex,
  tf: tf2,
  eW: eW2,
  eG: eG2,
  e8: list2,
}) {
  return (
    <ArtifactErrorBoundary>
      <div
        data-element-id="response-block"
        data-element-key={message.uuid}
        data-message-role={message.role}
        className={joinClassNames2(
          (showAvatar && !selectMode) || selectMode ? "ps-12" : "ps-2",
          "pe-2 relative response-block scroll-mt-32 py-2 group",
          message.contextClearedAt && !selectMode ? "opacity-50" : "",
          isPinned
            ? "bg-yellow-50 hover:bg-yellow-50 dark:bg-opacity-10 dark:bg-yellow-300 is-pinned my-6"
            : renderOnlyPart !== "thinking"
              ? "hover:bg-[rgba(0,0,0,0.02)] dark:hover:bg-white/5"
              : "",
          selectMode && responseSelected
            ? "bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-50 dark:hover:bg-blue-900/20"
            : "",
          selectMode ? "cursor-pointer" : " rounded-2xl",
          "mx-auto transition-all",
        )}
        style={{
          maxWidth: contentWidth,
        }}
        onClick={
          selectMode
            ? () =>
                onResponseSelected?.({
                  messageUUID: message.uuid,
                  selected: !responseSelected,
                })
            : undefined
        }
      >
        {selectMode ? (
          <div
            data-element-id="response-select-panel"
            className="absolute top-2 start-2 z-10"
            onClick={(event) => event.stopPropagation()}
          >
            <LabeledCheckbox
              data-element-id="response-select-checkbox"
              checked={responseSelected}
              onChange={() => {
                onResponseSelected?.({
                  messageUUID: message.uuid,
                  selected: !responseSelected,
                });
              }}
              containerClassName="relative z-10"
            />
          </div>
        ) : null}
        {isPinned && (
          <PinFilledIcon
            data-element-id="push-pin-symbol"
            className="w-5 h-5 me-2 text-yellow-500 absolute end-1 -top-2.5 rotate-45"
          />
        )}
        {!showAvatar || invisibleAvatar || selectMode ? null : (
          <div
            data-element-id="chat-avatar-container"
            className={joinClassNames2("absolute top-2 start-2")}
          >
            {renderAvatar?.(message)}
          </div>
        )}
        {!isEditting && showActions && !selectMode && inView ? (
          <MessageItem
            index={index}
            textContent={tn2}
            showRegenerate={tx2 && !!onRegenerateMessage}
            showEdit={tx2}
            editDisabled={tp2}
            showCopy={
              message.type !== "attachment" &&
              message.type !== "tool-response" &&
              tn2.length
            }
            showRawButton={message.role === "assistant"}
            showPlayButton={message.role === "assistant" && audioEnabled && ts2}
            showRaw={showRaw}
            setShowRaw={setShowRaw}
            showDeleteButton={message.role !== "system"}
            onDelete={onDeleteMessage}
            onEditMessage={onEditMessage}
            onPlay={() => {
              callback(true);
              setPlayOnMount(true);
              te2.current?.play();
            }}
            showPin={message.role !== "system"}
            pinned={isPinned}
            onPin={onPinMessage}
            onForkChat={onForkChat}
            message={message}
            showTimestamp={showTimestamp}
            pinMessageToUrl={tr2}
            onlyShowActions={disabled ? ["copy"] : onlyShowActions}
            onRegenerateMessage={onRegenerateMessage}
            changeExcludeContextStatus={changeExcludeContextStatus}
            selectMode={selectMode}
            onToggleSelectMode={onToggleSelectMode}
            key={index}
          />
        ) : null}
        <Stack ref={ref} fullWidth>
          {message.role === "user" ? (
            <ReactJsxRuntime.Fragment>
              {message.type === "attachment" ? (
                <div>
                  <Stack
                    textSize="sm"
                    className="text-gray-500"
                    layout="row"
                    align="start"
                    justify="start"
                    gap="2"
                  >
                    <div className="w-9 h-9 bg-gray-200 dark:bg-gray-700 rounded-md flex items-center justify-center flex-shrink-0">
                      <PaperclipIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <Stack weight="semibold">
                        {message.metadata?.name ? (
                          <span>{message.metadata?.name}</span>
                        ) : (
                          <span>
                            <Trans id="wVeekH" />
                          </span>
                        )}
                      </Stack>
                      {message.metadata ? (
                        <GrayCaptionBlock>
                          <Trans
                            id="IPXOXm"
                            values={{
                              0: message.metadata.characters,
                            }}
                          />
                          {", "}
                          <Trans
                            id="G1lxoh"
                            values={{
                              0: message.metadata.estimatedTokens,
                            }}
                          />
                        </GrayCaptionBlock>
                      ) : null}
                    </div>
                  </Stack>
                </div>
              ) : (
                <UserMessageView
                  fontSize={fontSize}
                  isEditting={isEditting}
                  generalInstructions={generalInstructions}
                  content={message.content}
                />
              )}
              {isEditting ? (
                <ReactJsxRuntime.Fragment>
                  <Stack
                    my="2"
                    className="text-slate-600 dark:text-slate-400"
                    textSize="xs"
                    weight="normal"
                  >
                    <Trans id="1w2Cpf" />
                  </Stack>
                  <button
                    data-element-id="fork-chat-button"
                    onClick={() =>
                      onForkChat(index, {
                        defaultEditting: true,
                      })
                    }
                    className="dark:bg-white dark:text-slate-900 dark:hover:bg-white/80 dark:active:bg-white/75 focus-visible:outline-offset-2 focus-visible:outline-slate-500 hover:bg-slate-900/80 active:bg-slate-900/75 h-9 text-center text-white text-sm font-semibold leading-5 ps-2.5 pe-3.5 bg-slate-900 rounded-lg fork-chat-button inline-flex items-center justify-center transition-all group space-x-1.5"
                  >
                    <BranchSplitIcon className="w-[18px] h-[18px]" />
                    <span>
                      <Trans id="JRJf8U" />
                    </span>
                  </button>
                  <Tooltip anchorSelect=".fork-chat-button" place="top">
                    <Trans id="d9HU83" />
                  </Tooltip>
                </ReactJsxRuntime.Fragment>
              ) : null}
            </ReactJsxRuntime.Fragment>
          ) : showRaw ? (
            <div>
              {message.content !== null ? (
                <ReactJsxRuntime.Fragment>
                  <Stack className="text-gray-500" textSize="xs" mb="1">
                    <Trans id="Fi2lyo" />
                  </Stack>
                  <RawContentPreview rawContent={tn2} />
                </ReactJsxRuntime.Fragment>
              ) : null}
              {eV2 && message.function_call ? (
                <ReactJsxRuntime.Fragment>
                  <Stack className="text-gray-500" textSize="xs" mb="1">
                    <Trans
                      id="to1iY8"
                      values={{
                        functionCallName: th2,
                      }}
                      components={{
                        0: <code className="font-semibold" />,
                      }}
                    />
                  </Stack>
                  <RawContentPreview
                    rawContent={message.function_call?.arguments}
                  />
                </ReactJsxRuntime.Fragment>
              ) : null}
              {eV2 && message.tool_calls ? (
                <ReactJsxRuntime.Fragment>
                  <Stack className="text-gray-500" textSize="xs" mb="1">
                    <Trans id="d8cGhk" />
                  </Stack>
                  <RawContentPreview
                    rawContent={JSON.stringify(message.tool_calls, null, 2)}
                  />
                </ReactJsxRuntime.Fragment>
              ) : null}
            </div>
          ) : (
            <div
              ref={divRef}
              data-element-id="ai-response"
              data-message-uuid={message.uuid}
              dir="auto"
              className={joinClassNames2(
                "prose max-w-full dark:prose-invert break-words unicode-plaintext",
                {
                  small: "prose-sm",
                  medium: "prose-base leading-6",
                  large: "prose-lg",
                  extra: "prose-xl",
                  "2extra": "prose-2xl",
                }[fontSize] || "",
              )}
            >
              {eq2 && message.reasoning_content && showThinkingBlock ? (
                <ThinkingBlockView
                  durationSeconds={Math.round(
                    (message._reasoning_finish - message._reasoning_start) /
                      1e3,
                  )}
                  renderTextContent={tu2}
                  content={message.reasoning_content}
                />
              ) : null}
              {message.type === "tool-response" ? (
                showPinArtifact &&
                artifactsPinned &&
                isHtmlOrMarkdownToolMessage(message) ? (
                  <ArtifactCardsAndSearchSources_ArtifactCardsAndSearchSources_f
                    plugin={td2}
                    version={artifactVersion}
                    onClick={() => onArtifactSelect(message.uuid)}
                  />
                ) : message.format === "markdown" ||
                  message.pluginResponse?.type === "render_markdown" ||
                  message.pluginResponse?.type === "markdown" ? (
                  <MathRenderer
                    remarkPlugins={REMARK_PLUGINS}
                    rehypePlugins={REHYPE_PLUGINS}
                    components={tl2}
                  >
                    {(
                      message.pluginResponse?.data ||
                      message.content ||
                      ""
                    ).replace(
                      /\{\{FORMAT_NOTE\}\}[\s\S]*\{\{\/FORMAT_NOTE\}\}$/,
                      "",
                    )}
                  </MathRenderer>
                ) : message.format === "html" ||
                  message.pluginResponse?.type === "render_html" ||
                  message.pluginResponse?.type === "html" ? (
                  <ArtifactPreviewAndToolbar
                    pluginName={message.name}
                    data={
                      message.pluginResponse?.type === "render_html"
                        ? {
                            source: message.pluginResponse?.data,
                            options: message.pluginResponse?.options,
                            inputParams: message.pluginResponse?.inputParams,
                          }
                        : message.pluginResponse?.data
                    }
                    onPinArtifact={showPinArtifact ? ti2 : undefined}
                    onShareArtifact={onShareArtifact}
                  />
                ) : message.pluginResponse?.type === "cards" ? (
                  <ArtifactCards
                    title={message.pluginResponse?.data?.title}
                    cards={message.pluginResponse?.data?.cards}
                  />
                ) : (
                  <details>
                    <summary className="hover:underline cursor-pointer font-semibold text-gray-500 text-sm">
                      <span>
                        <Trans id="RD6AE9" />
                      </span>
                      <Stack
                        truncate
                        className="italic"
                        textSize="xs"
                        fullWidth
                        weight="normal"
                      >
                        {typeof message.content == "string"
                          ? message.content
                          : JSON.stringify(message.content)}
                      </Stack>
                    </summary>
                    {Array.isArray(message.content) ? (
                      <Stack my="4" space="2">
                        {message.content.map((item, index2) => (
                          <BlockView block={item} key={index2} />
                        ))}
                      </Stack>
                    ) : (
                      <RawContentPreview
                        rawContent={tn2.replace("<<<<<<\n", "").trim()}
                      />
                    )}
                  </details>
                )
              ) : (
                <ReactJsxRuntime.Fragment>
                  {eK2 && message.webSearch?.calls?.length ? (
                    <WebsearchCallsBlockView calls={message.webSearch.calls} />
                  ) : null}
                  {message.content && (ez2 || eq2 || eK2) ? (
                    Array.isArray(message.content) ? (
                      tt2.map(tm2)
                    ) : ez2 ? (
                      tu2(tn2)
                    ) : null
                  ) : message.function_call || message.tool_calls ? null : (
                    <GrayItalicNote> </GrayItalicNote>
                  )}
                  <Stack
                    data-element-id="additional-actions-of-response-container"
                    layout="column"
                    align="start"
                    justify="center"
                    gap="4"
                    className="empty:min-h-0 min-h-8"
                  >
                    {eV2 && message.function_call ? (
                      <Stack
                        layout="row"
                        align="start"
                        justify="start"
                        gap="2"
                        fullWidth
                      >
                        <div className="w-9 h-9 bg-gray-200 rounded-md  flex-none flex items-center justify-center text-gray-500 transition-all group active:bg-gray-200 dark:bg-gray-700 overflow-hidden">
                          <PluginIcon size="regular" plugin={functionInfo} />
                        </div>
                        <Stack
                          textSize="xs"
                          className="text-slate-600 dark:text-slate-400"
                          truncate
                          fullWidth
                        >
                          <div>
                            <Trans
                              id="fgipLP"
                              values={{
                                0: functionInfo?.title,
                              }}
                              components={{
                                0: <code className="font-semibold" />,
                              }}
                            />
                          </div>
                          <Stack fullWidth truncate>
                            <i>{ta2}</i>
                          </Stack>
                        </Stack>
                      </Stack>
                    ) : null}
                    {eV2 &&
                    message.tool_calls &&
                    Array.isArray(message.tool_calls)
                      ? message.tool_calls
                          .filter((tool_call) => to2(tool_call))
                          .map((item, index2) => {
                            let toolResultMessage =
                                getToolResultMessage?.(item),
                              hasError = toolResultMessage?.format === "error";
                            return (
                              <ToolUseDetailsButtonView
                                toolCall={item}
                                hasError={hasError}
                                lookupPluginByCallParam={
                                  lookupPluginByCallParam
                                }
                                onToolCallClick={() => {
                                  onToolCallClick?.({
                                    toolCall: item,
                                    message,
                                  });
                                }}
                                key={index2}
                              />
                            );
                          })
                      : null}
                    {audioEnabled && eQ2 && ts2 ? (
                      <SpeechPlayer
                        onSettingClick={onSpeechSettingClick}
                        content={tn2}
                        playOnMount={playOnMount}
                        ref={te2}
                        speechSettings={speechSettings}
                      />
                    ) : null}
                  </Stack>
                </ReactJsxRuntime.Fragment>
              )}
              {ez2 && message.citations?.length ? (
                <Stack data-element-id="citations-block" mt="2">
                  <ResponseCitationsToggleButtonView
                    citations={message.citations}
                  />
                </Stack>
              ) : null}
              {ez2 && list.length && showActions ? (
                <WebsearchSourcesButtonView
                  sources={list}
                  onClick={() =>
                    onWebSearchSourcesClick
                      ? onWebSearchSourcesClick({
                          sources: list,
                        })
                      : null
                  }
                />
              ) : null}
            </div>
          )}
          {message.threads?.length ? (
            <Stack
              layout="row"
              align="center"
              justify="start"
              gap="1"
              textSize="sm"
              mt="2"
              className={joinClassNames2(
                "text-gray-500 -ms-10 sm:ms-0",
                disabled || message.contextClearedAt
                  ? "opacity-50 pointer-events-none"
                  : "",
              )}
            >
              <button
                data-element-id="response-thread-previous-button"
                type="button"
                onClick={() =>
                  onSetMessageThreadIndex?.({
                    message,
                    threadIndex: tf2 - 1,
                  })
                }
                disabled={disabled || message.contextClearedAt}
              >
                <ChevronRightIcon className="w-4 h-4 rotate-180" />
              </button>{" "}
              <span>
                {tf2 + 1}
                {" / "}
                {message.threads.length + 1}
              </span>
              <button
                data-element-id="response-thread-next-button"
                type="button"
                disabled={disabled || message.contextClearedAt}
                onClick={() =>
                  onSetMessageThreadIndex?.({
                    message,
                    threadIndex: tf2,
                  })
                }
              >
                <ChevronRightIcon className="w-4 h-4" />
              </button>{" "}
            </Stack>
          ) : null}
        </Stack>
        {eW2 ? <ResponseTruncatedNotice reason={eW2} /> : null}
        {eG2 && message.finish === "incomplete" ? <MessageContentView /> : null}
      </div>
      {list.length > 0 || list2.length > 0 ? (
        <SearchSourcesPopover
          containerRef={divRef}
          webSearchSources={list}
          fileAttachments={list2}
        />
      ) : null}
    </ArtifactErrorBoundary>
  );
}
