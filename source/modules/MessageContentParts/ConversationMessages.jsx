import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import { renderResponseBlock } from "./ConversationMessagesViews/ResponseBlock.jsx";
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
    let { _: eU } = useLingui(),
      ez = !renderOnlyPart || "content" === renderOnlyPart,
      eG = ez && eb(message),
      eW = eG ? getTruncationReason(message) : null,
      eq = !renderOnlyPart || "thinking" === renderOnlyPart,
      eV = !renderOnlyPart || "tools" === renderOnlyPart,
      eK = !renderOnlyPart || "provider-tools" === renderOnlyPart,
      { attachmentRegistry } = useAttachmentViewer(),
      { getImageProps } = useViewableImageProps(),
      [showRaw, setShowRaw] = React.useState(false),
      [eQ, e0] = React.useState(defaultShowAudio),
      [playOnMount, setPlayOnMount] = React.useState(false),
      [e2, e4] = React.useState(animateCharacters ? "" : null),
      divRef = React.useRef(null);
    React.useEffect(() => {
      defaultShowAudio && e0(true);
    }, [defaultShowAudio]);
    let e7 = React.useMemo(
        () =>
          (function ({ contentBlocks }) {
            let t = Array.isArray(contentBlocks) ? contentBlocks : [],
              n = new Map();
            for (let e of t)
              if (e?.type === "text") {
                for (let t of Array.isArray(e?.textAnnotations)
                  ? e.textAnnotations
                  : [])
                  if (t?.type === "tm_web_search_source")
                    for (let e of Array.isArray(t?.sources) ? t.sources : []) {
                      let s = "string" == typeof e?.url ? e.url : "";
                      if (!s) continue;
                      let a = "string" == typeof e?.title ? e.title : void 0,
                        i = "string" == typeof e?.snippet ? e.snippet : void 0,
                        l =
                          "string" == typeof e?.faviconDomain
                            ? e.faviconDomain
                            : void 0,
                        r = `${s}::${i || ""}`;
                      if (n.has(r)) continue;
                      let o = createPrefixedUrlKey({
                        prefix: "ws_src",
                        url: r,
                      });
                      n.set(r, {
                        id: o || s,
                        url: s,
                        ...(a
                          ? {
                              title: a,
                            }
                          : {}),
                        ...(i
                          ? {
                              snippet: i,
                            }
                          : {}),
                        ...(l
                          ? {
                              faviconDomain: l,
                            }
                          : {}),
                        ...(t?.apiType
                          ? {
                              provider: t.apiType,
                            }
                          : {}),
                      });
                    }
              }
            return Array.from(n.values());
          })({
            contentBlocks: message?.content,
          }),
        [message.content],
      ),
      e8 = React.useMemo(
        () =>
          (function ({ contentBlocks }) {
            let t = Array.isArray(contentBlocks) ? contentBlocks : [],
              n = new Map(),
              s = t.filter((e) => !!e?.metadata?.fileID);
            for (let e of t)
              if (e?.type === "text")
                for (let t of Array.isArray(e?.textAnnotations)
                  ? e.textAnnotations
                  : []) {
                  if (t?.type !== "tm_file_attachment") continue;
                  let e = "string" == typeof t?.fileID ? t.fileID : "",
                    a = "string" == typeof t?.fileName ? t.fileName : "",
                    i = "string" == typeof t?.apiType ? t.apiType : "",
                    l = `${i}:${e || a}`;
                  if (l.trim())
                    if (n.has(l)) {
                      let t = n.get(l);
                      n.set(l, {
                        ...t,
                        fileID: t?.fileID || e,
                        fileName: t?.fileName || a,
                        apiType: t?.apiType || i,
                      });
                    } else {
                      let r = s.find(
                        (t) =>
                          t?.metadata?.fileID === e ||
                          (a && t?.metadata?.name === a),
                      );
                      n.set(l, {
                        id: `tm_file_${md5Hash(l)}`,
                        fileID: e,
                        fileName: a,
                        apiType: i,
                        originalAnnotation: t?.originalAnnotation,
                        attachmentFile: r || null,
                      });
                    }
                }
            return Array.from(n.values());
          })({
            contentBlocks: handleContentAttachments({
              content: message?.content,
              attachments: attachmentRegistry,
            }),
          }),
        [message.content, attachmentRegistry],
      ),
      { ref, inView } = useInView(),
      te = React.useRef(null),
      tt = React.useMemo(
        () =>
          Array.isArray(message.content)
            ? message.content.filter((e) =>
                "thinking" === e.type
                  ? eq
                  : e.type === PROVIDER_TOOL_CALL_TYPE
                    ? eK
                    : !(
                        e.type === PROVIDER_TOOL_CALL_RESULT_TYPE ||
                        !ez ||
                        [
                          "server_tool_use",
                          "web_search_tool_result",
                          "web_fetch_tool_result",
                          "text_editor_code_execution_tool_result",
                          "bash_code_execution_tool_result",
                          "redacted_thinking",
                        ].includes(e.type)
                      ),
              )
            : message.content,
        [message.content, ez, eq, eK],
      ),
      tn = ez ? getMessageText(message.content) : "";
    "assistant" === message.role && (tn = wrapJsonInCodeFence(tn));
    MountEffectHook(() => {
      if (!animateCharacters) return;
      let e = setInterval(() => {
        e4((t) => {
          if (null === t || !(t.length < tn.length)) {
            clearInterval(e);
            return null;
          }
          {
            let e = Math.floor(8 * Math.random()) + 3;
            return tn.substring(0, t.length + e);
          }
        });
      }, 50);
      return () => {
        clearInterval(e);
      };
    });
    let ts = !!tn,
      ta = React.useMemo(
        () =>
          message.function_call?.arguments
            ? handleArgsToolInfo({
                args: message.function_call.arguments,
                toolInfo: functionInfo,
              })
            : "",
        [functionInfo, message],
      ),
      ti = React.useCallback(() => {
        onPinArtifact(message.uuid);
      }, [message.uuid, onPinArtifact]),
      tl = React.useMemo(
        () =>
          MessageRenderingView({
            showTableActions: true,
            showOpenInCodePen,
          }),
        [showOpenInCodePen],
      ),
      tr = React.useCallback(() => {
        let { chatId } = parseChatHash(window.location.href);
        window.location.href = `${window.location.origin}/#chat=${chatId}&messageId=${message.uuid}`;
      }, [message]);
    if (
      ("system" === message.role && !showSystemMessage) ||
      "training-message" === message.type
    )
      return null;
    let to = (e, { alwaysShowRichContent } = {}) => {
        if (!e) return false;
        let n = e?.uuid ? e : lookupPluginByCallParam?.(e);
        return (
          ((n?.id !== SEARCH_KB_PLUGIN.id &&
            n?.id !== READ_KB_DOCUMENT_PLUGIN.id) ||
            !!showKnowledgeBaseResults) &&
          ((!!alwaysShowRichContent && n?.outputType !== "respond_to_ai") ||
            !n?.hideUsageInUserConversation)
        );
      },
      td =
        "tool" === message.role &&
        lookupPluginByCallParam?.({
          pluginUUID: message.pluginUUID,
          function: {
            name: message.name,
          },
        }),
      tc = td?.authenticationType === "AUTH_TYPE_OAUTH" && false === to(td);
    if ("tool-response" === message.type && "error" === message.format)
      return null;
    if (tc)
      return (
        <div className="overflow-x-clip">
          <div className="text-start text-xs italic px-2 ps-[56px] bg-white dark:bg-gray-950 text-gray-500 [box-shadow:--shadow] dark:[box-shadow:--shadow-dark]">
            <Trans
              id="mo4Tok"
              values={{
                0: td.title,
              }}
              components={{
                0: <PluginOauthDisconnectButtonView plugin={td} />,
              }}
            />
          </div>
        </div>
      );
    if (
      ("tool" === message.role &&
        (!message.content ||
          message.content.startsWith?.(`<${TM_PLUGIN_OUTPUT_TYPE}`) ||
          (td &&
            false ===
              to(td, {
                alwaysShowRichContent: true,
              })) ||
          message?.pluginResponse?.type === "hidden")) ||
      ("tool-response" === message.type &&
        message?.pluginResponse?.type === "respond_to_ai") ||
      (eV &&
        !eG &&
        !(ez && getMessageText(message.content)) &&
        !(eK && hasProviderToolCalls(message)) &&
        message.tool_calls &&
        message.tool_calls.filter(Boolean).every((e) => false === to(e)))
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
          <div className="font-semibold">
            <Trans id="CBvQ0G" />
          </div>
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
      let s = !message.contextSummary?.content;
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
          <div className="font-semibold">
            {s ? (
              <ReactJsxRuntime.Fragment>
                <LoadingSpinner className="w-4 h-4 inline-block me-1 mb-0.5 text-gray-400 dark:text-gray-500" />
                <Trans id="y9yTo2" />
              </ReactJsxRuntime.Fragment>
            ) : (
              <span>
                <MagicWandIcon className="w-4 h-4 inline-block me-1 mb-0.5 text-gray-400 dark:text-gray-500" />
                <span
                  data-tooltip-id="global"
                  data-tooltip-content={eU({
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
          </div>
          {showRaw && !s ? (
            <div>
              <div className="text-gray-500 mt-2 p-2 mx-2 border border-gray-200 rounded-md bg-gray-50 dark:bg-gray-800 dark:border-zinc-600 text-xs italic">
                <Trans id="cJPJA9" />
              </div>
              <div className="mt-2 text-xs text-gray-500 dark:text-gray-400 whitespace-pre-line text-start p-4">
                {message.contextSummary?.content}
              </div>
            </div>
          ) : null}
          {s ? null : (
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
    let tu = (e, n) => (
        <MathRenderer
          remarkPlugins={REMARK_PLUGINS}
          rehypePlugins={REHYPE_PLUGINS}
          components={tl}
          key={n}
        >
          {null !== e2 ? e2 : wrapJsonInCodeFence(e)}
        </MathRenderer>
      ),
      tm = (e, s) =>
        "text" === e.type ? (
          tu(
            e.textAnnotations
              ? (function ({ block, webSearchSources, fileAttachments }) {
                  let text = block.text,
                    a = block.textAnnotations || [];
                  if (!a.length) return text;
                  let i = [...a].sort((e, t) => t.endIndex - e.endIndex),
                    l = text;
                  for (let e of i) {
                    let startIndex = e.startIndex,
                      endIndex = e.endIndex;
                    if (
                      "number" == typeof endIndex &&
                      !(endIndex < 0) &&
                      !(endIndex > l.length)
                    ) {
                      if ("tm_file_attachment" === e.type) {
                        let t = e.fileName || "file",
                          i = e.fileID || "",
                          r =
                            Array.isArray(fileAttachments) &&
                            fileAttachments.length > 0
                              ? fileAttachments.findIndex(
                                  (e) => e.fileID === i || e.fileName === t,
                                )
                              : -1,
                          o = l.slice(0, startIndex).endsWith("]("),
                          d = endIndex;
                        o && ")" === l[endIndex] && (d = endIndex + 1);
                        let c = `[file](#tm-file:${r}%7C${encodeURIComponent(t)})`;
                        l = l.slice(0, d) + c + l.slice(d);
                        continue;
                      }
                      if ("tm_web_search_source" === e.type) {
                        let n = (Array.isArray(e.sources) ? e.sources : [])
                          .map((e) => {
                            let n = e.snippet || "",
                              s = (webSearchSources || []).findIndex(
                                (t) =>
                                  t.url === e.url && (t.snippet || "") === n,
                              );
                            return s >= 0 ? s : null;
                          })
                          .filter((e) => null !== e);
                        if (!n.length) continue;
                        let s = [
                            ...new Set(
                              n
                                .map((e) => {
                                  let n = webSearchSources[e];
                                  if (n?.faviconDomain) return n.faviconDomain;
                                  try {
                                    return new URL(n.url).hostname;
                                  } catch {
                                    return null;
                                  }
                                })
                                .filter(Boolean),
                            ),
                          ],
                          i = n.join(","),
                          r = s.join(","),
                          o = `[cite](#tm-cite:${i}%7C${r})`,
                          d =
                            "```" ===
                            l.slice(Math.max(0, endIndex - 3), endIndex)
                              ? "\n"
                              : "";
                        l = l.slice(0, endIndex) + d + o + l.slice(endIndex);
                      }
                    }
                  }
                  return l;
                })({
                  block: e,
                  webSearchSources: e7,
                  fileAttachments: e8,
                })
              : e.text,
            s,
          )
        ) : "thinking" === e.type ? (
          showThinkingBlock && e.thinking ? (
            <ThinkingBlockView
              durationSeconds={Math.round(
                (e._reasoning_finish - e._reasoning_start) / 1e3,
              )}
              renderTextContent={tu}
              content={e.thinking}
              key={s}
            />
          ) : null
        ) : "tool_use" === e.type ? null : e.type === ATTACHMENT_REF_TYPE ? (
          <ImageContentBlock attachmentID={e.id} key={e.id || s} />
        ) : "image_url" === e.type ? (
          <div className="w-full">
            <img
              src={e.image_url?.url}
              {...getImageProps({
                src: e.image_url?.url,
                className: "max-w-full rounded-md !my-0",
              })}
            />
          </div>
        ) : "tm_image_file" === e.type ? (
          <div className="w-full">
            <AttachmentBlobUrlHook attachment={e}>
              {({ blobURL }) => (
                <img
                  src={blobURL || e.metadata?.base64}
                  {...getImageProps({
                    src: blobURL || e.metadata?.base64,
                    alt: e.metadata?.alt,
                    name: e.metadata?.name,
                    className: "max-w-full rounded-md !my-0",
                  })}
                />
              )}
            </AttachmentBlobUrlHook>
          </div>
        ) : e.type === PROVIDER_TOOL_CALL_TYPE ? (
          <ToolCodeBlock block={e} content={message.content} key={e.id || s} />
        ) : e.type ===
          PROVIDER_TOOL_CALL_RESULT_TYPE ? null : ATTACHMENT_BLOCK_TYPES.includes(
            e.type,
          ) ? (
          <div className="mt-1 flex items-start justify-start flex-col gap-2 mb-2 w-full">
            <BlockAllowPreviewView block={e} />
          </div>
        ) : (
          <div
            className="text-gray-500 text-xs my-2 italic p-2 bg-gray-100 dark:bg-gray-800 rounded-md w-fit"
            key={s}
          >
            <Trans id="Orqrxx" />
          </div>
        ),
      tx =
        !(eV && (message.function_call || message.tool_calls)) &&
        "attachment" !== message.type &&
        "tool-response" !== message.type &&
        message.content,
      tp =
        "assistant" === message.role &&
        Array.isArray(message.content) &&
        1 !== message.content.filter((e) => "text" === e.type).length,
      th = message.function_call?.name,
      tf = message.threads?.length
        ? message.threads.findLastIndex(
            (e) => new Date(e.createdAt) <= new Date(message.createdAt),
          ) + 1
        : 0;
    return renderResponseBlock({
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
    });
  });
}
