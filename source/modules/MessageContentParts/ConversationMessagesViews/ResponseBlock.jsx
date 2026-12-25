import { ChevronRightIcon } from "../../icons/ChevronRightIcon.jsx";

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

import { GrayCaptionBlock } from "../../components/common/GrayCaptionBlock.jsx";
import { GrayItalicNote } from "../../components/common/GrayItalicNote.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import { Box } from "../../components/ui/Box.jsx";

import {
  AdditionalActionsOfResponseContainerColumn,
  AttachedFilesTile,
  DocumentAttachedRow,
  ForkChatButton,
  MessageOneLinePreview,
  PluginResultTile,
  PreserveContentNote,
  PushPinSymbolPinFilledIcon,
  ResponseBlockCard,
  ResponseFooterRow,
  ResponseSelectPanel,
  ResultSummary,
  Using00Row,
  Using00Section,
} from "./ResponseBlockElements.jsx";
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
  showEdit,
  onRegenerateMessage,
  matches: editDisabled,
  audioEnabled,
  hasMessageText,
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
  rendersTools,
  name,
  divRef: containerRef,
  rendersThinking,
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
  rendersProviderTools,
  rendersContent,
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
      <ResponseBlockCard
        data-element-id="response-block"
        data-element-key={message.uuid}
        data-message-role={message.role}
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
          <ResponseSelectPanel
            data-element-id="response-select-panel"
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
          </ResponseSelectPanel>
        ) : null}
        {isPinned && (
          <PushPinSymbolPinFilledIcon data-element-id="push-pin-symbol" />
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
              message.role === "assistant" && audioEnabled && hasMessageText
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
                  <DocumentAttachedRow>
                    <AttachedFilesTile>
                      <PaperclipIcon className="w-4 h-4" />
                    </AttachedFilesTile>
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
                  </DocumentAttachedRow>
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
                  <PreserveContentNote>
                    <Trans
                      id="1w2Cpf" /* If you want to preserve this conversation, you can start a new chat from this point. */
                    />
                  </PreserveContentNote>
                  <ForkChatButton
                    data-element-id="fork-chat-button"
                    onClick={() =>
                      onForkChat(index, {
                        defaultEditting: true,
                      })
                    }
                  >
                    <BranchSplitIcon className="w-[18px] h-[18px]" />
                    <span>
                      <Trans id="JRJf8U" /* Fork Chat */ />
                    </span>
                  </ForkChatButton>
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
              {rendersTools && message.function_call ? (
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
              {rendersTools && message.tool_calls ? (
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
              {rendersThinking &&
              message.reasoning_content &&
              showThinkingBlock ? (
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
                    <ResultSummary>
                      <span>
                        <Trans id="RD6AE9" /* Result */ />
                      </span>
                      <MessageOneLinePreview>
                        {typeof message.content == "string"
                          ? message.content
                          : JSON.stringify(message.content)}
                      </MessageOneLinePreview>
                    </ResultSummary>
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
                  {rendersProviderTools && message.webSearch?.calls?.length ? (
                    <WebsearchCallsBlockView calls={message.webSearch.calls} />
                  ) : null}
                  {message.content &&
                  (rendersContent ||
                    rendersThinking ||
                    rendersProviderTools) ? (
                    Array.isArray(message.content) ? (
                      getContent.map(renderBlock)
                    ) : rendersContent ? (
                      renderTextContent(rawContent)
                    ) : null
                  ) : message.function_call || message.tool_calls ? null : (
                    <GrayItalicNote> </GrayItalicNote>
                  )}
                  <AdditionalActionsOfResponseContainerColumn data-element-id="additional-actions-of-response-container">
                    {rendersTools && message.function_call ? (
                      <Using00Row>
                        <PluginResultTile>
                          <PluginIcon size="regular" plugin={functionInfo} />
                        </PluginResultTile>
                        <Using00Section>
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
                        </Using00Section>
                      </Using00Row>
                    ) : null}
                    {rendersTools &&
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
                    {audioEnabled && showAudio && hasMessageText ? (
                      <SpeechPlayer
                        onSettingClick={onSpeechSettingClick}
                        content={rawContent}
                        playOnMount={playOnMount}
                        ref={speechPlayerRef}
                        speechSettings={speechSettings}
                      />
                    ) : null}
                  </AdditionalActionsOfResponseContainerColumn>
                </>
              )}
              {rendersContent && message.citations?.length ? (
                <Stack data-element-id="citations-block" mt="2">
                  <ResponseCitationsToggleButton
                    citations={message.citations}
                  />
                </Stack>
              ) : null}
              {rendersContent && sources.length && showActions ? (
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
            <ResponseFooterRow
              clickThrough={disabled || message.contextClearedAt}
              opacity={
                disabled || message.contextClearedAt ? "half" : undefined
              }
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
            </ResponseFooterRow>
          ) : null}
        </Stack>
        {reason ? <ResponseTruncatedNotice reason={reason} /> : null}
        {isTruncated && message.finish === "incomplete" ? (
          <MessageContentView />
        ) : null}
      </ResponseBlockCard>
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
