import {
  type ComponentProps,
  type Key,
  type ReactNode,
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { ResponseBlock } from "./ResponseBlock.tsx";
import { AssistantMessageContent } from "./AssistantMessageContent.tsx";
import { MessageToolUse } from "./MessageToolUse.tsx";
import { RawResponse } from "./RawResponse.tsx";
import { ThreadPager } from "./ThreadPager.tsx";
import { ToolResponseContent } from "./ToolResponseContent.tsx";
import { UserMessageContent } from "./UserMessageContent.tsx";
import { SpeechPlayer } from "../../../speech/SpeechPlayer.tsx";
import {
  isMessageIncomplete,
  getTruncationReason,
  wrapJsonInCodeFence,
  MessageItem,
} from "../MessageContent.tsx";
import { MathRenderer } from "../../../../shared/ui/MathRenderer.tsx";
import { createMarkdownComponents } from "../markdown/createMarkdownComponents.tsx";
import { REMARK_PLUGINS, REHYPE_PLUGINS } from "../MessageRendering.ts";
import { useInView } from "react-intersection-observer";
import { resolveContentAttachments } from "../../../attachments/AttachmentReferenceResolver.ts";
import { getMessageText } from "../messageText.ts";
import { formatToolArguments } from "../../../plugins/pluginExecution.ts";
import { parseChatHash } from "../../history/chatList.ts";
import {
  useViewableImageProps,
  useAttachmentViewer,
} from "../../../attachments/AttachmentAndImageViewer.tsx";
import { DEFAULT_CONTENT_WIDTH } from "../../../../shared/constants/ApplicationConstants.ts";
import { useLingui, Trans } from "@lingui/react";
import { PluginOauthDisconnectButton } from "./PluginOauthDisconnectButton.tsx";

import { ClearContextDivider } from "./ClearContextDivider.tsx";
import { ContextSummaryCard } from "./ContextSummaryCard.tsx";
import { collectFileAttachments, collectWebSearchSources } from "./messageSources.ts";
import {
  createToolVisibilityCheck,
  isMessageHidden,
  selectVisibleContent,
} from "./messageVisibility.ts";
import { renderMessageBlock } from "./renderMessageBlock.tsx";
import { useTypingAnimation } from "./useTypingAnimation.ts";
import type { Attachment, ContentPart, Message, ToolCall } from "../../../../shared/types";

interface ConversationMessagesProps {
  index?: number;
  message: Message;
  renderOnlyPart?: boolean | string;
  renderAvatar?: (message: any) => ReactNode;
  showSystemMessage?: boolean;
  showActions?: boolean;
  onDeleteMessage?: () => void;
  onEditMessage?: () => void;
  generalInstructions?: any;
  onForkChat?: (...args: any[]) => any;
  isEditing?: boolean;
  defaultShowAudio?: boolean | null | undefined;
  onSpeechSettingClick?: (() => void) | null;
  audioEnabled?: boolean;
  functionInfo?: any;
  lookupPluginByCallParam?: (call: any) => any;
  animateCharacters?: boolean;
  fontSize: string;
  onPinMessage?: ((...args: any[]) => void) | null | undefined;
  isPinned?: boolean;
  showTimestamp?: boolean | null | undefined;
  speechSettings?: any;
  artifactsPinned?: boolean;
  onArtifactSelect?: (...args: any[]) => any;
  artifactVersion?: any;
  onPinArtifact?: (...args: any[]) => any;
  showPinArtifact?: boolean;
  onToolCallClick?: (...args: any[]) => any;
  getToolResultMessage?: (toolCall: ToolCall) => any;
  onlyShowActions?: string[];
  contentWidth?: string | number;
  showAvatar?: boolean;
  onRegenerateMessage?: ((...args: any[]) => void) | null | undefined;
  changeExcludeContextStatus?: (...args: any[]) => any;
  onSetMessageThreadIndex?: (...args: any[]) => any;
  disabled?: boolean;
  showKnowledgeBaseResults?: boolean;
  showOpenInCodePen?: boolean;
  showThinkingBlock?: boolean;
  showContextSummary?: boolean;
  invisibleAvatar?: boolean;
  selectMode?: boolean;
  responseSelected?: boolean;
  onResponseSelected?: (...args: any[]) => any;
  onToggleSelectMode?: ((...args: any[]) => void) | null | undefined;
  onWebSearchSourcesClick?: (...args: any[]) => any;
  onShareArtifact?: (...args: any[]) => any;
}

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
  isEditing,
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
}: ConversationMessagesProps) {
  const { _: translate } = useLingui();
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
  const divRef = useRef<HTMLDivElement | null>(null);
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
  const speechPlayerRef = useRef<any>(null);
  const visibleContent = useMemo(
    () =>
      selectVisibleContent(message.content as ContentPart[], {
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
    onPinArtifact?.(message.uuid);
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
      <div className="overflow-x-clip">
        <ConnectedAccountNote>
          <Trans
            id="Answered using your connected account data via {0} <0/>"
            values={{
              0: plugin.title,
            }}
            components={{
              0: <PluginOauthDisconnectButton plugin={plugin} />,
            }}
          />
        </ConnectedAccountNote>
      </div>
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
        translate={translate}
        showRaw={showRaw}
        setShowRaw={setShowRaw}
        index={index}
        showActions={showActions}
        onDeleteMessage={onDeleteMessage}
        onEditMessage={onEditMessage}
      />
    );
  }
  const renderTextContent = (
    blockText: string,
    blockKey: Key | string | number | bigint | symbol | undefined,
  ) => (
    <MathRenderer
      remarkPlugins={REMARK_PLUGINS}
      rehypePlugins={REHYPE_PLUGINS}
      components={components}
      key={blockKey as any}
    >
      {typedText !== null ? typedText : wrapJsonInCodeFence(blockText)}
    </MathRenderer>
  );
  const renderBlock = (block: Attachment, fallbackKey: number) =>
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
    message.content.filter((item: any) => item.type === "text").length !== 1;
  const threadPosition = message.threads?.length
    ? message.threads.findLastIndex(
        (thread) => new Date(thread.createdAt) <= new Date(message.createdAt!),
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
        !isEditing && showActions && !selectMode && inView ? (
          <MessageItem
            key={index}
            index={index}
            textContent={messageText}
            showRegenerate={(showEdit as boolean) && !!onRegenerateMessage}
            showEdit={showEdit as boolean}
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
          isEditing={isEditing}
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

function ConnectedAccountNote(props: ComponentProps<"div">) {
  return (
    <div
      className="text-xs text-start px-2 text-gray-500 bg-white italic ps-[56px] dark:bg-gray-950 [box-shadow:--shadow] dark:[box-shadow:--shadow-dark]"
      {...props}
    />
  );
}
