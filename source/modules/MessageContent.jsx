import { EyeOffIcon } from "./icons/EyeOffIcon.jsx";
import { EyeIcon } from "./icons/EyeIcon.jsx";
import { ClipboardCheckIcon } from "./icons/ClipboardCheckIcon.jsx";
import { PlayIcon } from "./icons/PlayIcon.jsx";
import { CodeFileIcon } from "./icons/CodeFileIcon.jsx";
import { TrashIcon } from "./icons/TrashIcon.jsx";
import { PinOutlineIcon } from "./icons/PinOutlineIcon.jsx";
import { ResponseTimestampButton } from "./MessageContentViews/ResponseTimestampButton.jsx";
import { useLingui, Trans } from "@lingui/react";
import {
  ImageContentBlock,
  BlockAllowPreviewView,
} from "./chat/ImageContentBlock.jsx";
import "./audio/SpeechPlayer.jsx";
import "./chat/ArtifactCardsAndSearchSources.jsx";
import "./icons/LoadingSpinner.jsx";
import "./MathRenderer.jsx";
import "./plugins/PluginIcon.jsx";
import { RawContentPreview } from "./icons/ReactIconsSingleGlyph.jsx";
import "./chat/ArtifactPreviewAndToolbar.jsx";
import { useChatRuntimeContext } from "./chat/ChatRuntimeContext.jsx";
import { memo, useEffect, useState } from "react";
import "react-tooltip";
import "./icons/OverlappingSquaresIcon.jsx";
import "./icons/MoreVerticalIcon.jsx";
import { ChecklistIcon } from "./icons/ClockSearchAndUtilityIcons.jsx";
import "./icons/EditPencilIcon.jsx";
import { BranchSplitIcon } from "./icons/EditChatAndExternalLinkIcons.jsx";
import {
  isChatFeatureEnabled,
  formatLocalizedDate,
  md5Hash,
} from "./ChatUtilities.jsx";
import { useTextDirection } from "./i18n/TextDirectionHook.jsx";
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
import "./agents/MemoryCommandRuntime.jsx";
import "./chat/WebSearchActionLabels.jsx";
import "./chat/AttachmentAndImageViewer.jsx";
import "./ui/MountEffectHook.jsx";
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
import { createPersistedState } from "./LocalState.jsx";
import "./ui/ConfirmationButton.jsx";
const items = [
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
const MessageItem = memo(function ({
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
  onlyShowActions = items,
  showRegenerate = false,
  changeExcludeContextStatus,
  onRegenerateMessage,
  selectMode = false,
  onToggleSelectMode,
}) {
  const { _ } = useLingui();
  const { inlineStartPlace } = useTextDirection();
  const { chatFeatures } = useChatRuntimeContext().serverHostConfig || {};
  const [isCopied, setIsCopied] = useState(false);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  useEffect(() => {
    let setTimeoutResult;
    if (isConfirmingDelete) {
      setTimeoutResult = setTimeout(() => {
        setIsConfirmingDelete(false);
      }, 2e3);
      return () => {
        clearTimeout(setTimeoutResult);
      };
    }
  }, [isConfirmingDelete]);
  useEffect(() => {
    if (isCopied) {
      const setTimeoutResult = setTimeout(() => {
        setIsCopied(false);
      }, 2e3);
      return () => clearTimeout(setTimeoutResult);
    }
  }, [isCopied]);
  if (!isChatFeatureEnabled("messageActions", chatFeatures)) return null;
  const filtered = [
    isChatFeatureEnabled("messageActions.pin", chatFeatures) &&
    showPin &&
    onlyShowActions.includes("pin")
      ? {
          Icon: PinOutlineIcon,
          onClick: () => onPin(index),
          id: "pin-message-button",
          label: pinned
            ? _({
                id: "nWMRxa" /* Unpin */,
              })
            : _({
                id: "qVkGWK" /* Pin */,
              }),
        }
      : null,
    isChatFeatureEnabled("messageActions.delete", chatFeatures) &&
    showDeleteButton &&
    onlyShowActions.includes("delete")
      ? {
          Icon: TrashIcon,
          id: "delete-message-button",
          onClick: (event) => {
            if (isConfirmingDelete) {
              if (message.uuid) {
                onDelete(message.uuid);
              } else {
                console.error(
                  "Fail to delete because message UUID is missing",
                  message,
                );
              }
            } else {
              event.stopPropagation();
              setIsConfirmingDelete(true);
            }
          },
          label: isConfirmingDelete
            ? _({
                id: "Aqw8Kb" /* Sure? */,
              })
            : _({
                id: "cnGeoo" /* Delete */,
              }),
          className: isConfirmingDelete && "!bg-red-500 text-white",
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
            ? _({
                id: "2PtsU5" /* Hide raw */,
              })
            : _({
                id: "rlNC9x" /* Show raw */,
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
          label: _({
            id: "T91vKp" /* Play */,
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
          label: _({
            id: "uNHU5d" /* Fork chat from here */,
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
            let list = "";
            document
              .querySelectorAll(
                `[data-element-id='ai-response'][data-message-uuid='${message.uuid}'] > *:not(${["thinking-block", "citations-block", "additional-actions-of-response-container"].map((item) => `[data-element-id='${item}']`).join(",")})`,
              )
              .forEach((item) => {
                list += item.outerHTML;
              });
            const blob = new Blob([list], {
              type: "text/html",
            });
            const blob2 = new Blob([textContent], {
              type: "text/plain",
            });
            navigator.clipboard.write([
              new ClipboardItem({
                ...(list.length
                  ? {
                      "text/html": blob,
                    }
                  : {}),
                "text/plain": blob2,
              }),
            ]);
          },
          label: _({
            id: "6SPXYg" /* Copy with formatting */,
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
            ? _({
                id: "8W_ZNi" /* Include in context */,
              })
            : _({
                id: "9q4vMl" /* Exclude from context */,
              }),
          tooltip: message.contextClearedAt
            ? _({
                id: "G9scfG" /* Include this message in the conversation context so the AI can see it in future responses */,
              })
            : _({
                id: "ljqaqs" /* Exclude this message from the conversation context so the AI won't see it in future respon... */,
              }),
        }
      : null,
    onToggleSelectMode
      ? {
          Icon: ChecklistIcon,
          id: "toggle-select-mode-button",
          onClick: () => onToggleSelectMode(message.uuid),
          label: selectMode
            ? _({
                id: "fA6s7G" /* Exit select mode */,
              })
            : _({
                id: "XZ1uwK" /* Enter select mode */,
              }),
        }
      : null,
  ].filter(Boolean);
  const formatLocalizedDateResult =
    showTimestamp && message.createdAt
      ? formatLocalizedDate(
          new Date(message.createdAt),
          "dd MMM yyyy, HH:mm:ss",
        )
      : null;
  const el =
    showTimestamp && message.updatedAt
      ? formatLocalizedDate(
          new Date(message.updatedAt),
          "dd MMM yyyy, HH:mm:ss",
        )
      : null;
  return (
    <ResponseTimestampButton
      _={_}
      showTimestamp={showTimestamp}
      message={message}
      formatLocalizedDateResult={formatLocalizedDateResult}
      editedAt={el}
      pinMessageToUrl={pinMessageToUrl}
      chatFeatures={chatFeatures}
      showRegenerate={showRegenerate}
      onlyShowActions={onlyShowActions}
      onRegenerateMessage={onRegenerateMessage}
      showEdit={showEdit}
      editDisabled={editDisabled}
      onEditMessage={onEditMessage}
      index={index}
      showCopy={showCopy}
      ee2={isCopied}
      textContent={textContent}
      setFlag={setIsCopied}
      filtered={filtered}
      inlineStartPlace={inlineStartPlace}
    />
  );
});
import "./MessageContentParts/ThinkingBlockView.jsx";
function BlockView({ block }) {
  if (block.type === "text") {
    return <RawContentPreview rawContent={block.text} />;
  }
  if (block.type === ATTACHMENT_REF_TYPE) {
    return <ImageContentBlock attachmentID={block.id} />;
  }
  if (block.type === SKILL_RESOURCE_TYPE) {
    return (
      <Text
        layout="inlineFlex"
        className="items-center"
        gap="1"
        tone="grayMuted"
        scale="xs"
      >
        <PaperclipIcon className="w-3 h-3 flex-shrink-0" />
        <span className="break-all">
          {block.skill}/{block.path}
        </span>
      </Text>
    );
  }
  if (ATTACHMENT_BLOCK_TYPES.includes(block.type)) {
    return <BlockAllowPreviewView block={block} />;
  }
  return (
    <GrayItalicNote>
      <Trans id="Orqrxx" /* Unsupported Content Type */ />
    </GrayItalicNote>
  );
}
import "./MessageContentParts/ToolUseDetailsButton.jsx";
import "./MessageContentParts/UserMessageView.jsx";
import "./MessageContentParts/WebsearchCallsBlockView.jsx";
import "./MessageContentParts/WebsearchSourcesButton.jsx";
const createPrefixedUrlKey = ({ prefix, url }) =>
  url && typeof url == "string" ? `${prefix}_${md5Hash(url)}` : null;
const getToolCalls = (message) => {
  const list = Array.isArray(message?.tool_calls)
    ? message.tool_calls.filter(Boolean)
    : [];
  if (list.length > 0) {
    return list;
  }
  if (message?.function_call) {
    return [
      {
        function: message.function_call,
      },
    ];
  }
  return [];
};
const hasTextContent = (message) => {
  const content = message?.content;
  return typeof content == "string"
    ? !!content.trim()
    : !!Array.isArray(content) &&
        content.some((item) => item?.type === "text" && !!item.text?.trim());
};
const hasReasoningContent = (message) =>
  !!message?.reasoning_content ||
  (!!Array.isArray(message?.content) &&
    message.content.some((item) => item.type === "thinking" && item.thinking));
const getTruncationReason = (message) =>
  message?.finish === "model_context_window_exceeded"
    ? "context-window"
    : message?.finish !== "length"
      ? null
      : hasVisibleContent(message) ||
          hasProviderToolCalls(message) ||
          getToolCalls(message).length > 0
        ? "answer"
        : message?.reasoning_content ||
            (Array.isArray(message?.content) &&
              message.content.some(
                (item) =>
                  item?.type === "thinking" ||
                  item?.type === "redacted_thinking",
              ))
          ? "thinking"
          : "no-answer";
const isMessageIncomplete = (message) =>
  message.finish === "incomplete" || !!getTruncationReason(message);
const hasVisibleContent = (message) =>
  !!hasTextContent(message) ||
  (Array.isArray(message.content) &&
    message.content.some(
      (item) =>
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
        ].includes(item.type),
    ));
const getActivityDuration = ({ activityGroup, startedAt, finishedAt }) => {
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
const ensureActivityGroup = (planState, part) => {
  if (!planState.currentActivityGroup) {
    const options = {
      kind: "activity-group",
      active: false,
      id: `activity-${planState.activityGroupAnchor}`,
      index: part.index,
      startedAt: undefined,
      finishedAt: undefined,
      parts: [],
    };
    planState.currentActivityGroup = options;
    planState.displayPlan.push(options);
  }
  const currentActivityGroup = planState.currentActivityGroup;
  const { message } = part;
  if (message.role === "tool" || message.role === "function") {
    getActivityDuration({
      activityGroup: currentActivityGroup,
      ...message.toolExecution,
    });
  }
  if (part.renderOnly === "provider-tools") {
    getActivityDuration({
      activityGroup: currentActivityGroup,
      ...message.providerToolTiming,
    });
  }
  if (
    part.renderOnly === "thinking" &&
    (message.reasoning_content &&
      getActivityDuration({
        activityGroup: currentActivityGroup,
        startedAt: message._reasoning_start,
        finishedAt: message._reasoning_finish,
      }),
    Array.isArray(message.content))
  ) {
    for (const item of message.content) {
      if (item.type === "thinking" && item.thinking) {
        getActivityDuration({
          activityGroup: currentActivityGroup,
          startedAt: item._reasoning_start,
          finishedAt: item._reasoning_finish,
        });
      }
    }
  }
  currentActivityGroup.parts.push(part);
};
const pushContentMessage = (planState, part) => {
  planState.currentActivityGroup = null;
  planState.displayPlan.push({
    ...part,
    kind: "message",
    renderOnly: "content",
  });
  planState.activityGroupAnchor += ":content";
};
const getActivityKind = (planState, part) => {
  const { message } = part;
  const text = part.streaming ? "assistant" : message.role;
  const isStandaloneMessage = [
    "clear-context",
    "tm_context_summary",
    "tm_multi_responses",
  ].includes(message.type);
  const isAssistantSide = ["assistant", "tool", "function"].includes(text);
  if (isStandaloneMessage || !isAssistantSide) {
    planState.currentActivityGroup = null;
    planState.displayPlan.push({
      ...part,
      kind: "message",
    });
    return;
  }
  if (text === "tool" || text === "function") {
    ensureActivityGroup(planState, part);
    return;
  }
  const hasReasoningContentResult = hasReasoningContent(message);
  const matches = getToolCalls(message).length > 0;
  const hasProviderToolCallsResult = hasProviderToolCalls(message);
  const hasVisibleContentResult =
    hasVisibleContent(message) ||
    (!hasReasoningContentResult && !matches && !hasProviderToolCallsResult);
  if (hasReasoningContentResult) {
    ensureActivityGroup(planState, {
      ...part,
      renderOnly: "thinking",
    });
  }
  if (hasProviderToolCallsResult) {
    ensureActivityGroup(planState, {
      ...part,
      renderOnly: "provider-tools",
    });
  }
  if (hasVisibleContentResult) {
    pushContentMessage(planState, part);
  }
  if (matches) {
    ensureActivityGroup(planState, {
      ...part,
      renderOnly: "tools",
    });
  }
  if (!hasVisibleContentResult && isMessageIncomplete(message)) {
    pushContentMessage(planState, part);
  }
};
const appendDeltaToDisplayPlan = ({ displayPlan, loading, deltaMessage }) => {
  if (!loading) return displayPlan;
  const entry = displayPlan.at(-1);
  const matches = entry?.kind === "activity-group";
  const error = matches ? entry.parts.at(-1) : entry;
  if (error?.message.type === "tm_multi_responses") return displayPlan;
  const amount = (error?.index ?? -1) + 1;
  const text = error ? `message-${error.index}` : "new";
  const uuid = error?.message.uuid || text;
  const planState = {
    displayPlan: [...displayPlan],
    currentActivityGroup: null,
    activityGroupAnchor: uuid,
  };
  if (matches) {
    const options = {
      ...entry,
      parts: [...entry.parts],
    };
    planState.displayPlan[planState.displayPlan.length - 1] = options;
    planState.currentActivityGroup = options;
  }
  if (
    deltaMessage &&
    (hasVisibleContent(deltaMessage) ||
      isMessageIncomplete(deltaMessage) ||
      hasReasoningContent(deltaMessage) ||
      hasProviderToolCalls(deltaMessage) ||
      getToolCalls(deltaMessage).length > 0)
  ) {
    getActivityKind(planState, {
      message: deltaMessage,
      index: amount,
      streaming: true,
    });
  }
  const currentActivityGroup = planState.currentActivityGroup;
  const matches2 = planState.displayPlan.length > displayPlan.length;
  const matches3 = entry?.kind === "message" && entry.renderOnly === "content";
  if (currentActivityGroup) {
    currentActivityGroup.active = true;
    currentActivityGroup.finishedAt = undefined;
  } else if (!(matches2 || matches3)) {
    planState.displayPlan.push({
      kind: "activity-group",
      id: `activity-${uuid}`,
      index: amount,
      parts: [],
      active: true,
    });
  }
  return planState.displayPlan;
};
const MessageContent__ = ({ messages }) => {
  const planState = {
    displayPlan: [],
    currentActivityGroup: null,
  };
  messages.forEach((message, index) => {
    const amount = index - 1;
    const message2 = messages[amount];
    const text = index > 0 ? `message-${amount}` : "new";
    planState.activityGroupAnchor = message2?.uuid || text;
    getActivityKind(planState, {
      message,
      index,
    });
  });
  return planState.displayPlan;
};
const CODE_FENCE_OPEN_PATTERN = /^[ \t]*(`{3,}|~{3,})(.*)$/;
const CODE_FENCE_CLOSE_PATTERN = /^[ \t]*(`{3,}|~{3,})[ \t]*$/;
const INLINE_CODE_PATTERN = /(`+)(?!`)[\s\S]*?(?<!`)\1(?!`)/g;
const BLOCK_MATH_PATTERN = /\\\[(\s*[\s\S]*?)\\\]/g;
const INLINE_MATH_PATTERN = /\\\((\s*[\s\S]*?)\\\)/g;
function toDollarMath(text) {
  return text
    .replace(BLOCK_MATH_PATTERN, (match, formula) => "$$" + formula + "$$")
    .replace(INLINE_MATH_PATTERN, (match, formula) => "$$" + formula + "$$");
}
import "./MessageContentParts/ResponseCitationsToggleButton.jsx";
function MessageContentView() {
  return (
    <Stack className="text-yellow-600" textSize="xs" textAlign="start">
      <Row weight="semibold" mb="1">
        <WarningIcon className="inline-block me-1 w-4 h-4" />
        <Trans id="0OOM9Q" /* Incomplete Response */ />
      </Row>
      <div>
        <Trans
          id="5s_HP0" /* The AI response could not be completed due to an internal restriction or limit. Please try... */
        />
      </div>
    </Stack>
  );
}
const usePluginOAuthTokens = createPersistedState("usePluginOAuthTokens");
const messageLkE00_ = {
  id: "lkE00_" /* Something went wrong. Please try again later. */,
};
import "./MessageContentParts/PluginOauthDisconnectButton.jsx";
function wrapJsonInCodeFence(messageText) {
  let json = messageText || "";
  try {
    const parsed = JSON.parse(json);
    if (typeof parsed == "object" || Array.isArray(parsed)) {
      json = `\`\`\`json
${json}
\`\`\``;
    }
  } catch (error) {}
  return (function (text) {
    const segments = [];
    const parts = text.split(/(?<=\n)/);
    let segmentText = "";
    let openFence = null;
    const flushSegment = (isCode) => {
      if (segmentText) {
        segments.push({
          text: segmentText,
          isCode,
        });
      }
      segmentText = "";
    };
    for (const part of parts) {
      if (openFence) {
        segmentText += part;
        if (
          (function ({ line, openFence }) {
            const match = line
              .replace(/\r?\n$/, "")
              .match(CODE_FENCE_CLOSE_PATTERN);
            if (!match) return false;
            const [, list] = match;
            return (
              list[0] === openFence.char && list.length >= openFence.length
            );
          })({
            line: part,
            openFence,
          })
        ) {
          flushSegment(true);
          openFence = null;
        }
        continue;
      }
      const openingFence = (function (line) {
        const match = line.replace(/\r?\n$/, "").match(CODE_FENCE_OPEN_PATTERN);
        if (!match) return null;
        const [, list, fenceInfo] = match;
        return list[0] === "`" && fenceInfo.includes("`")
          ? null
          : {
              char: list[0],
              length: list.length,
            };
      })(part);
      if (openingFence) {
        flushSegment(false);
        openFence = openingFence;
      }
      segmentText += part;
    }
    flushSegment(openFence !== null);
    return segments;
  })(json || "")
    .map((item) => {
      if (item.isCode) return item.text;
      const text = item.text;
      let converted = "";
      let number = 0;
      for (const match of text.matchAll(INLINE_CODE_PATTERN)) {
        converted += toDollarMath(text.slice(number, match.index));
        converted += match[0];
        number = match.index + match[0].length;
      }
      return converted + toDollarMath(text.slice(number));
    })
    .join("");
}
import { createConversationMessages } from "./MessageContentParts/ConversationMessages.jsx";
import { Text } from "./components/ui/Text.jsx";
import { GrayItalicNote } from "./components/common/GrayItalicNote.jsx";
import { Stack } from "./components/ui/Stack.jsx";
import { Row } from "./components/ui/Row.jsx";
const ConversationMessages = createConversationMessages();
export {
  usePluginOAuthTokens,
  messageLkE00_,
  isMessageIncomplete as eb,
  getTruncationReason,
  createPrefixedUrlKey,
  wrapJsonInCodeFence,
  MessageItem,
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
