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
} from "../MessageContent.tsx";
import { MessageActionBar } from "../MessageActionBar.tsx";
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
import type { Attachment, ContentPart, Message, Plugin, ToolCall } from "../../../../shared/types";

/** How a message looks. */
export interface MessageAppearance {
  fontSize: string;
  contentWidth?: string | number;
  showAvatar?: boolean;
  /** Keeps the room for the avatar without showing it. */
  invisibleAvatar?: boolean;
  renderAvatar?: (message: any) => ReactNode;
  showTimestamp?: boolean | null;
  showOpenInCodePen?: boolean;
  showThinkingBlock?: boolean;
  showContextSummary?: boolean;
}

/** Reading a message aloud. */
export interface MessageSpeech {
  audioEnabled?: boolean;
  defaultShowAudio?: boolean | null;
  speechSettings?: any;
  onSpeechSettingClick?: (() => void) | null;
}

/** The artifact made by a message. */
export interface MessageArtifacts {
  artifactsPinned?: boolean;
  artifactVersion?: any;
  showPinArtifact?: boolean;
  onArtifactSelect?: (...args: any[]) => any;
  onPinArtifact?: (...args: any[]) => any;
  onShareArtifact?: (...args: any[]) => any;
}

/** The plugins and web searches a message made use of. */
export interface MessageTools {
  /** The plugin behind the function call or its result. */
  functionInfo?: Plugin | null;
  lookupPluginByCallParam?: (call: any) => any;
  getToolResultMessage?: (toolCall: ToolCall) => any;
  showKnowledgeBaseResults?: boolean;
  onToolCallClick?: (...args: any[]) => any;
  onWebSearchSourcesClick?: (...args: any[]) => any;
}

/** Picking several messages at once. */
export interface MessageSelection {
  selectMode?: boolean;
  responseSelected?: boolean;
  onResponseSelected?: (...args: any[]) => any;
  onToggleSelectMode?: ((...args: any[]) => void) | null;
}

/** What the buttons under a message do. */
export interface MessageActions {
  /** The only buttons to show. Leave out for all of them. */
  onlyShowActions?: string[];
  onDeleteMessage?: () => void;
  onEditMessage?: () => void;
  onForkChat?: (...args: any[]) => any;
  onPinMessage?: ((...args: any[]) => void) | null;
  onRegenerateMessage?: ((...args: any[]) => void) | null;
  changeExcludeContextStatus?: (...args: any[]) => any;
  onSetMessageThreadIndex?: (...args: any[]) => any;
}

/** The message is memoised: a group must be the same object until something in it changes. */
interface ChatMessageProps {
  message: Message;
  index?: number;
  /** Shows one part of the message, such as its thinking or its text. */
  renderOnlyPart?: boolean | string;
  showSystemMessage?: boolean;
  showActions?: boolean;
  isEditing?: boolean;
  isPinned?: boolean;
  disabled?: boolean;
  /** Types the text out letter by letter. */
  animateCharacters?: boolean;
  appearance: MessageAppearance;
  speech?: MessageSpeech;
  artifacts?: MessageArtifacts;
  tools?: MessageTools;
  selection?: MessageSelection;
  actions?: MessageActions;
}

/** One message in a conversation, from the user, the model or a tool. */
export const ChatMessage = memo(function ChatMessage({
  message,
  index,
  renderOnlyPart,
  showSystemMessage = true,
  showActions = true,
  isEditing,
  isPinned,
  disabled = false,
  animateCharacters,
  appearance,
  speech = {},
  artifacts = {},
  tools = {},
  selection = {},
  actions = {},
}: ChatMessageProps) {
  const {
    fontSize,
    contentWidth = DEFAULT_CONTENT_WIDTH,
    showAvatar = true,
    invisibleAvatar,
    renderAvatar,
    showTimestamp = true,
    showOpenInCodePen,
    showThinkingBlock,
    showContextSummary = true,
  } = appearance;
  const { audioEnabled, defaultShowAudio = false, speechSettings, onSpeechSettingClick } = speech;
  const { onPinArtifact } = artifacts;
  const {
    functionInfo,
    lookupPluginByCallParam,
    getToolResultMessage,
    showKnowledgeBaseResults = true,
    onToolCallClick,
    onWebSearchSourcesClick,
  } = tools;
  const {
    selectMode = false,
    responseSelected = false,
    onResponseSelected,
    onToggleSelectMode,
  } = selection;
  const { onDeleteMessage, onEditMessage, onForkChat, onPinMessage, onRegenerateMessage } = actions;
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
    message.content.filter((item) => item.type === "text").length !== 1;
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
          <MessageActionBar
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
            onlyShowActions={disabled ? ["copy"] : actions.onlyShowActions}
            onRegenerateMessage={onRegenerateMessage}
            changeExcludeContextStatus={actions.changeExcludeContextStatus}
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
              artifactsPinned={artifacts.artifactsPinned}
              artifactVersion={artifacts.artifactVersion}
              showPinArtifact={artifacts.showPinArtifact}
              onArtifactSelect={artifacts.onArtifactSelect}
              onPinArtifact={handlePinArtifact}
              onShareArtifact={artifacts.onShareArtifact}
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
          onSetMessageThreadIndex={actions.onSetMessageThreadIndex}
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
