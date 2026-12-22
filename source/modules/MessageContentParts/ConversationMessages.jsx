import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import { ResponseBlock } from "./ConversationMessagesViews/ResponseBlock.jsx";
import * as React from "react";
import {
  eb,
  getTruncationReason,
  createPrefixedUrlKey,
  wrapJsonInCodeFence,
  joinClassNames2,
  MessageItem,
} from "../MessageContent.jsx";
import { BlockAllowPreviewView } from "../chat/ImageContentBlock.jsx";
import { ToolCodeBlock } from "../chat/ArtifactCardsAndSearchSources.jsx";
import { AttachmentBlobUrlHook } from "../attachments/AttachmentBlobUrlHook.jsx";
import { ImageContentBlock } from "../chat/ImageContentBlock.jsx";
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
import { useInView } from "../ui/IntersectionObserverUtilities.jsx";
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
import { useViewableImageProps } from "../chat/AttachmentAndImageViewer.jsx";
import { useAttachmentViewer } from "../chat/AttachmentAndImageViewer.jsx";
import {
  DEFAULT_CONTENT_WIDTH,
  SEARCH_KB_PLUGIN,
  READ_KB_DOCUMENT_PLUGIN,
  TM_PLUGIN_OUTPUT_TYPE,
  ATTACHMENT_BLOCK_TYPES,
} from "../state/ApplicationConstants.jsx";
import { useLingui, Trans } from "@lingui/react";
import { PluginOauthDisconnectButtonView } from "./PluginOauthDisconnectButtonView.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { ThinkingBlockView } from "./ThinkingBlockView.jsx";
import "./UserMessageView.jsx";
import "./WebsearchCallsBlockView.jsx";
import "./ToolUseDetailsButtonView.jsx";
import "./ResponseCitationsToggleButtonView.jsx";
import "./WebsearchSourcesButtonView.jsx";
import { Stack } from "../components/ui/Stack.jsx";
export function createConversationMessages() {
  return React.memo(function ({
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
    let { _: _ } = useLingui(),
      isMissing = !renderOnlyPart || "content" === renderOnlyPart,
      value = isMissing && eb(message),
      value2 = value ? getTruncationReason(message) : null,
      isMissing2 = !renderOnlyPart || "thinking" === renderOnlyPart,
      isMissing3 = !renderOnlyPart || "tools" === renderOnlyPart,
      isMissing4 = !renderOnlyPart || "provider-tools" === renderOnlyPart,
      { attachmentRegistry } = useAttachmentViewer(),
      { getImageProps } = useViewableImageProps(),
      [showRaw, setShowRaw] = React.useState(false),
      [state, setState] = React.useState(defaultShowAudio),
      [playOnMount, setPlayOnMount] = React.useState(false),
      [state2, setState2] = React.useState(animateCharacters ? "" : null),
      divRef = React.useRef(null);
    React.useEffect(() => {
      defaultShowAudio && setState(true);
    }, [defaultShowAudio]);
    let value3 = React.useMemo(
        () =>
          (function ({ contentBlocks }) {
            let items = Array.isArray(contentBlocks) ? contentBlocks : [],
              map = new Map();
            for (let item of items)
              if (item?.type === "text") {
                for (let item2 of Array.isArray(item?.textAnnotations)
                  ? item.textAnnotations
                  : [])
                  if (item2?.type === "tm_web_search_source")
                    for (let item3 of Array.isArray(item2?.sources)
                      ? item2.sources
                      : []) {
                      let url = "string" == typeof item3?.url ? item3.url : "";
                      if (!url) continue;
                      let title =
                          "string" == typeof item3?.title
                            ? item3.title
                            : void 0,
                        snippet =
                          "string" == typeof item3?.snippet
                            ? item3.snippet
                            : void 0,
                        faviconDomain =
                          "string" == typeof item3?.faviconDomain
                            ? item3.faviconDomain
                            : void 0,
                        text = `${url}::${snippet || ""}`;
                      if (map.has(text)) continue;
                      let prefixedUrlKey = createPrefixedUrlKey({
                        prefix: "ws_src",
                        url: text,
                      });
                      map.set(text, {
                        id: prefixedUrlKey || url,
                        url: url,
                        ...(title
                          ? {
                              title: title,
                            }
                          : {}),
                        ...(snippet
                          ? {
                              snippet: snippet,
                            }
                          : {}),
                        ...(faviconDomain
                          ? {
                              faviconDomain: faviconDomain,
                            }
                          : {}),
                        ...(item2?.apiType
                          ? {
                              provider: item2.apiType,
                            }
                          : {}),
                      });
                    }
              }
            return Array.from(map.values());
          })({
            contentBlocks: message?.content,
          }),
        [message.content],
      ),
      value4 = React.useMemo(
        () =>
          (function ({ contentBlocks }) {
            let items = Array.isArray(contentBlocks) ? contentBlocks : [],
              map = new Map(),
              filtered = items.filter((item) => !!item?.metadata?.fileID);
            for (let item of items)
              if (item?.type === "text")
                for (let item2 of Array.isArray(item?.textAnnotations)
                  ? item.textAnnotations
                  : []) {
                  if (item2?.type !== "tm_file_attachment") continue;
                  let fileID =
                      "string" == typeof item2?.fileID ? item2.fileID : "",
                    fileName =
                      "string" == typeof item2?.fileName ? item2.fileName : "",
                    apiType =
                      "string" == typeof item2?.apiType ? item2.apiType : "",
                    text = `${apiType}:${fileID || fileName}`;
                  if (text.trim())
                    if (map.has(text)) {
                      let value5 = map.get(text);
                      map.set(text, {
                        ...value5,
                        fileID: value5?.fileID || fileID,
                        fileName: value5?.fileName || fileName,
                        apiType: value5?.apiType || apiType,
                      });
                    } else {
                      let found = filtered.find(
                        (item3) =>
                          item3?.metadata?.fileID === fileID ||
                          (fileName && item3?.metadata?.name === fileName),
                      );
                      map.set(text, {
                        id: `tm_file_${md5Hash(text)}`,
                        fileID: fileID,
                        fileName: fileName,
                        apiType: apiType,
                        originalAnnotation: item2?.originalAnnotation,
                        attachmentFile: found || null,
                      });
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
      ),
      { ref, inView } = useInView(),
      ref2 = React.useRef(null),
      value6 = React.useMemo(
        () =>
          Array.isArray(message.content)
            ? message.content.filter((item) =>
                "thinking" === item.type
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
      ),
      text2 = isMissing ? getMessageText(message.content) : "";
    "assistant" === message.role && (text2 = wrapJsonInCodeFence(text2));
    MountEffectHook(() => {
      if (!animateCharacters) return;
      let setIntervalResult = setInterval(() => {
        setState2((previousState2) => {
          if (
            null === previousState2 ||
            !(previousState2.length < text2.length)
          ) {
            clearInterval(setIntervalResult);
            return null;
          }
          {
            let amount = Math.floor(8 * Math.random()) + 3;
            return text2.substring(0, previousState2.length + amount);
          }
        });
      }, 50);
      return () => {
        clearInterval(setIntervalResult);
      };
    });
    let isMissing5 = !!text2,
      value7 = React.useMemo(
        () =>
          message.function_call?.arguments
            ? handleArgsToolInfo({
                args: message.function_call.arguments,
                toolInfo: functionInfo,
              })
            : "",
        [functionInfo, message],
      ),
      value8 = React.useCallback(() => {
        onPinArtifact(message.uuid);
      }, [message.uuid, onPinArtifact]),
      components = React.useMemo(
        () =>
          MessageRenderingView({
            showTableActions: true,
            showOpenInCodePen,
          }),
        [showOpenInCodePen],
      ),
      value9 = React.useCallback(() => {
        let { chatId } = parseChatHash(window.location.href);
        window.location.href = `${window.location.origin}/#chat=${chatId}&messageId=${message.uuid}`;
      }, [message]);
    if (
      ("system" === message.role && !showSystemMessage) ||
      "training-message" === message.type
    )
      return null;
    let callback = (value5, { alwaysShowRichContent } = {}) => {
        if (!value5) return false;
        let lookupPluginByCallParamResult = value5?.uuid
          ? value5
          : lookupPluginByCallParam?.(value5);
        return (
          ((lookupPluginByCallParamResult?.id !== SEARCH_KB_PLUGIN.id &&
            lookupPluginByCallParamResult?.id !== READ_KB_DOCUMENT_PLUGIN.id) ||
            !!showKnowledgeBaseResults) &&
          ((!!alwaysShowRichContent &&
            lookupPluginByCallParamResult?.outputType !== "respond_to_ai") ||
            !lookupPluginByCallParamResult?.hideUsageInUserConversation)
        );
      },
      plugin =
        "tool" === message.role &&
        lookupPluginByCallParam?.({
          pluginUUID: message.pluginUUID,
          function: {
            name: message.name,
          },
        }),
      matches =
        plugin?.authenticationType === "AUTH_TYPE_OAUTH" &&
        false === callback(plugin);
    if ("tool-response" === message.type && "error" === message.format)
      return null;
    if (matches)
      return (
        <div className="overflow-x-clip">
          <div className="text-start text-xs italic px-2 ps-[56px] bg-white dark:bg-gray-950 text-gray-500 [box-shadow:--shadow] dark:[box-shadow:--shadow-dark]">
            <Trans
              id="mo4Tok"
              values={{
                0: plugin.title,
              }}
              components={{
                0: <PluginOauthDisconnectButtonView plugin={plugin} />,
              }}
            />
          </div>
        </div>
      );
    if (
      ("tool" === message.role &&
        (!message.content ||
          message.content.startsWith?.(`<${TM_PLUGIN_OUTPUT_TYPE}`) ||
          (plugin &&
            false ===
              callback(plugin, {
                alwaysShowRichContent: true,
              })) ||
          message?.pluginResponse?.type === "hidden")) ||
      ("tool-response" === message.type &&
        message?.pluginResponse?.type === "respond_to_ai") ||
      (isMissing3 &&
        !value &&
        !(isMissing && getMessageText(message.content)) &&
        !(isMissing4 && hasProviderToolCalls(message)) &&
        message.tool_calls &&
        message.tool_calls
          .filter(Boolean)
          .every((item) => false === callback(item)))
    )
      return null;
    if ("clear-context" === message.type)
      return (
        <div
          data-element-id="clear-context-divider"
          data-element-key={message.uuid}
          className={joinClassNames2(
            "relative group response-block text-xs text-gray-400 text-center my-10 border-b border-gray-300 p-2 dark:border-zinc-700 dark:text-zinc-500 hover:bg-gray-50 dark:hover:bg-gray-900 mx-auto",
          )}
          style={{
            maxWidth: contentWidth,
          }}
        >
          <Stack weight="semibold">
            <Trans id="CBvQ0G" />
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
    if ("tm_context_summary" === message.type) {
      if (!showContextSummary) return null;
      let isMissing6 = !message.contextSummary?.content;
      return (
        <div
          data-element-id="context-summary-divider"
          data-element-key={message.uuid}
          className={joinClassNames2(
            "relative group response-block text-xs text-gray-400 text-start p-2 dark:border-zinc-700 dark:text-zinc-500 hover:bg-gray-50 dark:hover:bg-gray-900 mx-auto my-2",
          )}
          style={{
            maxWidth: contentWidth,
          }}
        >
          <Stack weight="semibold">
            {isMissing6 ? (
              <ReactJsxRuntime.Fragment>
                <LoadingSpinner className="w-4 h-4 inline-block me-1 mb-0.5 text-gray-400 dark:text-gray-500" />
                <Trans id="y9yTo2" />
              </ReactJsxRuntime.Fragment>
            ) : (
              <span>
                <MagicWandIcon className="w-4 h-4 inline-block me-1 mb-0.5 text-gray-400 dark:text-gray-500" />
                <span
                  data-tooltip-id="global"
                  data-tooltip-content={_({
                    id: "QodY4d",
                    values: {
                      0:
                        message.contextSummary?.summarizedMessagesCount ||
                        "Some",
                    },
                  })}
                >
                  <Trans id="Gn62Xj" />{" "}
                </span>
                {showRaw ? (
                  <button
                    data-element-id="response-collapse-raw-button"
                    onClick={() => setShowRaw(false)}
                    className="underline font-normal"
                  >
                    <Trans id="-53zPu" />
                  </button>
                ) : null}
              </span>
            )}
          </Stack>
          {showRaw && !isMissing6 ? (
            <div>
              <div className="text-gray-500 mt-2 p-2 mx-2 border border-gray-200 rounded-md bg-gray-50 dark:bg-gray-800 dark:border-zinc-600 text-xs italic">
                <Trans id="cJPJA9" />
              </div>
              <div className="mt-2 text-xs text-gray-500 dark:text-gray-400 whitespace-pre-line text-start p-4">
                {message.contextSummary?.content}
              </div>
            </div>
          ) : null}
          {isMissing6 ? null : (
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
    let renderTextContent = (value5, value10) => (
        <MathRenderer
          remarkPlugins={REMARK_PLUGINS}
          rehypePlugins={REHYPE_PLUGINS}
          components={components}
          key={value10}
        >
          {null !== state2 ? state2 : wrapJsonInCodeFence(value5)}
        </MathRenderer>
      ),
      Component = (props, value5) =>
        "text" === props.type ? (
          renderTextContent(
            props.textAnnotations
              ? (function ({ block, webSearchSources, fileAttachments }) {
                  let text = block.text,
                    textAnnotations = block.textAnnotations || [];
                  if (!textAnnotations.length) return text;
                  let sorted = [...textAnnotations].sort(
                      (left, right) => right.endIndex - left.endIndex,
                    ),
                    value10 = text;
                  for (let item of sorted) {
                    let startIndex = item.startIndex,
                      endIndex = item.endIndex;
                    if (
                      "number" == typeof endIndex &&
                      !(endIndex < 0) &&
                      !(endIndex > value10.length)
                    ) {
                      if ("tm_file_attachment" === item.type) {
                        let fileName = item.fileName || "file",
                          fileID = item.fileID || "",
                          value11 =
                            Array.isArray(fileAttachments) &&
                            fileAttachments.length > 0
                              ? fileAttachments.findIndex(
                                  (fileAttachment) =>
                                    fileAttachment.fileID === fileID ||
                                    fileAttachment.fileName === fileName,
                                )
                              : -1,
                          value12 = value10.slice(0, startIndex).endsWith("]("),
                          value13 = endIndex;
                        value12 &&
                          ")" === value10[endIndex] &&
                          (value13 = endIndex + 1);
                        let text3 = `[file](#tm-file:${value11}%7C${encodeURIComponent(fileName)})`;
                        value10 =
                          value10.slice(0, value13) +
                          text3 +
                          value10.slice(value13);
                        continue;
                      }
                      if ("tm_web_search_source" === item.type) {
                        let filtered = (
                          Array.isArray(item.sources) ? item.sources : []
                        )
                          .map((item2) => {
                            let snippet = item2.snippet || "",
                              index2 = (webSearchSources || []).findIndex(
                                (item3) =>
                                  item3.url === item2.url &&
                                  (item3.snippet || "") === snippet,
                              );
                            return index2 >= 0 ? index2 : null;
                          })
                          .filter((item2) => null !== item2);
                        if (!filtered.length) continue;
                        let items = [
                            ...new Set(
                              filtered
                                .map((item2) => {
                                  let webSearchSource = webSearchSources[item2];
                                  if (webSearchSource?.faviconDomain)
                                    return webSearchSource.faviconDomain;
                                  try {
                                    return new URL(webSearchSource.url)
                                      .hostname;
                                  } catch {
                                    return null;
                                  }
                                })
                                .filter(Boolean),
                            ),
                          ],
                          joined = filtered.join(","),
                          joined2 = items.join(","),
                          text3 = `[cite](#tm-cite:${joined}%7C${joined2})`,
                          text4 =
                            "```" ===
                            value10.slice(Math.max(0, endIndex - 3), endIndex)
                              ? "\n"
                              : "";
                        value10 =
                          value10.slice(0, endIndex) +
                          text4 +
                          text3 +
                          value10.slice(endIndex);
                      }
                    }
                  }
                  return value10;
                })({
                  block: props,
                  webSearchSources: value3,
                  fileAttachments: value4,
                })
              : props.text,
            value5,
          )
        ) : "thinking" === props.type ? (
          showThinkingBlock && props.thinking ? (
            <ThinkingBlockView
              durationSeconds={Math.round(
                (props._reasoning_finish - props._reasoning_start) / 1e3,
              )}
              renderTextContent={renderTextContent}
              content={props.thinking}
              key={value5}
            />
          ) : null
        ) : "tool_use" === props.type ? null : props.type ===
          ATTACHMENT_REF_TYPE ? (
          <ImageContentBlock attachmentID={props.id} key={props.id || value5} />
        ) : "image_url" === props.type ? (
          <Stack fullWidth>
            <img
              src={props.image_url?.url}
              {...getImageProps({
                src: props.image_url?.url,
                className: "max-w-full rounded-md !my-0",
              })}
            />
          </Stack>
        ) : "tm_image_file" === props.type ? (
          <Stack fullWidth>
            <AttachmentBlobUrlHook attachment={props}>
              {({ blobURL }) => (
                <img
                  src={blobURL || props.metadata?.base64}
                  {...getImageProps({
                    src: blobURL || props.metadata?.base64,
                    alt: props.metadata?.alt,
                    name: props.metadata?.name,
                    className: "max-w-full rounded-md !my-0",
                  })}
                />
              )}
            </AttachmentBlobUrlHook>
          </Stack>
        ) : props.type === PROVIDER_TOOL_CALL_TYPE ? (
          <ToolCodeBlock
            block={props}
            content={message.content}
            key={props.id || value5}
          />
        ) : props.type ===
          PROVIDER_TOOL_CALL_RESULT_TYPE ? null : ATTACHMENT_BLOCK_TYPES.includes(
            props.type,
          ) ? (
          <Stack
            mt="1"
            layout="row"
            align="start"
            justify="start"
            className="flex-col"
            gap="2"
            mb="2"
            fullWidth
          >
            <BlockAllowPreviewView block={props} />
          </Stack>
        ) : (
          <div
            className="text-gray-500 text-xs my-2 italic p-2 bg-gray-100 dark:bg-gray-800 rounded-md w-fit"
            key={value5}
          >
            <Trans id="Orqrxx" />
          </div>
        ),
      isMissing7 =
        !(isMissing3 && (message.function_call || message.tool_calls)) &&
        "attachment" !== message.type &&
        "tool-response" !== message.type &&
        message.content,
      matches2 =
        "assistant" === message.role &&
        Array.isArray(message.content) &&
        1 !== message.content.filter((item) => "text" === item.type).length,
      name = message.function_call?.name,
      amount2 = message.threads?.length
        ? message.threads.findLastIndex(
            (thread) =>
              new Date(thread.createdAt) <= new Date(message.createdAt),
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
        tn={text2}
        tx={isMissing7}
        onRegenerateMessage={onRegenerateMessage}
        tp={matches2}
        audioEnabled={audioEnabled}
        ts={isMissing5}
        showRaw={showRaw}
        setShowRaw={setShowRaw}
        onDeleteMessage={onDeleteMessage}
        onEditMessage={onEditMessage}
        e0={setState}
        setPlayOnMount={setPlayOnMount}
        te={ref2}
        onPinMessage={onPinMessage}
        onForkChat={onForkChat}
        showTimestamp={showTimestamp}
        tr={value9}
        disabled={disabled}
        onlyShowActions={onlyShowActions}
        changeExcludeContextStatus={changeExcludeContextStatus}
        onToggleSelectMode={onToggleSelectMode}
        ref={ref}
        fontSize={fontSize}
        generalInstructions={generalInstructions}
        eV={isMissing3}
        th={name}
        divRef={divRef}
        eq={isMissing2}
        showThinkingBlock={showThinkingBlock}
        tu={renderTextContent}
        showPinArtifact={showPinArtifact}
        artifactsPinned={artifactsPinned}
        td={plugin}
        artifactVersion={artifactVersion}
        onArtifactSelect={onArtifactSelect}
        tl={components}
        ti={value8}
        onShareArtifact={onShareArtifact}
        eK={isMissing4}
        ez={isMissing}
        tt={value6}
        tm={Component}
        functionInfo={functionInfo}
        ta={value7}
        to={callback}
        getToolResultMessage={getToolResultMessage}
        lookupPluginByCallParam={lookupPluginByCallParam}
        onToolCallClick={onToolCallClick}
        eQ={state}
        onSpeechSettingClick={onSpeechSettingClick}
        playOnMount={playOnMount}
        speechSettings={speechSettings}
        e7={value3}
        onWebSearchSourcesClick={onWebSearchSourcesClick}
        onSetMessageThreadIndex={onSetMessageThreadIndex}
        tf={amount2}
        eW={value2}
        eG={value}
        e8={value4}
      />
    );
  });
}
