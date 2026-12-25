import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { useMountEffect } from "../ui/MountEffectHook.jsx";
import { ResponseBlock } from "./ConversationMessagesViews/ResponseBlock.jsx";
import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  eb,
  getTruncationReason,
  createPrefixedUrlKey,
  wrapJsonInCodeFence,
  MessageItem,
} from "../MessageContent.jsx";
import {
  BlockAllowPreviewView,
  ImageContentBlock,
} from "../chat/ImageContentBlock.jsx";
import { ToolCodeBlock } from "../chat/ArtifactCardsAndSearchSources.jsx";
import { AttachmentBlobUrlHook } from "../attachments/AttachmentBlobUrlHook.jsx";
import { MathRenderer } from "../MathRenderer.jsx";
import { MagicWandIcon } from "../ChatStorage.jsx";
import {
  MessageRenderingView,
  REMARK_PLUGINS,
  REHYPE_PLUGINS,
} from "../MessageRendering.jsx";
import {
  PROVIDER_TOOL_CALL_TYPE,
  PROVIDER_TOOL_CALL_RESULT_TYPE,
  hasProviderToolCalls,
} from "../providers/ProviderToolConstants.jsx";
import { useInView } from "react-intersection-observer";
import {
  handleContentAttachments,
  ATTACHMENT_REF_TYPE,
} from "../chat/AttachmentReferenceResolver.jsx";
import {
  md5Hash,
  getMessageText,
  handleArgsToolInfo,
  parseChatHash,
} from "../ChatUtilities.jsx";
import {
  useViewableImageProps,
  useAttachmentViewer,
} from "../chat/AttachmentAndImageViewer.jsx";
import {
  DEFAULT_CONTENT_WIDTH,
  SEARCH_KB_PLUGIN,
  READ_KB_DOCUMENT_PLUGIN,
  TM_PLUGIN_OUTPUT_TYPE,
  ATTACHMENT_BLOCK_TYPES,
} from "../state/ApplicationConstants.jsx";
import { useLingui, Trans } from "@lingui/react";
import { PluginOauthDisconnectButton } from "./PluginOauthDisconnectButton.jsx";
import { ThinkingBlockView } from "./ThinkingBlockView.jsx";
import "./UserMessageView.jsx";
import "./WebsearchCallsBlockView.jsx";
import "./ToolUseDetailsButton.jsx";
import "./ResponseCitationsToggleButton.jsx";
import "./WebsearchSourcesButton.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import { Box } from "../components/ui/Box.jsx";
export function createConversationMessages() {
  return memo(function ({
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
    const isMissing = !renderOnlyPart || renderOnlyPart === "content";
    const isTruncated = isMissing && eb(message);
    const truncationReason = isTruncated ? getTruncationReason(message) : null;
    const isMissing2 = !renderOnlyPart || renderOnlyPart === "thinking";
    const isMissing3 = !renderOnlyPart || renderOnlyPart === "tools";
    const isMissing4 = !renderOnlyPart || renderOnlyPart === "provider-tools";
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
        (function ({ contentBlocks }) {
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
                    const url =
                      typeof source?.url == "string" ? source.url : "";
                    if (!url) continue;
                    const title =
                      typeof source?.title == "string"
                        ? source.title
                        : undefined;
                    const snippet =
                      typeof source?.snippet == "string"
                        ? source.snippet
                        : undefined;
                    const faviconDomain =
                      typeof source?.faviconDomain == "string"
                        ? source.faviconDomain
                        : undefined;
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
        })({
          contentBlocks: message?.content,
        }),
      [message.content],
    );
    const fileAttachments = useMemo(
      () =>
        (function ({ contentBlocks }) {
          const items = Array.isArray(contentBlocks) ? contentBlocks : [];
          const map = new Map();
          const filtered = items.filter((item) => !!item?.metadata?.fileID);
          for (const item of items) {
            if (item?.type === "text") {
              for (const textAnnotation of Array.isArray(item?.textAnnotations)
                ? item.textAnnotations
                : []) {
                if (textAnnotation?.type !== "tm_file_attachment") continue;
                const fileID =
                  typeof textAnnotation?.fileID == "string"
                    ? textAnnotation.fileID
                    : "";
                const fileName =
                  typeof textAnnotation?.fileName == "string"
                    ? textAnnotation.fileName
                    : "";
                const apiType =
                  typeof textAnnotation?.apiType == "string"
                    ? textAnnotation.apiType
                    : "";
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
        })({
          contentBlocks: handleContentAttachments({
            content: message?.content,
            attachments: attachmentRegistry,
          }),
        }),
      [message.content, attachmentRegistry],
    );
    const { ref: inViewRef, inView } = useInView();
    const speechPlayerRef = useRef(null);
    const getContent = useMemo(
      () =>
        Array.isArray(message.content)
          ? message.content.filter((item) =>
              item.type === "thinking"
                ? isMissing2
                : item.type === PROVIDER_TOOL_CALL_TYPE
                  ? isMissing4
                  : !(
                      item.type === PROVIDER_TOOL_CALL_RESULT_TYPE ||
                      !isMissing ||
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
      [message.content, isMissing, isMissing2, isMissing4],
    );
    let messageText = isMissing ? getMessageText(message.content) : "";
    if (message.role === "assistant") {
      messageText = wrapJsonInCodeFence(messageText);
    }
    useMountEffect(() => {
      if (!animateCharacters) return;
      const setIntervalResult = setInterval(() => {
        setTypedText((previousState) => {
          if (
            previousState === null ||
            !(previousState.length < messageText.length)
          ) {
            clearInterval(setIntervalResult);
            return null;
          }
          {
            const amount = Math.floor(8 * Math.random()) + 3;
            return messageText.substring(0, previousState.length + amount);
          }
        });
      }, 50);
      return () => {
        clearInterval(setIntervalResult);
      };
    });
    const isMissing5 = !!messageText;
    const toolArgumentsText = useMemo(
      () =>
        message.function_call?.arguments
          ? handleArgsToolInfo({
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
        MessageRenderingView({
          showTableActions: true,
          showOpenInCodePen,
        }),
      [showOpenInCodePen],
    );
    const pinMessageToUrl = useCallback(() => {
      const { chatId } = parseChatHash(window.location.href);
      window.location.href = `${window.location.origin}/#chat=${chatId}&messageId=${message.uuid}`;
    }, [message]);
    if (
      (message.role === "system" && !showSystemMessage) ||
      message.type === "training-message"
    )
      return null;
    const to = (plugin, { alwaysShowRichContent } = {}) => {
      if (!plugin) return false;
      const lookupPluginByCallParamResult = plugin?.uuid
        ? plugin
        : lookupPluginByCallParam?.(plugin);
      return (
        ((lookupPluginByCallParamResult?.id !== SEARCH_KB_PLUGIN.id &&
          lookupPluginByCallParamResult?.id !== READ_KB_DOCUMENT_PLUGIN.id) ||
          !!showKnowledgeBaseResults) &&
        ((!!alwaysShowRichContent &&
          lookupPluginByCallParamResult?.outputType !== "respond_to_ai") ||
          !lookupPluginByCallParamResult?.hideUsageInUserConversation)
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
    const matches =
      plugin?.authenticationType === "AUTH_TYPE_OAUTH" && to(plugin) === false;
    if (message.type === "tool-response" && message.format === "error")
      return null;
    if (matches)
      return (
        <div className="overflow-x-clip">
          <Box
            textSize="xs"
            textAlign="start"
            px="2"
            tone="captionGray"
            fill="white"
            italic
            className="ps-[56px] dark:bg-gray-950 [box-shadow:--shadow] dark:[box-shadow:--shadow-dark]"
          >
            <Trans
              id="mo4Tok"
              /* Answered using your connected account data via {0} <0/> */ values={{
                0: plugin.title,
              }}
              components={{
                0: <PluginOauthDisconnectButton plugin={plugin} />,
              }}
            />
          </Box>
        </div>
      );
    if (
      (message.role === "tool" &&
        (!message.content ||
          message.content.startsWith?.(`<${TM_PLUGIN_OUTPUT_TYPE}`) ||
          (plugin &&
            to(plugin, {
              alwaysShowRichContent: true,
            }) === false) ||
          message?.pluginResponse?.type === "hidden")) ||
      (message.type === "tool-response" &&
        message?.pluginResponse?.type === "respond_to_ai") ||
      (isMissing3 &&
        !isTruncated &&
        !(isMissing && getMessageText(message.content)) &&
        !(isMissing4 && hasProviderToolCalls(message)) &&
        message.tool_calls &&
        message.tool_calls.filter(Boolean).every((item) => to(item) === false))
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
                <LoadingSpinner className="w-4 h-4 inline-block me-1 mb-0.5 text-gray-400 dark:text-gray-500" />
                <Trans id="y9yTo2" /* Summarizing context... */ />
              </>
            ) : (
              <span>
                <MagicWandIcon className="w-4 h-4 inline-block me-1 mb-0.5 text-gray-400 dark:text-gray-500" />
                <span
                  data-tooltip-id="global"
                  data-tooltip-content={_({
                    id: "QodY4d" /* {0} messages from the begining of the conversation has been condensed into a summary. You... */,
                    values: {
                      0:
                        message.contextSummary?.summarizedMessagesCount ||
                        "Some",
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
              <Box
                padding="2"
                rounded="md"
                textSize="xs"
                mt="2"
                mx="2"
                bordered
                tone="captionGray"
                line="light"
                fill="grayFaint"
                italic
                className="dark:bg-gray-800 dark:border-zinc-600"
              >
                <Trans
                  id="cJPJA9" /* This is a summary of the early part of the conversation (note: some recent messages above... */
                />
              </Box>
              <Box
                tone="grayMuted"
                padding="4"
                textSize="xs"
                textAlign="start"
                mt="2"
                preLine
              >
                {message.contextSummary?.content}
              </Box>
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
    const Component = (block, fallbackKey) =>
      block.type === "text" ? (
        renderTextContent(
          block.textAnnotations
            ? (function ({ block, webSearchSources, fileAttachments }) {
                const text = block.text;
                const textAnnotations = block.textAnnotations || [];
                if (!textAnnotations.length) return text;
                const sorted = [...textAnnotations].sort(
                  (left, right) => right.endIndex - left.endIndex,
                );
                let annotatedText = text;
                for (const item of sorted) {
                  const startIndex = item.startIndex;
                  const endIndex = item.endIndex;
                  if (
                    typeof endIndex == "number" &&
                    !(endIndex < 0) &&
                    !(endIndex > annotatedText.length)
                  ) {
                    if (item.type === "tm_file_attachment") {
                      const fileName = item.fileName || "file";
                      const fileID = item.fileID || "";
                      const fileAttachmentIndex =
                        Array.isArray(fileAttachments) &&
                        fileAttachments.length > 0
                          ? fileAttachments.findIndex(
                              (fileAttachment) =>
                                fileAttachment.fileID === fileID ||
                                fileAttachment.fileName === fileName,
                            )
                          : -1;
                      const isInsideMarkdownLink = annotatedText
                        .slice(0, startIndex)
                        .endsWith("](");
                      let endIndex2 = endIndex;
                      if (
                        isInsideMarkdownLink &&
                        annotatedText[endIndex] === ")"
                      ) {
                        endIndex2 = endIndex + 1;
                      }
                      const fileLink = `[file](#tm-file:${fileAttachmentIndex}%7C${encodeURIComponent(fileName)})`;
                      annotatedText =
                        annotatedText.slice(0, endIndex2) +
                        fileLink +
                        annotatedText.slice(endIndex2);
                      continue;
                    }
                    if (item.type === "tm_web_search_source") {
                      const filtered = (
                        Array.isArray(item.sources) ? item.sources : []
                      )
                        .map((source) => {
                          const snippet = source.snippet || "";
                          const webSearchSourceIndex = (
                            webSearchSources || []
                          ).findIndex(
                            (webSearchSource) =>
                              webSearchSource.url === source.url &&
                              (webSearchSource.snippet || "") === snippet,
                          );
                          return webSearchSourceIndex >= 0
                            ? webSearchSourceIndex
                            : null;
                        })
                        .filter(
                          (webSearchSourceIndex) =>
                            webSearchSourceIndex !== null,
                        );
                      if (!filtered.length) continue;
                      const items = [
                        ...new Set(
                          filtered
                            .map((sourceIndex) => {
                              const webSearchSource =
                                webSearchSources[sourceIndex];
                              if (webSearchSource?.faviconDomain)
                                return webSearchSource.faviconDomain;
                              try {
                                return new URL(webSearchSource.url).hostname;
                              } catch {
                                return null;
                              }
                            })
                            .filter(Boolean),
                        ),
                      ];
                      const joined = filtered.join(",");
                      const joined2 = items.join(",");
                      const citeLink = `[cite](#tm-cite:${joined}%7C${joined2})`;
                      const separator =
                        annotatedText.slice(
                          Math.max(0, endIndex - 3),
                          endIndex,
                        ) === "```"
                          ? "\n"
                          : "";
                      annotatedText =
                        annotatedText.slice(0, endIndex) +
                        separator +
                        citeLink +
                        annotatedText.slice(endIndex);
                    }
                  }
                }
                return annotatedText;
              })({
                block,
                webSearchSources,
                fileAttachments,
              })
            : block.text,
          fallbackKey,
        )
      ) : block.type === "thinking" ? (
        showThinkingBlock && block.thinking ? (
          <ThinkingBlockView
            durationSeconds={Math.round(
              (block._reasoning_finish - block._reasoning_start) / 1e3,
            )}
            renderTextContent={renderTextContent}
            content={block.thinking}
            key={fallbackKey}
          />
        ) : null
      ) : block.type === "tool_use" ? null : block.type ===
        ATTACHMENT_REF_TYPE ? (
        <ImageContentBlock
          attachmentID={block.id}
          key={block.id || fallbackKey}
        />
      ) : block.type === "image_url" ? (
        <Stack fullWidth>
          <img
            src={block.image_url?.url}
            {...getImageProps({
              src: block.image_url?.url,
              className: "max-w-full rounded-md !my-0",
            })}
          />
        </Stack>
      ) : block.type === "tm_image_file" ? (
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
      ) : block.type === PROVIDER_TOOL_CALL_TYPE ? (
        <ToolCodeBlock
          block={block}
          content={message.content}
          key={block.id || fallbackKey}
        />
      ) : block.type ===
        PROVIDER_TOOL_CALL_RESULT_TYPE ? null : ATTACHMENT_BLOCK_TYPES.includes(
          block.type,
        ) ? (
        <Stack
          layout="column"
          align="start"
          justify="start"
          gap="2"
          fullWidth
          mb="2"
          mt="1"
        >
          <BlockAllowPreviewView block={block} />
        </Stack>
      ) : (
        <Box
          fill="grayLight"
          padding="2"
          rounded="md"
          textSize="xs"
          my="2"
          fitWidth
          tone="captionGray"
          italic
          key={fallbackKey}
        >
          <Trans id="Orqrxx" /* Unsupported Content Type */ />
        </Box>
      );
    const isMissing7 =
      !(isMissing3 && (message.function_call || message.tool_calls)) &&
      message.type !== "attachment" &&
      message.type !== "tool-response" &&
      message.content;
    const matches2 =
      message.role === "assistant" &&
      Array.isArray(message.content) &&
      message.content.filter((item) => item.type === "text").length !== 1;
    const name = message.function_call?.name;
    const threadPosition = message.threads?.length
      ? message.threads.findLastIndex(
          (thread) => new Date(thread.createdAt) <= new Date(message.createdAt),
        ) + 1
      : 0;
    return (
      <ResponseBlock
        message={message}
        showAvatar={showAvatar}
        selectMode={selectMode}
        isPinned={isPinned}
        renderOnlyPart={renderOnlyPart}
        responseSelected={responseSelected}
        contentWidth={contentWidth}
        onResponseSelected={onResponseSelected}
        invisibleAvatar={invisibleAvatar}
        renderAvatar={renderAvatar}
        isEditting={isEditting}
        showActions={showActions}
        inView={inView}
        index={index}
        rawContent={messageText}
        isMissing={isMissing7}
        onRegenerateMessage={onRegenerateMessage}
        matches={matches2}
        audioEnabled={audioEnabled}
        isMissing2={isMissing5}
        showRaw={showRaw}
        setShowRaw={setShowRaw}
        onDeleteMessage={onDeleteMessage}
        onEditMessage={onEditMessage}
        setState={setShowAudio}
        setPlayOnMount={setPlayOnMount}
        speechPlayerRef={speechPlayerRef}
        onPinMessage={onPinMessage}
        onForkChat={onForkChat}
        showTimestamp={showTimestamp}
        pinMessageToUrl={pinMessageToUrl}
        disabled={disabled}
        onlyShowActions={onlyShowActions}
        changeExcludeContextStatus={changeExcludeContextStatus}
        onToggleSelectMode={onToggleSelectMode}
        ref={inViewRef}
        fontSize={fontSize}
        generalInstructions={generalInstructions}
        isMissing3={isMissing3}
        name={name}
        divRef={divRef}
        isMissing4={isMissing2}
        showThinkingBlock={showThinkingBlock}
        renderTextContent={renderTextContent}
        showPinArtifact={showPinArtifact}
        artifactsPinned={artifactsPinned}
        plugin={plugin}
        artifactVersion={artifactVersion}
        onArtifactSelect={onArtifactSelect}
        components={components}
        handlePinArtifact={handlePinArtifact}
        onShareArtifact={onShareArtifact}
        isMissing5={isMissing4}
        isMissing6={isMissing}
        getContent={getContent}
        renderBlock={Component}
        functionInfo={functionInfo}
        toolArgumentsText={toolArgumentsText}
        to={to}
        getToolResultMessage={getToolResultMessage}
        lookupPluginByCallParam={lookupPluginByCallParam}
        onToolCallClick={onToolCallClick}
        showAudio={showAudio}
        onSpeechSettingClick={onSpeechSettingClick}
        playOnMount={playOnMount}
        speechSettings={speechSettings}
        sources={webSearchSources}
        onWebSearchSourcesClick={onWebSearchSourcesClick}
        onSetMessageThreadIndex={onSetMessageThreadIndex}
        amount={threadPosition}
        reason={truncationReason}
        isTruncated={isTruncated}
        fileAttachments={fileAttachments}
      />
    );
  });
}
