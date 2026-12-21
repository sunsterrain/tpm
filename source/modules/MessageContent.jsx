import { EyeOffIcon } from "./icons/EyeOffIcon.jsx";
import { EyeIcon } from "./icons/EyeIcon.jsx";
import { ClipboardCheckIcon } from "./icons/ClipboardCheckIcon.jsx";
import { PlayIcon } from "./icons/PlayIcon.jsx";
import { CodeFileIcon } from "./icons/CodeFileIcon.jsx";
import { TrashIcon } from "./icons/TrashIcon.jsx";
import { PinOutlineIcon } from "./icons/PinOutlineIcon.jsx";
import { renderResponseTimestampButton } from "./MessageContentViews/ResponseTimestampButton.jsx";
import "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import { ImageContentBlock } from "./chat/ImageContentBlock.jsx";
import "./audio/SpeechPlayer.jsx";
import "./chat/ArtifactCardsAndSearchSources.jsx";
import { BlockAllowPreviewView } from "./chat/ImageContentBlock.jsx";
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "./icons/LoadingSpinner.jsx";
import "./MathRenderer.jsx";
import "./plugins/PluginIcon.jsx";
import { RawContentPreview } from "./icons/ReactIconsSingleGlyph.jsx";
import "./chat/ArtifactPreviewAndToolbar.jsx";
import { useChatRuntimeContext } from "./chat/ChatRuntimeContext.jsx";
import * as React from "react";
import "react-tooltip";
import "./icons/OverlappingSquaresIcon.jsx";
import "./icons/MoreVerticalIcon.jsx";
import { ChecklistIcon } from "./icons/ClockSearchAndUtilityIcons.jsx";
import "./icons/EditPencilIcon.jsx";
import { BranchSplitIcon } from "./icons/EditChatAndExternalLinkIcons.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "./ChatUtilities.jsx";
import {
  isChatFeatureEnabled,
  formatLocalizedDate,
  md5Hash,
} from "./ChatUtilities.jsx";
import { TextDirectionHook } from "./i18n/TextDirectionHook.jsx";
import "./icons/ChevronDownIcon.jsx";
import { PaperclipIcon } from "./ChatStorage.jsx";
import {
  SKILL_RESOURCE_TYPE,
  ATTACHMENT_BLOCK_TYPES,
} from "./state/ApplicationConstants.jsx";
import { ATTACHMENT_REF_TYPE } from "./chat/AttachmentReferenceResolver.jsx";
import "./icons/AlertCircleIcon.jsx";
import "./attachments/AttachmentCommandRuntime.jsx";
import "./plugins/AttachmentParameterUtilities.jsx";
import { MemoryCommandRuntimeSection5 as MemoryCommandRuntimeSection5Import } from "./agents/MemoryCommandRuntime.jsx";
import "./chat/WebSearchActionLabels.jsx";
import "./chat/AttachmentAndImageViewer.jsx";
import "./ui/MountEffectHook.jsx";
import "./ui/IntersectionObserverUtilities.jsx";
import "./ui/LabeledCheckbox.jsx";
import "./icons/ChevronRightIcon.jsx";
import "./icons/PinFilledIcon.jsx";
import "./MessageRendering.jsx";
import {
  hasProviderToolCalls,
  PROVIDER_TOOL_CALL_TYPE,
  PROVIDER_TOOL_CALL_RESULT_TYPE,
} from "./providers/ProviderToolConstants.jsx";
import "./attachments/AttachmentBlobUrlHook.jsx";
import "./state/IsHttpUrl.jsx";
import { WarningIcon } from "./icons/ReactIconsMediumPack.jsx";
import "react-hot-toast";
import { LocalState } from "./LocalState.jsx";
import "./ui/ConfirmationButton.jsx";
var LoadingSpinnerApi = LoadingSpinnerApiImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
let L = [
  "edit",
  "delete",
  "copy",
  "show-raw",
  "play",
  "fork",
  "pin",
  "regenerate",
  "exclude-context",
];
let MessageItem = React.memo(function ({
  index,
  message,
  onDelete,
  onEditMessage,
  setShowRaw,
  showRawButton,
  showDeleteButton = true,
  showCopy = true,
  showRaw,
  showEdit,
  editDisabled,
  showFork = true,
  textContent,
  showPlayButton,
  onPlay,
  showPin,
  onPin,
  pinned,
  onForkChat,
  showTimestamp,
  pinMessageToUrl,
  onlyShowActions = L,
  showRegenerate = false,
  changeExcludeContextStatus,
  onRegenerateMessage,
  selectMode = false,
  onToggleSelectMode,
}) {
  let { _: J } = useLingui(),
    { inlineStartPlace } = TextDirectionHook(),
    { chatFeatures } = useChatRuntimeContext().serverHostConfig || {},
    [ee, et] = React.useState(false),
    [en, es] = React.useState(false);
  React.useEffect(() => {
    let e;
    if (en) {
      e = setTimeout(() => {
        es(false);
      }, 2e3);
      return () => {
        clearTimeout(e);
      };
    }
  }, [en]);
  React.useEffect(() => {
    if (ee) {
      let e = setTimeout(() => {
        et(false);
      }, 2e3);
      return () => clearTimeout(e);
    }
  }, [ee]);
  if (!isChatFeatureEnabled("messageActions", chatFeatures)) return null;
  let ea = [
      isChatFeatureEnabled("messageActions.pin", chatFeatures) &&
      showPin &&
      onlyShowActions.includes("pin")
        ? {
            Icon: PinOutlineIcon,
            onClick: () => onPin(index),
            id: "pin-message-button",
            label: pinned
              ? J({
                  id: "nWMRxa",
                })
              : J({
                  id: "qVkGWK",
                }),
          }
        : null,
      isChatFeatureEnabled("messageActions.delete", chatFeatures) &&
      showDeleteButton &&
      onlyShowActions.includes("delete")
        ? {
            Icon: TrashIcon,
            id: "delete-message-button",
            onClick: (e) => {
              if (en)
                message.uuid
                  ? onDelete(message.uuid)
                  : console.error(
                      "Fail to delete because message UUID is missing",
                      message,
                    );
              else {
                e.stopPropagation();
                es(true);
              }
            },
            label: en
              ? J({
                  id: "Aqw8Kb",
                })
              : J({
                  id: "cnGeoo",
                }),
            className: en && "!bg-red-500 text-white",
          }
        : null,
      isChatFeatureEnabled("messageActions.show-raw", chatFeatures) &&
      showRawButton &&
      onlyShowActions.includes("show-raw")
        ? {
            Icon: CodeFileIcon,
            onClick: () => setShowRaw(!showRaw),
            id: "show-raw-message-button",
            label: showRaw
              ? J({
                  id: "2PtsU5",
                })
              : J({
                  id: "rlNC9x",
                }),
          }
        : null,
      isChatFeatureEnabled("messageActions.play", chatFeatures) &&
      showPlayButton &&
      onlyShowActions.includes("play")
        ? {
            Icon: PlayIcon,
            onClick: () => onPlay(index),
            id: "play-message-button",
            label: J({
              id: "T91vKp",
            }),
          }
        : null,
      isChatFeatureEnabled("messageActions.fork", chatFeatures) &&
      showFork &&
      onlyShowActions.includes("fork")
        ? {
            Icon: BranchSplitIcon,
            onClick: () => onForkChat(index),
            id: "fork-chat-message-button",
            label: J({
              id: "uNHU5d",
            }),
          }
        : null,
      isChatFeatureEnabled("messageActions.copy", chatFeatures) &&
      showCopy &&
      onlyShowActions.includes("copy")
        ? {
            Icon: ClipboardCheckIcon,
            id: "copy-with-formatting-button",
            onClick: () => {
              let e = "";
              document
                .querySelectorAll(
                  `[data-element-id='ai-response'][data-message-uuid='${message.uuid}'] > *:not(${["thinking-block", "citations-block", "additional-actions-of-response-container"].map((e) => `[data-element-id='${e}']`).join(",")})`,
                )
                .forEach((t) => {
                  e += t.outerHTML;
                });
              let t = new Blob([e], {
                  type: "text/html",
                }),
                n = new Blob([textContent], {
                  type: "text/plain",
                });
              navigator.clipboard.write([
                new ClipboardItem({
                  ...(e.length
                    ? {
                        "text/html": t,
                      }
                    : {}),
                  "text/plain": n,
                }),
              ]);
            },
            label: J({
              id: "6SPXYg",
            }),
          }
        : null,
      isChatFeatureEnabled("messageActions.exclude-context", chatFeatures) &&
      onlyShowActions.includes("exclude-context")
        ? {
            Icon: message.contextClearedAt ? EyeIcon : EyeOffIcon,
            id: "toggle-exclude-from-context-button",
            onClick: () =>
              changeExcludeContextStatus({
                messageUUID: message.uuid,
                exclude: !message.contextClearedAt,
              }),
            label: message.contextClearedAt
              ? J({
                  id: "8W_ZNi",
                })
              : J({
                  id: "9q4vMl",
                }),
            tooltip: message.contextClearedAt
              ? J({
                  id: "G9scfG",
                })
              : J({
                  id: "ljqaqs",
                }),
          }
        : null,
      onToggleSelectMode
        ? {
            Icon: ChecklistIcon,
            id: "toggle-select-mode-button",
            onClick: () => onToggleSelectMode(message.uuid),
            label: selectMode
              ? J({
                  id: "fA6s7G",
                })
              : J({
                  id: "XZ1uwK",
                }),
          }
        : null,
    ].filter(Boolean),
    ei =
      showTimestamp && message.createdAt
        ? formatLocalizedDate(
            new Date(message.createdAt),
            "dd MMM yyyy, HH:mm:ss",
          )
        : null,
    el =
      showTimestamp && message.updatedAt
        ? formatLocalizedDate(
            new Date(message.updatedAt),
            "dd MMM yyyy, HH:mm:ss",
          )
        : null;
  return renderResponseTimestampButton({
    J,
    showTimestamp,
    message,
    ei,
    el,
    pinMessageToUrl,
    chatFeatures,
    showRegenerate,
    onlyShowActions,
    onRegenerateMessage,
    showEdit,
    editDisabled,
    onEditMessage,
    index,
    showCopy,
    ee,
    textContent,
    et,
    ea,
    inlineStartPlace,
  });
});
import "./MessageContentParts/ThinkingBlockView.jsx";
function BlockView({ block }) {
  return "text" === block.type ? (
    <RawContentPreview rawContent={block.text} />
  ) : block.type === ATTACHMENT_REF_TYPE ? (
    <ImageContentBlock attachmentID={block.id} />
  ) : block.type === SKILL_RESOURCE_TYPE ? (
    <span className="inline-flex items-center gap-1 text-gray-500 dark:text-gray-400 text-xs">
      <PaperclipIcon className="w-3 h-3 flex-shrink-0" />
      <span className="break-all">
        {block.skill}/{block.path}
      </span>
    </span>
  ) : ATTACHMENT_BLOCK_TYPES.includes(block.type) ? (
    <BlockAllowPreviewView block={block} />
  ) : (
    <i className="text-gray-500 text-xs">
      <Trans id="Orqrxx" />
    </i>
  );
}
var MemoryCommandRuntimeSection5 = MemoryCommandRuntimeSection5Import;
import "./MessageContentParts/ToolUseDetailsButtonView.jsx";
import "./MessageContentParts/UserMessageView.jsx";
import "./MessageContentParts/WebsearchCallsBlockView.jsx";
function joinClassNames(...e) {
  return e.filter(Boolean).join(" ");
}
import "./MessageContentParts/WebsearchSourcesButtonView.jsx";
let createPrefixedUrlKey = ({ prefix, url }) =>
  url && "string" == typeof url ? `${prefix}_${md5Hash(url)}` : null;
let getToolCalls = (e) => {
  let t = Array.isArray(e?.tool_calls) ? e.tool_calls.filter(Boolean) : [];
  return t.length > 0
    ? t
    : e?.function_call
      ? [
          {
            function: e.function_call,
          },
        ]
      : [];
};
let hasTextContent = (e) => {
  let t = e?.content;
  return "string" == typeof t
    ? !!t.trim()
    : !!Array.isArray(t) &&
        t.some((e) => e?.type === "text" && !!e.text?.trim());
};
let hasReasoningContent = (e) =>
  !!e?.reasoning_content ||
  (!!Array.isArray(e?.content) &&
    e.content.some((e) => "thinking" === e.type && e.thinking));
let getTruncationReason = (e) =>
  e?.finish === "model_context_window_exceeded"
    ? "context-window"
    : e?.finish !== "length"
      ? null
      : hasVisibleContent(e) ||
          hasProviderToolCalls(e) ||
          getToolCalls(e).length > 0
        ? "answer"
        : e?.reasoning_content ||
            (Array.isArray(e?.content) &&
              e.content.some(
                (e) =>
                  e?.type === "thinking" || e?.type === "redacted_thinking",
              ))
          ? "thinking"
          : "no-answer";
let isMessageIncomplete = (e) =>
  "incomplete" === e.finish || !!getTruncationReason(e);
let hasVisibleContent = (e) =>
  !!hasTextContent(e) ||
  (Array.isArray(e.content) &&
    e.content.some(
      (e) =>
        ![
          "text",
          "thinking",
          "tool_use",
          PROVIDER_TOOL_CALL_TYPE,
          PROVIDER_TOOL_CALL_RESULT_TYPE,
          "server_tool_use",
          "web_search_tool_result",
          "web_fetch_tool_result",
          "text_editor_code_execution_tool_result",
          "bash_code_execution_tool_result",
          "redacted_thinking",
        ].includes(e.type),
    ));
let ev = ({ activityGroup, startedAt, finishedAt }) => {
  if (
    Number.isFinite(startedAt) &&
    Number.isFinite(finishedAt) &&
    !(finishedAt <= startedAt)
  ) {
    activityGroup.startedAt = Math.min(
      activityGroup.startedAt ?? 1 / 0,
      startedAt,
    );
    activityGroup.finishedAt = Math.max(
      activityGroup.finishedAt ?? -1 / 0,
      finishedAt,
    );
  }
};
let ew = (e, t) => {
  if (!e.currentActivityGroup) {
    let n = {
      kind: "activity-group",
      active: false,
      id: `activity-${e.activityGroupAnchor}`,
      index: t.index,
      startedAt: void 0,
      finishedAt: void 0,
      parts: [],
    };
    e.currentActivityGroup = n;
    e.displayPlan.push(n);
  }
  let currentActivityGroup = e.currentActivityGroup,
    { message } = t;
  ("tool" === message.role || "function" === message.role) &&
    ev({
      activityGroup: currentActivityGroup,
      ...message.toolExecution,
    });
  "provider-tools" === t.renderOnly &&
    ev({
      activityGroup: currentActivityGroup,
      ...message.providerToolTiming,
    });
  if (
    "thinking" === t.renderOnly &&
    (message.reasoning_content &&
      ev({
        activityGroup: currentActivityGroup,
        startedAt: message._reasoning_start,
        finishedAt: message._reasoning_finish,
      }),
    Array.isArray(message.content))
  )
    for (let e of message.content)
      "thinking" === e.type &&
        e.thinking &&
        ev({
          activityGroup: currentActivityGroup,
          startedAt: e._reasoning_start,
          finishedAt: e._reasoning_finish,
        });
  currentActivityGroup.parts.push(t);
};
let ek = (e, t) => {
  e.currentActivityGroup = null;
  e.displayPlan.push({
    ...t,
    kind: "message",
    renderOnly: "content",
  });
  e.activityGroupAnchor += ":content";
};
let eN = (e, t) => {
  let { message } = t,
    s = t.streaming ? "assistant" : message.role,
    a = ["clear-context", "tm_context_summary", "tm_multi_responses"].includes(
      message.type,
    ),
    i = ["assistant", "tool", "function"].includes(s);
  if (a || !i) {
    e.currentActivityGroup = null;
    e.displayPlan.push({
      ...t,
      kind: "message",
    });
    return;
  }
  if ("tool" === s || "function" === s) return void ew(e, t);
  let l = hasReasoningContent(message),
    r = getToolCalls(message).length > 0,
    o = hasProviderToolCalls(message),
    d = hasVisibleContent(message) || (!l && !r && !o);
  l &&
    ew(e, {
      ...t,
      renderOnly: "thinking",
    });
  o &&
    ew(e, {
      ...t,
      renderOnly: "provider-tools",
    });
  d && ek(e, t);
  r &&
    ew(e, {
      ...t,
      renderOnly: "tools",
    });
  !d && isMessageIncomplete(message) && ek(e, t);
};
const appendDeltaToDisplayPlan = ({ displayPlan, loading, deltaMessage }) => {
  if (!loading) return displayPlan;
  let s = displayPlan.at(-1),
    a = s?.kind === "activity-group",
    i = a ? s.parts.at(-1) : s;
  if (i?.message.type === "tm_multi_responses") return displayPlan;
  let l = (i?.index ?? -1) + 1,
    r = i ? `message-${i.index}` : "new",
    o = i?.message.uuid || r,
    d = {
      displayPlan: [...displayPlan],
      currentActivityGroup: null,
      activityGroupAnchor: o,
    };
  if (a) {
    let e = {
      ...s,
      parts: [...s.parts],
    };
    d.displayPlan[d.displayPlan.length - 1] = e;
    d.currentActivityGroup = e;
  }
  deltaMessage &&
    (hasVisibleContent(deltaMessage) ||
      isMessageIncomplete(deltaMessage) ||
      hasReasoningContent(deltaMessage) ||
      hasProviderToolCalls(deltaMessage) ||
      getToolCalls(deltaMessage).length > 0) &&
    eN(d, {
      message: deltaMessage,
      index: l,
      streaming: true,
    });
  let currentActivityGroup = d.currentActivityGroup,
    u = d.displayPlan.length > displayPlan.length,
    m = s?.kind === "message" && "content" === s.renderOnly;
  if (currentActivityGroup) {
    currentActivityGroup.active = true;
    currentActivityGroup.finishedAt = void 0;
  } else
    u ||
      m ||
      d.displayPlan.push({
        kind: "activity-group",
        id: `activity-${o}`,
        index: l,
        parts: [],
        active: true,
      });
  return d.displayPlan;
};
const MessageContent__ = ({ messages }) => {
  let t = {
    displayPlan: [],
    currentActivityGroup: null,
  };
  messages.forEach((n, s) => {
    let a = s - 1,
      i = messages[a],
      l = s > 0 ? `message-${a}` : "new";
    t.activityGroupAnchor = i?.uuid || l;
    eN(t, {
      message: n,
      index: s,
    });
  });
  return t.displayPlan;
};
let e_ = /^[ \t]*(`{3,}|~{3,})(.*)$/;
let eA = /^[ \t]*(`{3,}|~{3,})[ \t]*$/;
let eC = /(`+)(?!`)[\s\S]*?(?<!`)\1(?!`)/g;
let eO = /\\\[(\s*[\s\S]*?)\\\]/g;
let eS = /\\\((\s*[\s\S]*?)\\\)/g;
function eT(e) {
  return e
    .replace(eO, (e, t) => "$$" + t + "$$")
    .replace(eS, (e, t) => "$$" + t + "$$");
}
import "./MessageContentParts/ResponseCitationsToggleButtonView.jsx";
function MessageContentView() {
  return (
    <div className="text-yellow-600 text-xs text-start">
      <div className="font-semibold flex items-center mb-1">
        <WarningIcon className="inline-block me-1 w-4 h-4" />
        <Trans id="0OOM9Q" />
      </div>
      <div>
        <Trans id="5s_HP0" />
      </div>
    </div>
  );
}
let usePluginOAuthTokens = LocalState("usePluginOAuthTokens");
let ez = {
  id: "lkE00_",
};
import "./MessageContentParts/PluginOauthDisconnectButtonView.jsx";
function joinClassNames2(...e) {
  return e.filter(Boolean).join(" ");
}
function wrapJsonInCodeFence(e) {
  let t = e || "";
  try {
    let e = JSON.parse(t);
    ("object" == typeof e || Array.isArray(e)) &&
      (t = `\`\`\`json
${t}
\`\`\``);
  } catch (error) {}
  return (function (e) {
    let t = [],
      n = e.split(/(?<=\n)/),
      s = "",
      a = null,
      i = (e) => {
        s &&
          t.push({
            text: s,
            isCode: e,
          });
        s = "";
      };
    for (let e of n) {
      if (a) {
        s += e;
        if (
          (function ({ line, openFence }) {
            let n = line.replace(/\r?\n$/, "").match(eA);
            if (!n) return false;
            let [, s] = n;
            return s[0] === openFence.char && s.length >= openFence.length;
          })({
            line: e,
            openFence: a,
          })
        ) {
          i(true);
          a = null;
        }
        continue;
      }
      let t = (function (e) {
        let t = e.replace(/\r?\n$/, "").match(e_);
        if (!t) return null;
        let [, n, s] = t;
        return "`" === n[0] && s.includes("`")
          ? null
          : {
              char: n[0],
              length: n.length,
            };
      })(e);
      if (t) {
        i(false);
        a = t;
      }
      s += e;
    }
    i(null !== a);
    return t;
  })(t || "")
    .map((e) => {
      if (e.isCode) return e.text;
      var text = e.text;
      let n = "",
        s = 0;
      for (let e of text.matchAll(eC)) {
        n += eT(text.slice(s, e.index));
        n += e[0];
        s = e.index + e[0].length;
      }
      return n + eT(text.slice(s));
    })
    .join("");
}
import { createConversationMessages } from "./MessageContentParts/ConversationMessages.jsx";
let ConversationMessages = createConversationMessages();
export {
  ChatUtilitiesApi,
  MemoryCommandRuntimeSection5,
  joinClassNames,
  usePluginOAuthTokens,
  ez,
  isMessageIncomplete as eb,
  getTruncationReason,
  createPrefixedUrlKey,
  wrapJsonInCodeFence,
  joinClassNames2,
  MessageItem,
  LoadingSpinnerApi,
  BlockView,
  MessageContentView,
};
export {
  MessageContent__,
  appendDeltaToDisplayPlan,
  getToolCalls,
  hasTextContent,
  hasVisibleContent,
  hasReasoningContent,
  isMessageIncomplete,
};
export { ConversationMessages };
