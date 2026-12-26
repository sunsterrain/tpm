import { Box } from "../../../../shared/ui/Box.jsx";
import { ResponseBlock } from "./ResponseBlock.jsx";
import { AssistantMessageContent } from "./AssistantMessageContent.jsx";
import { MessageToolUse } from "./MessageToolUse.jsx";
import { RawResponse } from "./RawResponse.jsx";
import { ThreadPager } from "./ThreadPager.jsx";
import { ToolResponseContent } from "./ToolResponseContent.jsx";
import { UserMessageContent } from "./UserMessageContent.jsx";
import { SpeechPlayer } from "../../../speech/SpeechPlayer.jsx";
import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  isMessageIncomplete,
  getTruncationReason,
  wrapJsonInCodeFence,
  MessageItem,
} from "../MessageContent.jsx";
import { MathRenderer } from "../../../../shared/ui/MathRenderer.jsx";
import { createMarkdownComponents } from "../markdown/createMarkdownComponents.jsx";
import { REMARK_PLUGINS, REHYPE_PLUGINS } from "../MessageRendering.ts";
import { useInView } from "react-intersection-observer";
import { resolveContentAttachments } from "../../../attachments/AttachmentReferenceResolver.ts";
import { getMessageText } from "../messageText.ts";
import { formatToolArguments } from "../../../plugins/pluginExecution.ts";
import { parseChatHash } from "../../history/chatList.ts";
import {
  useViewableImageProps,
  useAttachmentViewer,
} from "../../../attachments/AttachmentAndImageViewer.jsx";
import { DEFAULT_CONTENT_WIDTH } from "../../../../shared/constants/ApplicationConstants.ts";
import { useLingui, Trans } from "@lingui/react";
import { PluginOauthDisconnectButton } from "./PluginOauthDisconnectButton.jsx";
import { ConnectedAccountNote } from "./ConversationMessagesElements.jsx";
import { ClearContextDivider } from "./ClearContextDivider.jsx";
import { ContextSummaryCard } from "./ContextSummaryCard.jsx";
import { collectFileAttachments, collectWebSearchSources } from "./messageSources.ts";
import {
  createToolVisibilityCheck,
  isMessageHidden,
  selectVisibleContent,
} from "./messageVisibility.ts";
import { renderMessageBlock } from "./renderMessageBlock.jsx";
import { useTypingAnimation } from "./useTypingAnimation.ts";

export const ConversationMessages = memo(function ConversationMessages({
  index,
  message,
  renderOnlyPart,
  renderAvatar,
  showSystemMessage = true,
  showActions = true,
  onDeleteMessage,
  onEditMessage,
  generalInstructions,
  onForkChat,
  isEditting,
  defaultShowAudio = false,
  onSpeechSettingClick,
  audioEnabled,
  functionInfo,
  lookupPluginByCallParam,
  animateCharacters,
  fontSize,
  onPinMessage,
  isPinned,
  showTimestamp = true,
  speechSettings,
  artifactsPinned,
  onArtifactSelect,
  artifactVersion,
  onPinArtifact,
  showPinArtifact,
  onToolCallClick,
  getToolResultMessage,
  onlyShowActions,
  contentWidth = DEFAULT_CONTENT_WIDTH,
  showAvatar = true,
  onRegenerateMessage,
  changeExcludeContextStatus,
  onSetMessageThreadIndex,
  disabled = false,
  showKnowledgeBaseResults = true,
  showOpenInCodePen,
  showThinkingBlock,
  showContextSummary = true,
  invisibleAvatar,
  selectMode = false,
  responseSelected = false,
  onResponseSelected,
  onToggleSelectMode,
  onWebSearchSourcesClick,
  onShareArtifact,
}) {
  const { _ } = useLingui();
  const rendersContent = !renderOnlyPart || renderOnlyPart === "content";
  const isTruncated = rendersContent && isMessageIncomplete(message);
  const truncationReason = isTruncated ? getTruncationReason(message) : null;
  const rendersThinking = !renderOnlyPart || renderOnlyPart === "thinking";
  const rendersTools = !renderOnlyPart || renderOnlyPart === "tools";
  const rendersProviderTools = !renderOnlyPart || renderOnlyPart === "provider-tools";
  const { attachmentRegistry } = useAttachmentViewer();
  const { getImageProps } = useViewableImageProps();
  const [showRaw, setShowRaw] = useState(false);
  const [showAudio, setShowAudio] = useState(defaultShowAudio);
  const [playOnMount, setPlayOnMount] = useState(false);
  const [typedText, setTypedText] = useState(animateCharacters ? "" : null);
  const divRef = useRef(null);
  useEffect(() => {
    if (defaultShowAudio) {
      setShowAudio(true);
    }
  }, [defaultShowAudio]);
  const webSearchSources = useMemo(
    () =>
      collectWebSearchSources({
        contentBlocks: message?.content,
      }),
    [message.content],
  );
  const fileAttachments = useMemo(
    () =>
      collectFileAttachments({
        contentBlocks: resolveContentAttachments({
          content: message?.content,
          attachments: attachmentRegistry,
        }),
      }),
    [message.content, attachmentRegistry],
  );
  const { ref: inViewRef, inView } = useInView();
  const speechPlayerRef = useRef(null);
  const visibleContent = useMemo(
    () =>
      selectVisibleContent(message.content, {
        rendersContent,
        rendersThinking,
        rendersProviderTools,
      }),
    [message.content, rendersContent, rendersThinking, rendersProviderTools],
  );
  let messageText = rendersContent ? getMessageText(message.content) : "";
  if (message.role === "assistant") {
    messageText = wrapJsonInCodeFence(messageText);
  }
  useTypingAnimation({ animateCharacters, messageText, setTypedText });
  const hasMessageText = !!messageText;
  const toolArgumentsText = useMemo(
    () =>
      message.function_call?.arguments
        ? formatToolArguments({
            args: message.function_call.arguments,
            toolInfo: functionInfo,
          })
        : "",
    [functionInfo, message],
  );
  const handlePinArtifact = useCallback(() => {
    onPinArtifact(message.uuid);
  }, [message.uuid, onPinArtifact]);
  const components = useMemo(
    () =>
      createMarkdownComponents({
        showTableActions: true,
        showOpenInCodePen,
      }),
    [showOpenInCodePen],
  );
  const pinMessageToUrl = useCallback(() => {
    const { chatId } = parseChatHash(window.location.href);
    window.location.href = `${window.location.origin}/#chat=${chatId}&messageId=${message.uuid}`;
  }, [message]);
  if ((message.role === "system" && !showSystemMessage) || message.type === "training-message")
    return null;
  const isToolVisible = createToolVisibilityCheck({
    lookupPluginByCallParam,
    showKnowledgeBaseResults,
  });
  const plugin =
    message.role === "tool" &&
    lookupPluginByCallParam?.({
      pluginUUID: message.pluginUUID,
      function: {
        name: message.name,
      },
    });
  const usesConnectedAccount =
    plugin?.authenticationType === "AUTH_TYPE_OAUTH" && isToolVisible(plugin) === false;
  if (message.type === "tool-response" && message.format === "error") return null;
  if (usesConnectedAccount)
    return (
      <Box overflowX="clip">
        <ConnectedAccountNote>
          <Trans
            id="mo4Tok"
            /* Answered using your connected account data via {0} <0/> */ values={{
              0: plugin.title,
            }}
            components={{
              0: <PluginOauthDisconnectButton plugin={plugin} />,
            }}
          />
        </ConnectedAccountNote>
      </Box>
    );
  if (
    isMessageHidden({
      message,
      plugin,
      isToolVisible,
      isTruncated,
      rendersContent,
      rendersTools,
      rendersProviderTools,
    })
  )
    return null;
  if (message.type === "clear-context")
    return (
      <ClearContextDivider
        message={message}
        contentWidth={contentWidth}
        index={index}
        setShowRaw={setShowRaw}
        showActions={showActions}
        onDeleteMessage={onDeleteMessage}
      />
    );
  if (message.type === "tm_context_summary") {
    if (!showContextSummary) return null;
    const isSummaryPending = !message.contextSummary?.content;
    return (
      <ContextSummaryCard
        message={message}
        contentWidth={contentWidth}
        isSummaryPending={isSummaryPending}
        _={_}
        showRaw={showRaw}
        setShowRaw={setShowRaw}
        index={index}
        showActions={showActions}
        onDeleteMessage={onDeleteMessage}
        onEditMessage={onEditMessage}
      />
    );
  }
  const renderTextContent = (blockText, blockKey) => (
    <MathRenderer
      remarkPlugins={REMARK_PLUGINS}
      rehypePlugins={REHYPE_PLUGINS}
      components={components}
      key={blockKey}
    >
      {typedText !== null ? typedText : wrapJsonInCodeFence(blockText)}
    </MathRenderer>
  );
  const renderBlock = (block, fallbackKey) =>
    renderMessageBlock(block, fallbackKey, {
      message,
      renderTextContent,
      webSearchSources,
      fileAttachments,
      showThinkingBlock,
      getImageProps,
    });
  const showEdit =
    !(rendersTools && (message.function_call || message.tool_calls)) &&
    message.type !== "attachment" &&
    message.type !== "tool-response" &&
    message.content;
  const editDisabled =
    message.role === "assistant" &&
    Array.isArray(message.content) &&
    message.content.filter((item) => item.type === "text").length !== 1;
  const threadPosition = message.threads?.length
    ? message.threads.findLastIndex(
        (thread) => new Date(thread.createdAt) <= new Date(message.createdAt),
      ) + 1
    : 0;
  return (
    <ResponseBlock
      message={message}
      contentWidth={contentWidth}
      isPinned={isPinned}
      isThinkingOnly={renderOnlyPart === "thinking"}
      showAvatar={showAvatar}
      invisibleAvatar={invisibleAvatar}
      avatar={renderAvatar?.(message)}
      selectMode={selectMode}
      selected={responseSelected}
      onResponseSelected={onResponseSelected}
      contentRef={inViewRef}
      containerRef={divRef}
      webSearchSources={webSearchSources}
      fileAttachments={fileAttachments}
      truncationReason={truncationReason}
      isTruncated={isTruncated}
      actions={
        !isEditting && showActions && !selectMode && inView ? (
          <MessageItem
            key={index}
            index={index}
            textContent={messageText}
            showRegenerate={showEdit && !!onRegenerateMessage}
            showEdit={showEdit}
            editDisabled={editDisabled}
            showCopy={
              message.type !== "attachment" &&
              message.type !== "tool-response" &&
              messageText.length
            }
            showRawButton={message.role === "assistant"}
            showPlayButton={message.role === "assistant" && audioEnabled && hasMessageText}
            showRaw={showRaw}
            setShowRaw={setShowRaw}
            showDeleteButton={message.role !== "system"}
            onDelete={onDeleteMessage}
            onEditMessage={onEditMessage}
            onPlay={() => {
              setShowAudio(true);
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
          />
        ) : null
      }
    >
      {message.role === "user" ? (
        <UserMessageContent
          message={message}
          index={index}
          fontSize={fontSize}
          isEditting={isEditting}
          generalInstructions={generalInstructions}
          onForkChat={onForkChat}
        />
      ) : showRaw ? (
        <RawResponse message={message} rawContent={messageText} rendersTools={rendersTools} />
      ) : (
        <AssistantMessageContent
          message={message}
          containerRef={divRef}
          fontSize={fontSize}
          rawContent={messageText}
          visibleContent={visibleContent}
          rendersContent={rendersContent}
          rendersThinking={rendersThinking}
          rendersProviderTools={rendersProviderTools}
          showThinkingBlock={showThinkingBlock}
          showActions={showActions}
          renderTextContent={renderTextContent}
          renderBlock={renderBlock}
          toolResponse={
            <ToolResponseContent
              message={message}
              plugin={plugin}
              rawContent={messageText}
              components={components}
              artifactsPinned={artifactsPinned}
              artifactVersion={artifactVersion}
              showPinArtifact={showPinArtifact}
              onArtifactSelect={onArtifactSelect}
              onPinArtifact={handlePinArtifact}
              onShareArtifact={onShareArtifact}
            />
          }
          toolUse={
            rendersTools ? (
              <MessageToolUse
                message={message}
                functionInfo={functionInfo}
                toolArgumentsText={toolArgumentsText}
                isToolVisible={isToolVisible}
                getToolResultMessage={getToolResultMessage}
                lookupPluginByCallParam={lookupPluginByCallParam}
                onToolCallClick={onToolCallClick}
              />
            ) : null
          }
          speechPlayer={
            audioEnabled && showAudio && hasMessageText ? (
              <SpeechPlayer
                onSettingClick={onSpeechSettingClick}
                content={messageText}
                playOnMount={playOnMount}
                ref={speechPlayerRef}
                speechSettings={speechSettings}
              />
            ) : null
          }
          webSearchSources={webSearchSources}
          onWebSearchSourcesClick={onWebSearchSourcesClick}
        />
      )}
      {message.threads?.length ? (
        <ThreadPager
          message={message}
          threadIndex={threadPosition}
          disabled={disabled}
          onSetMessageThreadIndex={onSetMessageThreadIndex}
        />
      ) : null}
    </ResponseBlock>
  );
});
