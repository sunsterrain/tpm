import { useMountEffect } from "../../../../shared/hooks/useMountEffect.js";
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
  createPrefixedUrlKey,
  wrapJsonInCodeFence,
  MessageItem,
} from "../MessageContent.jsx";
import { ImageContentBlock, ImageBlock } from "../ImageContentBlock.jsx";
import { ToolCodeBlock } from "../../../artifacts/ArtifactCardsAndSearchSources.jsx";
import { AttachmentBlobUrlHook } from "../../../attachments/AttachmentBlobUrlHook.jsx";
import { MathRenderer } from "../../../../shared/ui/MathRenderer.jsx";
import { createMarkdownComponents } from "../markdown/createMarkdownComponents.jsx";
import { REMARK_PLUGINS, REHYPE_PLUGINS } from "../MessageRendering.js";
import {
  PROVIDER_TOOL_CALL_TYPE,
  PROVIDER_TOOL_CALL_RESULT_TYPE,
  hasProviderToolCalls,
} from "../../../providers/ProviderToolConstants.js";
import { useInView } from "react-intersection-observer";
import {
  handleContentAttachments,
  ATTACHMENT_REF_TYPE,
} from "../../../attachments/AttachmentReferenceResolver.js";
import { md5Hash } from "../../../../shared/utils/encryption.js";
import { getMessageText } from "../messageText.js";
import { formatToolArguments } from "../../../plugins/pluginExecution.js";
import { parseChatHash } from "../../history/chatList.js";
import {
  useViewableImageProps,
  useAttachmentViewer,
} from "../../../attachments/AttachmentAndImageViewer.jsx";
import {
  DEFAULT_CONTENT_WIDTH,
  SEARCH_KB_PLUGIN,
  READ_KB_DOCUMENT_PLUGIN,
  TM_PLUGIN_OUTPUT_TYPE,
  ATTACHMENT_BLOCK_TYPES,
} from "../../../../shared/constants/ApplicationConstants.js";
import { useLingui, Trans } from "@lingui/react";
import { PluginOauthDisconnectButton } from "./PluginOauthDisconnectButton.jsx";
import { ThinkingBlockView } from "./ThinkingBlockView.jsx";
import { Stack } from "../../../../shared/ui/Stack.jsx";
import { joinClassNames } from "../../../../shared/utils/joinClassNames.js";
import {
  ConnectedAccountNote,
  ContextSummaryHeading,
  ContextSummaryIcon,
  ContextSummaryText,
  MessageBlocksColumn,
  SummarizingSpinner,
  UnsupportedContentTypeCard,
} from "./ConversationMessagesElements.jsx";

function annotateTextWithCitations({ block, webSearchSources, fileAttachments }) {
  const text = block.text;
  const textAnnotations = block.textAnnotations || [];
  if (!textAnnotations.length) return text;
  const sorted = [...textAnnotations].sort((left, right) => right.endIndex - left.endIndex);
  let annotatedText = text;
  for (const item of sorted) {
    const startIndex = item.startIndex;
    const endIndex = item.endIndex;
    if (typeof endIndex == "number" && !(endIndex < 0) && !(endIndex > annotatedText.length)) {
      if (item.type === "tm_file_attachment") {
        const fileName = item.fileName || "file";
        const fileID = item.fileID || "";
        const fileAttachmentIndex =
          Array.isArray(fileAttachments) && fileAttachments.length > 0
            ? fileAttachments.findIndex(
                (fileAttachment) =>
                  fileAttachment.fileID === fileID || fileAttachment.fileName === fileName,
              )
            : -1;
        const isInsideMarkdownLink = annotatedText.slice(0, startIndex).endsWith("](");
        let replaceEndIndex = endIndex;
        if (isInsideMarkdownLink && annotatedText[endIndex] === ")") {
          replaceEndIndex = endIndex + 1;
        }
        const fileLink = `[file](#tm-file:${fileAttachmentIndex}%7C${encodeURIComponent(fileName)})`;
        annotatedText =
          annotatedText.slice(0, replaceEndIndex) + fileLink + annotatedText.slice(replaceEndIndex);
        continue;
      }
      if (item.type === "tm_web_search_source") {
        const filtered = (Array.isArray(item.sources) ? item.sources : [])
          .map((source) => {
            const snippet = source.snippet || "";
            const webSearchSourceIndex = (webSearchSources || []).findIndex(
              (webSearchSource) =>
                webSearchSource.url === source.url && (webSearchSource.snippet || "") === snippet,
            );
            return webSearchSourceIndex >= 0 ? webSearchSourceIndex : null;
          })
          .filter((webSearchSourceIndex) => webSearchSourceIndex !== null);
        if (!filtered.length) continue;
        const items = [
          ...new Set(
            filtered
              .map((sourceIndex) => {
                const webSearchSource = webSearchSources[sourceIndex];
                if (webSearchSource?.faviconDomain) return webSearchSource.faviconDomain;
                try {
                  return new URL(webSearchSource.url).hostname;
                } catch {
                  return null;
                }
              })
              .filter(Boolean),
          ),
        ];
        const citationIndexes = filtered.join(",");
        const hostnames = items.join(",");
        const citeLink = `[cite](#tm-cite:${citationIndexes}%7C${hostnames})`;
        const separator =
          annotatedText.slice(Math.max(0, endIndex - 3), endIndex) === "```" ? "\n" : "";
        annotatedText =
          annotatedText.slice(0, endIndex) + separator + citeLink + annotatedText.slice(endIndex);
      }
    }
  }
  return annotatedText;
}

function collectFileAttachments({ contentBlocks }) {
  const items = Array.isArray(contentBlocks) ? contentBlocks : [];
  const map = new Map();
  const filtered = items.filter((item) => !!item?.metadata?.fileID);
  for (const item of items) {
    if (item?.type === "text") {
      for (const textAnnotation of Array.isArray(item?.textAnnotations)
        ? item.textAnnotations
        : []) {
        if (textAnnotation?.type !== "tm_file_attachment") continue;
        const fileID = typeof textAnnotation?.fileID == "string" ? textAnnotation.fileID : "";
        const fileName = typeof textAnnotation?.fileName == "string" ? textAnnotation.fileName : "";
        const apiType = typeof textAnnotation?.apiType == "string" ? textAnnotation.apiType : "";
        const text = `${apiType}:${fileID || fileName}`;
        if (text.trim()) {
          if (map.has(text)) {
            const fileReference = map.get(text);
            map.set(text, {
              ...fileReference,
              fileID: fileReference?.fileID || fileID,
              fileName: fileReference?.fileName || fileName,
              apiType: fileReference?.apiType || apiType,
            });
          } else {
            const found = filtered.find(
              (attachment) =>
                attachment?.metadata?.fileID === fileID ||
                (fileName && attachment?.metadata?.name === fileName),
            );
            map.set(text, {
              id: `tm_file_${md5Hash(text)}`,
              fileID,
              fileName,
              apiType,
              originalAnnotation: textAnnotation?.originalAnnotation,
              attachmentFile: found || null,
            });
          }
        }
      }
    }
  }
  return Array.from(map.values());
}

function collectWebSearchSources({ contentBlocks }) {
  const items = Array.isArray(contentBlocks) ? contentBlocks : [];
  const map = new Map();
  for (const item of items) {
    if (item?.type === "text") {
      for (const textAnnotation of Array.isArray(item?.textAnnotations)
        ? item.textAnnotations
        : []) {
        if (textAnnotation?.type === "tm_web_search_source") {
          for (const source of Array.isArray(textAnnotation?.sources)
            ? textAnnotation.sources
            : []) {
            const url = typeof source?.url == "string" ? source.url : "";
            if (!url) continue;
            const title = typeof source?.title == "string" ? source.title : undefined;
            const snippet = typeof source?.snippet == "string" ? source.snippet : undefined;
            const faviconDomain =
              typeof source?.faviconDomain == "string" ? source.faviconDomain : undefined;
            const text = `${url}::${snippet || ""}`;
            if (map.has(text)) continue;
            const prefixedUrlKey = createPrefixedUrlKey({
              prefix: "ws_src",
              url: text,
            });
            map.set(text, {
              id: prefixedUrlKey || url,
              url,
              ...(title
                ? {
                    title,
                  }
                : {}),
              ...(snippet
                ? {
                    snippet,
                  }
                : {}),
              ...(faviconDomain
                ? {
                    faviconDomain,
                  }
                : {}),
              ...(textAnnotation?.apiType
                ? {
                    provider: textAnnotation.apiType,
                  }
                : {}),
            });
          }
        }
      }
    }
  }
  return Array.from(map.values());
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
        contentBlocks: handleContentAttachments({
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
      Array.isArray(message.content)
        ? message.content.filter((item) =>
            item.type === "thinking"
              ? rendersThinking
              : item.type === PROVIDER_TOOL_CALL_TYPE
                ? rendersProviderTools
                : !(
                    item.type === PROVIDER_TOOL_CALL_RESULT_TYPE ||
                    !rendersContent ||
                    [
                      "server_tool_use",
                      "web_search_tool_result",
                      "web_fetch_tool_result",
                      "text_editor_code_execution_tool_result",
                      "bash_code_execution_tool_result",
                      "redacted_thinking",
                    ].includes(item.type)
                  ),
          )
        : message.content,
    [message.content, rendersContent, rendersThinking, rendersProviderTools],
  );
  let messageText = rendersContent ? getMessageText(message.content) : "";
  if (message.role === "assistant") {
    messageText = wrapJsonInCodeFence(messageText);
  }
  useMountEffect(() => {
    if (!animateCharacters) return;
    const intervalID = setInterval(() => {
      setTypedText((previousState) => {
        if (previousState === null || !(previousState.length < messageText.length)) {
          clearInterval(intervalID);
          return null;
        }
        {
          const amount = Math.floor(8 * Math.random()) + 3;
          return messageText.substring(0, previousState.length + amount);
        }
      });
    }, 50);
    return () => {
      clearInterval(intervalID);
    };
  });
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
  const isToolVisible = (plugin, { alwaysShowRichContent } = {}) => {
    if (!plugin) return false;
    const toolPlugin = plugin?.uuid ? plugin : lookupPluginByCallParam?.(plugin);
    return (
      ((toolPlugin?.id !== SEARCH_KB_PLUGIN.id && toolPlugin?.id !== READ_KB_DOCUMENT_PLUGIN.id) ||
        !!showKnowledgeBaseResults) &&
      ((!!alwaysShowRichContent && toolPlugin?.outputType !== "respond_to_ai") ||
        !toolPlugin?.hideUsageInUserConversation)
    );
  };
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
            id="mo4Tok"
            /* Answered using your connected account data via {0} <0/> */ values={{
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
    (message.role === "tool" &&
      (!message.content ||
        message.content.startsWith?.(`<${TM_PLUGIN_OUTPUT_TYPE}`) ||
        (plugin &&
          isToolVisible(plugin, {
            alwaysShowRichContent: true,
          }) === false) ||
        message?.pluginResponse?.type === "hidden")) ||
    (message.type === "tool-response" && message?.pluginResponse?.type === "respond_to_ai") ||
    (rendersTools &&
      !isTruncated &&
      !(rendersContent && getMessageText(message.content)) &&
      !(rendersProviderTools && hasProviderToolCalls(message)) &&
      message.tool_calls &&
      message.tool_calls.filter(Boolean).every((item) => isToolVisible(item) === false))
  )
    return null;
  if (message.type === "clear-context")
    return (
      <div
        data-element-id="clear-context-divider"
        data-element-key={message.uuid}
        className={joinClassNames(
          "relative group response-block text-xs text-gray-400 text-center my-10 border-b border-gray-300 p-2 dark:border-zinc-700 dark:text-zinc-500 hover:bg-gray-50 dark:hover:bg-gray-900 mx-auto",
        )}
        style={{
          maxWidth: contentWidth,
        }}
      >
        <Stack weight="semibold">
          <Trans id="CBvQ0G" /* Context cleared */ />
        </Stack>
        <MessageItem
          showCopy={false}
          index={index}
          textContent={""}
          showEdit={false}
          showRawButton={false}
          showPlayButton={false}
          showRaw={false}
          showFork={false}
          setShowRaw={setShowRaw}
          showDeleteButton={showActions}
          onDelete={onDeleteMessage}
          onEditMessage={() => {}}
          onPlay={() => {}}
          showPinArtifact={false}
          message={message}
          onlyShowActions={["delete"]}
        />
      </div>
    );
  if (message.type === "tm_context_summary") {
    if (!showContextSummary) return null;
    const isMissing = !message.contextSummary?.content;
    return (
      <div
        data-element-id="context-summary-divider"
        data-element-key={message.uuid}
        className={joinClassNames(
          "relative group response-block text-xs text-gray-400 text-start p-2 dark:border-zinc-700 dark:text-zinc-500 hover:bg-gray-50 dark:hover:bg-gray-900 mx-auto my-2",
        )}
        style={{
          maxWidth: contentWidth,
        }}
      >
        <Stack weight="semibold">
          {isMissing ? (
            <>
              <SummarizingSpinner />
              <Trans id="y9yTo2" /* Summarizing context... */ />
            </>
          ) : (
            <span>
              <ContextSummaryIcon />
              <span
                data-tooltip-id="global"
                data-tooltip-content={_({
                  id: "QodY4d" /* {0} messages from the begining of the conversation has been condensed into a summary. You... */,
                  values: {
                    0: message.contextSummary?.summarizedMessagesCount || "Some",
                  },
                })}
              >
                <Trans id="Gn62Xj" /* Context summarized */ />{" "}
              </span>
              {showRaw ? (
                <button
                  data-element-id="response-collapse-raw-button"
                  onClick={() => setShowRaw(false)}
                  className="underline font-normal"
                >
                  <Trans id="-53zPu" /* (Collapse) */ />
                </button>
              ) : null}
            </span>
          )}
        </Stack>
        {showRaw && !isMissing ? (
          <div>
            <ContextSummaryHeading>
              <Trans
                id="cJPJA9" /* This is a summary of the early part of the conversation (note: some recent messages above... */
              />
            </ContextSummaryHeading>
            <ContextSummaryText>{message.contextSummary?.content}</ContextSummaryText>
          </div>
        ) : null}
        {isMissing ? null : (
          <MessageItem
            showCopy={false}
            index={index}
            textContent={""}
            showEdit={false}
            showRawButton={true}
            showPlayButton={false}
            showFork={false}
            showRaw={showRaw}
            setShowRaw={setShowRaw}
            showDeleteButton={showActions}
            onDelete={onDeleteMessage}
            onEditMessage={onEditMessage}
            onPlay={() => {}}
            showPinArtifact={false}
            message={message}
            onlyShowActions={["edit", "show-raw", "delete"]}
          />
        )}
      </div>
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
  const renderBlock = (block, fallbackKey) => {
    if (block.type === "text")
      return renderTextContent(
        block.textAnnotations
          ? annotateTextWithCitations({
              block,
              webSearchSources,
              fileAttachments,
            })
          : block.text,
        fallbackKey,
      );
    if (block.type === "thinking")
      return showThinkingBlock && block.thinking ? (
        <ThinkingBlockView
          durationSeconds={Math.round((block._reasoning_finish - block._reasoning_start) / 1e3)}
          renderTextContent={renderTextContent}
          content={block.thinking}
          key={fallbackKey}
        />
      ) : null;
    if (block.type === "tool_use") return null;
    if (block.type === ATTACHMENT_REF_TYPE)
      return <ImageContentBlock attachmentID={block.id} key={block.id || fallbackKey} />;
    if (block.type === "image_url")
      return (
        <Stack fullWidth>
          <img
            src={block.image_url?.url}
            {...getImageProps({
              src: block.image_url?.url,
              className: "max-w-full rounded-md !my-0",
            })}
          />
        </Stack>
      );
    if (block.type === "tm_image_file")
      return (
        <Stack fullWidth>
          <AttachmentBlobUrlHook attachment={block}>
            {({ blobURL }) => (
              <img
                src={blobURL || block.metadata?.base64}
                {...getImageProps({
                  src: blobURL || block.metadata?.base64,
                  alt: block.metadata?.alt,
                  name: block.metadata?.name,
                  className: "max-w-full rounded-md !my-0",
                })}
              />
            )}
          </AttachmentBlobUrlHook>
        </Stack>
      );
    if (block.type === PROVIDER_TOOL_CALL_TYPE)
      return (
        <ToolCodeBlock block={block} content={message.content} key={block.id || fallbackKey} />
      );
    if (block.type === PROVIDER_TOOL_CALL_RESULT_TYPE) return null;
    if (ATTACHMENT_BLOCK_TYPES.includes(block.type))
      return (
        <MessageBlocksColumn>
          <ImageBlock block={block} />
        </MessageBlocksColumn>
      );
    return (
      <UnsupportedContentTypeCard key={fallbackKey}>
        <Trans id="Orqrxx" /* Unsupported Content Type */ />
      </UnsupportedContentTypeCard>
    );
  };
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
