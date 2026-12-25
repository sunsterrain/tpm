import { ChevronRightIcon } from "../../icons/ChevronRightIcon.jsx";
import { PinFilledIcon } from "../../icons/PinFilledIcon.jsx";
import { LabeledCheckbox } from "../../ui/LabeledCheckbox.jsx";
import {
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
import { UserMessageView } from "../UserMessageView.jsx";
import { ThinkingBlockView } from "../ThinkingBlockView.jsx";
import { WebsearchCallsBlockView } from "../WebsearchCallsBlockView.jsx";
import { ToolUseDetailsButton } from "../ToolUseDetailsButton.jsx";
import { ResponseCitationsToggleButton } from "../ResponseCitationsToggleButton.jsx";
import { WebsearchSourcesButton } from "../WebsearchSourcesButton.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { GrayCaptionBlock } from "../../components/common/GrayCaptionBlock.jsx";
import { GrayItalicNote } from "../../components/common/GrayItalicNote.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import { Box } from "../../components/ui/Box.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { SummaryLine } from "../../components/ui/SummaryLine.jsx";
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
  rawContent,
  isMissing: showEdit,
  onRegenerateMessage,
  matches: editDisabled,
  audioEnabled,
  isMissing2,
  showRaw,
  setShowRaw,
  onDeleteMessage,
  onEditMessage,
  setState,
  setPlayOnMount,
  speechPlayerRef,
  onPinMessage,
  onForkChat,
  showTimestamp,
  pinMessageToUrl,
  disabled,
  onlyShowActions,
  changeExcludeContextStatus,
  onToggleSelectMode,
  ref: stackRef,
  fontSize,
  generalInstructions,
  isMissing3,
  name,
  divRef: containerRef,
  isMissing4,
  showThinkingBlock,
  renderTextContent,
  showPinArtifact,
  artifactsPinned,
  plugin,
  artifactVersion,
  onArtifactSelect,
  components,
  handlePinArtifact,
  onShareArtifact,
  isMissing5,
  isMissing6,
  getContent,
  renderBlock,
  functionInfo,
  toolArgumentsText,
  to,
  getToolResultMessage,
  lookupPluginByCallParam,
  onToolCallClick,
  showAudio,
  onSpeechSettingClick,
  playOnMount,
  speechSettings,
  sources,
  onWebSearchSourcesClick,
  onSetMessageThreadIndex,
  amount: threadIndex,
  reason,
  isTruncated,
  fileAttachments,
}) {
  return (
    <ArtifactErrorBoundary>
      <Box
        data-element-id="response-block"
        data-element-key={message.uuid}
        data-message-role={message.role}
        position="relative"
        mx="auto"
        py="2"
        group
        transition="all"
        pe="2"
        ps={(showAvatar && !selectMode) || selectMode ? "12" : "2"}
        opacity={message.contextClearedAt && !selectMode ? "half" : undefined}
        cursor={selectMode ? "pointer" : undefined}
        rounded={selectMode ? undefined : "2xl"}
        className={joinClassNames(
          "response-block scroll-mt-32",
          selectMode && responseSelected
            ? "bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-50 dark:hover:bg-blue-900/20"
            : "",
          isPinned
            ? "bg-yellow-50 hover:bg-yellow-50 dark:bg-opacity-10 dark:bg-yellow-300 is-pinned my-6"
            : renderOnlyPart !== "thinking"
              ? "hover:bg-[rgba(0,0,0,0.02)] dark:hover:bg-white/5"
              : "",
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
          <Box
            data-element-id="response-select-panel"
            position="absolute"
            layer="10"
            edge="top2"
            className="start-2"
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
          </Box>
        ) : null}
        {isPinned && (
          <PinFilledIcon
            data-element-id="push-pin-symbol"
            className="w-5 h-5 me-2 text-yellow-500 absolute end-1 -top-2.5 rotate-45"
          />
        )}
        {!showAvatar || invisibleAvatar || selectMode ? null : (
          <Box
            data-element-id="chat-avatar-container"
            position="absolute"
            edge="top2"
            className="start-2"
          >
            {renderAvatar?.(message)}
          </Box>
        )}
        {!isEditting && showActions && !selectMode && inView ? (
          <MessageItem
            index={index}
            textContent={rawContent}
            showRegenerate={showEdit && !!onRegenerateMessage}
            showEdit={showEdit}
            editDisabled={editDisabled}
            showCopy={
              message.type !== "attachment" &&
              message.type !== "tool-response" &&
              rawContent.length
            }
            showRawButton={message.role === "assistant"}
            showPlayButton={
              message.role === "assistant" && audioEnabled && isMissing2
            }
            showRaw={showRaw}
            setShowRaw={setShowRaw}
            showDeleteButton={message.role !== "system"}
            onDelete={onDeleteMessage}
            onEditMessage={onEditMessage}
            onPlay={() => {
              setState(true);
              setPlayOnMount(true);
              speechPlayerRef.current?.play();
            }}
            showPin={message.role !== "system"}
            pinned={isPinned}
            onPin={onPinMessage}
            onForkChat={onForkChat}
            message={message}
            showTimestamp={showTimestamp}
            pinMessageToUrl={pinMessageToUrl}
            onlyShowActions={disabled ? ["copy"] : onlyShowActions}
            onRegenerateMessage={onRegenerateMessage}
            changeExcludeContextStatus={changeExcludeContextStatus}
            selectMode={selectMode}
            onToggleSelectMode={onToggleSelectMode}
            key={index}
          />
        ) : null}
        <Stack ref={stackRef} fullWidth>
          {message.role === "user" ? (
            <>
              {message.type === "attachment" ? (
                <div>
                  <Row
                    textSize="sm"
                    tone="captionGray"
                    align="start"
                    justify="start"
                    gap="2"
                  >
                    <Stack
                      fill="gray"
                      box="9"
                      layout="row"
                      align="center"
                      justify="center"
                      rounded="md"
                      shrinkNone
                    >
                      <PaperclipIcon className="w-4 h-4" />
                    </Stack>
                    <div>
                      <Stack weight="semibold">
                        {message.metadata?.name ? (
                          <span>{message.metadata?.name}</span>
                        ) : (
                          <span>
                            <Trans id="wVeekH" /* Document Attached */ />
                          </span>
                        )}
                      </Stack>
                      {message.metadata ? (
                        <GrayCaptionBlock>
                          <Trans
                            id="IPXOXm"
                            /* {0} characters */ values={{
                              0: message.metadata.characters,
                            }}
                          />
                          {", "}
                          <Trans
                            id="G1lxoh"
                            /* ~{0} tokens */ values={{
                              0: message.metadata.estimatedTokens,
                            }}
                          />
                        </GrayCaptionBlock>
                      ) : null}
                    </div>
                  </Row>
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
                <>
                  <Stack my="2" tone="body" textSize="xs" weight="normal">
                    <Trans
                      id="1w2Cpf" /* If you want to preserve this conversation, you can start a new chat from this point. */
                    />
                  </Stack>
                  <Button
                    data-element-id="fork-chat-button"
                    onClick={() =>
                      onForkChat(index, {
                        defaultEditting: true,
                      })
                    }
                    variant="ink"
                    layout="inlineCenter"
                    slateOutline
                    rounded="lg"
                    weight="semibold"
                    transition="all"
                    scale="sm"
                    align="center"
                    outlineOffset
                    group
                    ps="2.5"
                    h="9"
                    leading="5"
                    className="pe-3.5 fork-chat-button space-x-1.5"
                  >
                    <BranchSplitIcon className="w-[18px] h-[18px]" />
                    <span>
                      <Trans id="JRJf8U" /* Fork Chat */ />
                    </span>
                  </Button>
                  <Tooltip anchorSelect=".fork-chat-button" place="top">
                    <Trans id="d9HU83" /* Start a new chat from here */ />
                  </Tooltip>
                </>
              ) : null}
            </>
          ) : showRaw ? (
            <div>
              {message.content !== null ? (
                <>
                  <Stack tone="captionGray" textSize="xs" mb="1">
                    <Trans id="Fi2lyo" /* Raw response: */ />
                  </Stack>
                  <RawContentPreview rawContent={rawContent} />
                </>
              ) : null}
              {isMissing3 && message.function_call ? (
                <>
                  <Stack tone="captionGray" textSize="xs" mb="1">
                    <Trans
                      id="to1iY8"
                      /* Function Call: <0>{functionCallName}</0> */ values={{
                        functionCallName: name,
                      }}
                      components={{
                        0: <code className="font-semibold" />,
                      }}
                    />
                  </Stack>
                  <RawContentPreview
                    rawContent={message.function_call?.arguments}
                  />
                </>
              ) : null}
              {isMissing3 && message.tool_calls ? (
                <>
                  <Stack tone="captionGray" textSize="xs" mb="1">
                    <Trans id="d8cGhk" /* Tool Call: */ />
                  </Stack>
                  <RawContentPreview
                    rawContent={JSON.stringify(message.tool_calls, null, 2)}
                  />
                </>
              ) : null}
            </div>
          ) : (
            <div
              ref={containerRef}
              data-element-id="ai-response"
              data-message-uuid={message.uuid}
              dir="auto"
              className={joinClassNames(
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
              {isMissing4 && message.reasoning_content && showThinkingBlock ? (
                <ThinkingBlockView
                  durationSeconds={Math.round(
                    (message._reasoning_finish - message._reasoning_start) /
                      1e3,
                  )}
                  renderTextContent={renderTextContent}
                  content={message.reasoning_content}
                />
              ) : null}
              {message.type === "tool-response" ? (
                showPinArtifact &&
                artifactsPinned &&
                isHtmlOrMarkdownToolMessage(message) ? (
                  <ArtifactCardsAndSearchSources_ArtifactCardsAndSearchSources_f
                    plugin={plugin}
                    version={artifactVersion}
                    onClick={() => onArtifactSelect(message.uuid)}
                  />
                ) : message.format === "markdown" ||
                  message.pluginResponse?.type === "render_markdown" ||
                  message.pluginResponse?.type === "markdown" ? (
                  <MathRenderer
                    remarkPlugins={REMARK_PLUGINS}
                    rehypePlugins={REHYPE_PLUGINS}
                    components={components}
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
                    onPinArtifact={
                      showPinArtifact ? handlePinArtifact : undefined
                    }
                    onShareArtifact={onShareArtifact}
                  />
                ) : message.pluginResponse?.type === "cards" ? (
                  <ArtifactCards
                    title={message.pluginResponse?.data?.title}
                    cards={message.pluginResponse?.data?.cards}
                  />
                ) : (
                  <details>
                    <SummaryLine
                      tone="captionGray"
                      scale="sm"
                      weight="semibold"
                      cursor="pointer"
                      underlineOnHover
                    >
                      <span>
                        <Trans id="RD6AE9" /* Result */ />
                      </span>
                      <Stack
                        truncate
                        italic
                        textSize="xs"
                        fullWidth
                        weight="normal"
                      >
                        {typeof message.content == "string"
                          ? message.content
                          : JSON.stringify(message.content)}
                      </Stack>
                    </SummaryLine>
                    {Array.isArray(message.content) ? (
                      <Stack my="4" space="2">
                        {message.content.map((block, index) => (
                          <BlockView block={block} key={index} />
                        ))}
                      </Stack>
                    ) : (
                      <RawContentPreview
                        rawContent={rawContent.replace("<<<<<<\n", "").trim()}
                      />
                    )}
                  </details>
                )
              ) : (
                <>
                  {isMissing5 && message.webSearch?.calls?.length ? (
                    <WebsearchCallsBlockView calls={message.webSearch.calls} />
                  ) : null}
                  {message.content &&
                  (isMissing6 || isMissing4 || isMissing5) ? (
                    Array.isArray(message.content) ? (
                      getContent.map(renderBlock)
                    ) : isMissing6 ? (
                      renderTextContent(rawContent)
                    ) : null
                  ) : message.function_call || message.tool_calls ? null : (
                    <GrayItalicNote> </GrayItalicNote>
                  )}
                  <Column
                    data-element-id="additional-actions-of-response-container"
                    align="start"
                    justify="center"
                    gap="4"
                    className="empty:min-h-0 min-h-8"
                  >
                    {isMissing3 && message.function_call ? (
                      <Row align="start" justify="start" gap="2" fullWidth>
                        <Stack
                          fill="gray"
                          box="9"
                          layout="row"
                          align="center"
                          justify="center"
                          rounded="md"
                          overflow="hidden"
                          group
                          tone="captionGray"
                          transition="all"
                          fixedSize
                          className="active:bg-gray-200"
                        >
                          <PluginIcon size="regular" plugin={functionInfo} />
                        </Stack>
                        <Stack textSize="xs" tone="body" truncate fullWidth>
                          <div>
                            <Trans
                              id="fgipLP"
                              /* Using <0>{0}</0>... */ values={{
                                0: functionInfo?.title,
                              }}
                              components={{
                                0: <code className="font-semibold" />,
                              }}
                            />
                          </div>
                          <Stack fullWidth truncate>
                            <i>{toolArgumentsText}</i>
                          </Stack>
                        </Stack>
                      </Row>
                    ) : null}
                    {isMissing3 &&
                    message.tool_calls &&
                    Array.isArray(message.tool_calls)
                      ? message.tool_calls
                          .filter((tool_call) => to(tool_call))
                          .map((toolCall, index) => {
                            const toolResultMessage =
                              getToolResultMessage?.(toolCall);
                            const hasError =
                              toolResultMessage?.format === "error";
                            return (
                              <ToolUseDetailsButton
                                toolCall={toolCall}
                                hasError={hasError}
                                lookupPluginByCallParam={
                                  lookupPluginByCallParam
                                }
                                onToolCallClick={() => {
                                  onToolCallClick?.({
                                    toolCall,
                                    message,
                                  });
                                }}
                                key={index}
                              />
                            );
                          })
                      : null}
                    {audioEnabled && showAudio && isMissing2 ? (
                      <SpeechPlayer
                        onSettingClick={onSpeechSettingClick}
                        content={rawContent}
                        playOnMount={playOnMount}
                        ref={speechPlayerRef}
                        speechSettings={speechSettings}
                      />
                    ) : null}
                  </Column>
                </>
              )}
              {isMissing6 && message.citations?.length ? (
                <Stack data-element-id="citations-block" mt="2">
                  <ResponseCitationsToggleButton
                    citations={message.citations}
                  />
                </Stack>
              ) : null}
              {isMissing6 && sources.length && showActions ? (
                <WebsearchSourcesButton
                  sources={sources}
                  onClick={() =>
                    onWebSearchSourcesClick
                      ? onWebSearchSourcesClick({
                          sources,
                        })
                      : null
                  }
                />
              ) : null}
            </div>
          )}
          {message.threads?.length ? (
            <Row
              justify="start"
              gap="1"
              textSize="sm"
              mt="2"
              tone="captionGray"
              clickThrough={disabled || message.contextClearedAt}
              opacity={
                disabled || message.contextClearedAt ? "half" : undefined
              }
              className="-ms-10 sm:ms-0"
            >
              <button
                data-element-id="response-thread-previous-button"
                type="button"
                onClick={() =>
                  onSetMessageThreadIndex?.({
                    message,
                    threadIndex: threadIndex - 1,
                  })
                }
                disabled={disabled || message.contextClearedAt}
              >
                <ChevronRightIcon className="w-4 h-4 rotate-180" />
              </button>{" "}
              <span>
                {threadIndex + 1}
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
                    threadIndex,
                  })
                }
              >
                <ChevronRightIcon className="w-4 h-4" />
              </button>{" "}
            </Row>
          ) : null}
        </Stack>
        {reason ? <ResponseTruncatedNotice reason={reason} /> : null}
        {isTruncated && message.finish === "incomplete" ? (
          <MessageContentView />
        ) : null}
      </Box>
      {sources.length > 0 || fileAttachments.length > 0 ? (
        <SearchSourcesPopover
          containerRef={containerRef}
          webSearchSources={sources}
          fileAttachments={fileAttachments}
        />
      ) : null}
    </ArtifactErrorBoundary>
  );
}
