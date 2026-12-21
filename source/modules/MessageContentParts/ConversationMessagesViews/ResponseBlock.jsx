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
export function renderResponseBlock({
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
  tn,
  tx,
  onRegenerateMessage,
  tp,
  audioEnabled,
  ts,
  showRaw,
  setShowRaw,
  onDeleteMessage,
  onEditMessage,
  e0,
  setPlayOnMount,
  te,
  onPinMessage,
  onForkChat,
  showTimestamp,
  tr,
  disabled,
  onlyShowActions,
  changeExcludeContextStatus,
  onToggleSelectMode,
  ref,
  fontSize,
  generalInstructions,
  eV,
  th,
  divRef,
  eq,
  showThinkingBlock,
  tu,
  showPinArtifact,
  artifactsPinned,
  td,
  artifactVersion,
  onArtifactSelect,
  tl,
  ti,
  onShareArtifact,
  eK,
  ez,
  tt,
  tm,
  functionInfo,
  ta,
  to,
  getToolResultMessage,
  lookupPluginByCallParam,
  onToolCallClick,
  eQ,
  onSpeechSettingClick,
  playOnMount,
  speechSettings,
  e7,
  onWebSearchSourcesClick,
  onSetMessageThreadIndex,
  tf,
  eW,
  eG,
  e8,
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
            : "thinking" !== renderOnlyPart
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
            : void 0
        }
      >
        {selectMode ? (
          <div
            data-element-id="response-select-panel"
            className="absolute top-2 start-2 z-10"
            onClick={(e) => e.stopPropagation()}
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
            textContent={tn}
            showRegenerate={tx && !!onRegenerateMessage}
            showEdit={tx}
            editDisabled={tp}
            showCopy={
              "attachment" !== message.type &&
              "tool-response" !== message.type &&
              tn.length
            }
            showRawButton={"assistant" === message.role}
            showPlayButton={"assistant" === message.role && audioEnabled && ts}
            showRaw={showRaw}
            setShowRaw={setShowRaw}
            showDeleteButton={"system" !== message.role}
            onDelete={onDeleteMessage}
            onEditMessage={onEditMessage}
            onPlay={() => {
              e0(true);
              setPlayOnMount(true);
              te.current?.play();
            }}
            showPin={"system" !== message.role}
            pinned={isPinned}
            onPin={onPinMessage}
            onForkChat={onForkChat}
            message={message}
            showTimestamp={showTimestamp}
            pinMessageToUrl={tr}
            onlyShowActions={disabled ? ["copy"] : onlyShowActions}
            onRegenerateMessage={onRegenerateMessage}
            changeExcludeContextStatus={changeExcludeContextStatus}
            selectMode={selectMode}
            onToggleSelectMode={onToggleSelectMode}
            key={index}
          />
        ) : null}
        <div ref={ref} className="w-full">
          {"user" === message.role ? (
            <ReactJsxRuntime.Fragment>
              {"attachment" === message.type ? (
                <div>
                  <div className="text-sm text-gray-500 flex items-start justify-start gap-2">
                    <div className="w-9 h-9 bg-gray-200 dark:bg-gray-700 rounded-md flex items-center justify-center flex-shrink-0">
                      <PaperclipIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-semibold ">
                        {message.metadata?.name ? (
                          <span>{message.metadata?.name}</span>
                        ) : (
                          <span>
                            <Trans id="wVeekH" />
                          </span>
                        )}
                      </div>
                      {message.metadata ? (
                        <div className="text-xs text-gray-500">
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
                        </div>
                      ) : null}
                    </div>
                  </div>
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
                  <div className="my-2 text-slate-600 dark:text-slate-400 text-xs font-normal">
                    <Trans id="1w2Cpf" />
                  </div>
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
              {null !== message.content ? (
                <ReactJsxRuntime.Fragment>
                  <div className="text-gray-500 text-xs mb-1">
                    <Trans id="Fi2lyo" />
                  </div>
                  <RawContentPreview rawContent={tn} />
                </ReactJsxRuntime.Fragment>
              ) : null}
              {eV && message.function_call ? (
                <ReactJsxRuntime.Fragment>
                  <div className="text-gray-500 text-xs mb-1">
                    <Trans
                      id="to1iY8"
                      values={{
                        functionCallName: th,
                      }}
                      components={{
                        0: <code className="font-semibold" />,
                      }}
                    />
                  </div>
                  <RawContentPreview
                    rawContent={message.function_call?.arguments}
                  />
                </ReactJsxRuntime.Fragment>
              ) : null}
              {eV && message.tool_calls ? (
                <ReactJsxRuntime.Fragment>
                  <div className="text-gray-500 text-xs mb-1">
                    <Trans id="d8cGhk" />
                  </div>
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
              {eq && message.reasoning_content && showThinkingBlock ? (
                <ThinkingBlockView
                  durationSeconds={Math.round(
                    (message._reasoning_finish - message._reasoning_start) /
                      1e3,
                  )}
                  renderTextContent={tu}
                  content={message.reasoning_content}
                />
              ) : null}
              {"tool-response" === message.type ? (
                showPinArtifact &&
                artifactsPinned &&
                isHtmlOrMarkdownToolMessage(message) ? (
                  <ArtifactCardsAndSearchSources_ArtifactCardsAndSearchSources_f
                    plugin={td}
                    version={artifactVersion}
                    onClick={() => onArtifactSelect(message.uuid)}
                  />
                ) : "markdown" === message.format ||
                  message.pluginResponse?.type === "render_markdown" ||
                  message.pluginResponse?.type === "markdown" ? (
                  <MathRenderer
                    remarkPlugins={REMARK_PLUGINS}
                    rehypePlugins={REHYPE_PLUGINS}
                    components={tl}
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
                ) : "html" === message.format ||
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
                    onPinArtifact={showPinArtifact ? ti : void 0}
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
                      <div className="truncate italic text-xs w-full font-normal">
                        {"string" == typeof message.content
                          ? message.content
                          : JSON.stringify(message.content)}
                      </div>
                    </summary>
                    {Array.isArray(message.content) ? (
                      <div className="my-4 space-y-2">
                        {message.content.map((e, n) => (
                          <BlockView block={e} key={n} />
                        ))}
                      </div>
                    ) : (
                      <RawContentPreview
                        rawContent={tn.replace("<<<<<<\n", "").trim()}
                      />
                    )}
                  </details>
                )
              ) : (
                <ReactJsxRuntime.Fragment>
                  {eK && message.webSearch?.calls?.length ? (
                    <WebsearchCallsBlockView calls={message.webSearch.calls} />
                  ) : null}
                  {message.content && (ez || eq || eK) ? (
                    Array.isArray(message.content) ? (
                      tt.map(tm)
                    ) : ez ? (
                      tu(tn)
                    ) : null
                  ) : message.function_call || message.tool_calls ? null : (
                    <i className="text-gray-500 text-xs"> </i>
                  )}
                  <div
                    data-element-id="additional-actions-of-response-container"
                    className="flex items-start empty:min-h-0 min-h-8 justify-center flex-col gap-4"
                  >
                    {eV && message.function_call ? (
                      <div className="flex items-start justify-start gap-2 w-full">
                        <div className="w-9 h-9 bg-gray-200 rounded-md  flex-none flex items-center justify-center text-gray-500 transition-all group active:bg-gray-200 dark:bg-gray-700 overflow-hidden">
                          <PluginIcon size="regular" plugin={functionInfo} />
                        </div>
                        <div className="text-xs text-slate-600 dark:text-slate-400 truncate w-full">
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
                          <div className="w-full truncate">
                            <i>{ta}</i>
                          </div>
                        </div>
                      </div>
                    ) : null}
                    {eV &&
                    message.tool_calls &&
                    Array.isArray(message.tool_calls)
                      ? message.tool_calls
                          .filter((e) => to(e))
                          .map((e, n) => {
                            let s = getToolResultMessage?.(e),
                              a = s?.format === "error";
                            return (
                              <ToolUseDetailsButtonView
                                toolCall={e}
                                hasError={a}
                                lookupPluginByCallParam={
                                  lookupPluginByCallParam
                                }
                                onToolCallClick={() => {
                                  onToolCallClick?.({
                                    toolCall: e,
                                    message,
                                  });
                                }}
                                key={n}
                              />
                            );
                          })
                      : null}
                    {audioEnabled && eQ && ts ? (
                      <SpeechPlayer
                        onSettingClick={onSpeechSettingClick}
                        content={tn}
                        playOnMount={playOnMount}
                        ref={te}
                        speechSettings={speechSettings}
                      />
                    ) : null}
                  </div>
                </ReactJsxRuntime.Fragment>
              )}
              {ez && message.citations?.length ? (
                <div data-element-id="citations-block" className="mt-2">
                  <ResponseCitationsToggleButtonView
                    citations={message.citations}
                  />
                </div>
              ) : null}
              {ez && e7.length && showActions ? (
                <WebsearchSourcesButtonView
                  sources={e7}
                  onClick={() =>
                    onWebSearchSourcesClick
                      ? onWebSearchSourcesClick({
                          sources: e7,
                        })
                      : null
                  }
                />
              ) : null}
            </div>
          )}
          {message.threads?.length ? (
            <div
              className={joinClassNames2(
                "flex items-center justify-start gap-1 text-sm text-gray-500 mt-2",
                "-ms-10 sm:ms-0",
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
                    threadIndex: tf - 1,
                  })
                }
                disabled={disabled || message.contextClearedAt}
              >
                <ChevronRightIcon className="w-4 h-4 rotate-180" />
              </button>{" "}
              <span>
                {tf + 1}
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
                    threadIndex: tf,
                  })
                }
              >
                <ChevronRightIcon className="w-4 h-4" />
              </button>{" "}
            </div>
          ) : null}
        </div>
        {eW ? <ResponseTruncatedNotice reason={eW} /> : null}
        {eG && "incomplete" === message.finish ? <MessageContentView /> : null}
      </div>
      {e7.length > 0 || e8.length > 0 ? (
        <SearchSourcesPopover
          containerRef={divRef}
          webSearchSources={e7}
          fileAttachments={e8}
        />
      ) : null}
    </ArtifactErrorBoundary>
  );
}
