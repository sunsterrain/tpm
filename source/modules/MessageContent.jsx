import { EyeOffIcon } from "./icons/EyeOffIcon.jsx";
import { EyeIcon } from "./icons/EyeIcon.jsx";
import { ClipboardCheckIcon } from "./icons/ClipboardCheckIcon.jsx";
import { PlayIcon } from "./icons/PlayIcon.jsx";
import { CodeFileIcon } from "./icons/CodeFileIcon.jsx";
import { TrashIcon } from "./icons/TrashIcon.jsx";
import { PinOutlineIcon } from "./icons/PinOutlineIcon.jsx";
import { ResponseTimestampButton } from "./MessageContentViews/ResponseTimestampButton.jsx";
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
let items = [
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
  onlyShowActions = items,
  showRegenerate = false,
  changeExcludeContextStatus,
  onRegenerateMessage,
  selectMode = false,
  onToggleSelectMode,
}) {
  let { _: _ } = useLingui(),
    { inlineStartPlace } = TextDirectionHook(),
    { chatFeatures } = useChatRuntimeContext().serverHostConfig || {},
    [flag, setFlag] = React.useState(false),
    [flag2, setFlag2] = React.useState(false);
  React.useEffect(() => {
    let setTimeoutResult;
    if (flag2) {
      setTimeoutResult = setTimeout(() => {
        setFlag2(false);
      }, 2e3);
      return () => {
        clearTimeout(setTimeoutResult);
      };
    }
  }, [flag2]);
  React.useEffect(() => {
    if (flag) {
      let setTimeoutResult = setTimeout(() => {
        setFlag(false);
      }, 2e3);
      return () => clearTimeout(setTimeoutResult);
    }
  }, [flag]);
  if (!isChatFeatureEnabled("messageActions", chatFeatures)) return null;
  let filtered = [
      isChatFeatureEnabled("messageActions.pin", chatFeatures) &&
      showPin &&
      onlyShowActions.includes("pin")
        ? {
            Icon: PinOutlineIcon,
            onClick: () => onPin(index),
            id: "pin-message-button",
            label: pinned
              ? _({
                  id: "nWMRxa",
                })
              : _({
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
            onClick: (event) => {
              if (flag2)
                message.uuid
                  ? onDelete(message.uuid)
                  : console.error(
                      "Fail to delete because message UUID is missing",
                      message,
                    );
              else {
                event.stopPropagation();
                setFlag2(true);
              }
            },
            label: flag2
              ? _({
                  id: "Aqw8Kb",
                })
              : _({
                  id: "cnGeoo",
                }),
            className: flag2 && "!bg-red-500 text-white",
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
                  id: "2PtsU5",
                })
              : _({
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
            label: _({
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
            label: _({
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
              let list = "";
              document
                .querySelectorAll(
                  `[data-element-id='ai-response'][data-message-uuid='${message.uuid}'] > *:not(${["thinking-block", "citations-block", "additional-actions-of-response-container"].map((item) => `[data-element-id='${item}']`).join(",")})`,
                )
                .forEach((item) => {
                  list += item.outerHTML;
                });
              let blob = new Blob([list], {
                  type: "text/html",
                }),
                blob2 = new Blob([textContent], {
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
              ? _({
                  id: "8W_ZNi",
                })
              : _({
                  id: "9q4vMl",
                }),
            tooltip: message.contextClearedAt
              ? _({
                  id: "G9scfG",
                })
              : _({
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
              ? _({
                  id: "fA6s7G",
                })
              : _({
                  id: "XZ1uwK",
                }),
          }
        : null,
    ].filter(Boolean),
    formatLocalizedDateResult =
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
  return (
    <ResponseTimestampButton
      J={_}
      showTimestamp={showTimestamp}
      message={message}
      ei={formatLocalizedDateResult}
      el={el}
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
      ee={flag}
      textContent={textContent}
      et={setFlag}
      ea={filtered}
      inlineStartPlace={inlineStartPlace}
    />
  );
});
import "./MessageContentParts/ThinkingBlockView.jsx";
function BlockView({ block }) {
  return block.type === "text" ? (
    <RawContentPreview rawContent={block.text} />
  ) : block.type === ATTACHMENT_REF_TYPE ? (
    <ImageContentBlock attachmentID={block.id} />
  ) : block.type === SKILL_RESOURCE_TYPE ? (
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
  ) : ATTACHMENT_BLOCK_TYPES.includes(block.type) ? (
    <BlockAllowPreviewView block={block} />
  ) : (
    <GrayItalicNote>
      <Trans id="Orqrxx" />
    </GrayItalicNote>
  );
}
var MemoryCommandRuntimeSection5 = MemoryCommandRuntimeSection5Import;
import "./MessageContentParts/ToolUseDetailsButtonView.jsx";
import "./MessageContentParts/UserMessageView.jsx";
import "./MessageContentParts/WebsearchCallsBlockView.jsx";
function joinClassNames(...args) {
  return args.filter(Boolean).join(" ");
}
import "./MessageContentParts/WebsearchSourcesButtonView.jsx";
let createPrefixedUrlKey = ({ prefix, url }) =>
  url && typeof url == "string" ? `${prefix}_${md5Hash(url)}` : null;
let getToolCalls = (value) => {
  let list = Array.isArray(value?.tool_calls)
    ? value.tool_calls.filter(Boolean)
    : [];
  return list.length > 0
    ? list
    : value?.function_call
      ? [
          {
            function: value.function_call,
          },
        ]
      : [];
};
let hasTextContent = (value) => {
  let content = value?.content;
  return typeof content == "string"
    ? !!content.trim()
    : !!Array.isArray(content) &&
        content.some((item) => item?.type === "text" && !!item.text?.trim());
};
let hasReasoningContent = (value) =>
  !!value?.reasoning_content ||
  (!!Array.isArray(value?.content) &&
    value.content.some((item) => item.type === "thinking" && item.thinking));
let getTruncationReason = (value) =>
  value?.finish === "model_context_window_exceeded"
    ? "context-window"
    : value?.finish !== "length"
      ? null
      : hasVisibleContent(value) ||
          hasProviderToolCalls(value) ||
          getToolCalls(value).length > 0
        ? "answer"
        : value?.reasoning_content ||
            (Array.isArray(value?.content) &&
              value.content.some(
                (item) =>
                  item?.type === "thinking" ||
                  item?.type === "redacted_thinking",
              ))
          ? "thinking"
          : "no-answer";
let isMessageIncomplete = (value) =>
  value.finish === "incomplete" || !!getTruncationReason(value);
let hasVisibleContent = (value) =>
  !!hasTextContent(value) ||
  (Array.isArray(value.content) &&
    value.content.some(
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
let callback = ({ activityGroup, startedAt, finishedAt }) => {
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
let callback2 = (value, value2) => {
  if (!value.currentActivityGroup) {
    let options = {
      kind: "activity-group",
      active: false,
      id: `activity-${value.activityGroupAnchor}`,
      index: value2.index,
      startedAt: undefined,
      finishedAt: undefined,
      parts: [],
    };
    value.currentActivityGroup = options;
    value.displayPlan.push(options);
  }
  let currentActivityGroup = value.currentActivityGroup,
    { message } = value2;
  (message.role === "tool" || message.role === "function") &&
    callback({
      activityGroup: currentActivityGroup,
      ...message.toolExecution,
    });
  value2.renderOnly === "provider-tools" &&
    callback({
      activityGroup: currentActivityGroup,
      ...message.providerToolTiming,
    });
  if (
    value2.renderOnly === "thinking" &&
    (message.reasoning_content &&
      callback({
        activityGroup: currentActivityGroup,
        startedAt: message._reasoning_start,
        finishedAt: message._reasoning_finish,
      }),
    Array.isArray(message.content))
  )
    for (let item of message.content)
      item.type === "thinking" &&
        item.thinking &&
        callback({
          activityGroup: currentActivityGroup,
          startedAt: item._reasoning_start,
          finishedAt: item._reasoning_finish,
        });
  currentActivityGroup.parts.push(value2);
};
let callback3 = (value, value2) => {
  value.currentActivityGroup = null;
  value.displayPlan.push({
    ...value2,
    kind: "message",
    renderOnly: "content",
  });
  value.activityGroupAnchor += ":content";
};
let callback4 = (value, value2) => {
  let { message } = value2,
    text = value2.streaming ? "assistant" : message.role,
    value3 = [
      "clear-context",
      "tm_context_summary",
      "tm_multi_responses",
    ].includes(message.type),
    value4 = ["assistant", "tool", "function"].includes(text);
  if (value3 || !value4) {
    value.currentActivityGroup = null;
    value.displayPlan.push({
      ...value2,
      kind: "message",
    });
    return;
  }
  if (text === "tool" || text === "function")
    return void callback2(value, value2);
  let hasReasoningContentResult = hasReasoningContent(message),
    matches = getToolCalls(message).length > 0,
    hasProviderToolCallsResult = hasProviderToolCalls(message),
    hasVisibleContentResult =
      hasVisibleContent(message) ||
      (!hasReasoningContentResult && !matches && !hasProviderToolCallsResult);
  hasReasoningContentResult &&
    callback2(value, {
      ...value2,
      renderOnly: "thinking",
    });
  hasProviderToolCallsResult &&
    callback2(value, {
      ...value2,
      renderOnly: "provider-tools",
    });
  hasVisibleContentResult && callback3(value, value2);
  matches &&
    callback2(value, {
      ...value2,
      renderOnly: "tools",
    });
  !hasVisibleContentResult &&
    isMessageIncomplete(message) &&
    callback3(value, value2);
};
const appendDeltaToDisplayPlan = ({ displayPlan, loading, deltaMessage }) => {
  if (!loading) return displayPlan;
  let entry = displayPlan.at(-1),
    matches = entry?.kind === "activity-group",
    value = matches ? entry.parts.at(-1) : entry;
  if (value?.message.type === "tm_multi_responses") return displayPlan;
  let amount = (value?.index ?? -1) + 1,
    text = value ? `message-${value.index}` : "new",
    uuid = value?.message.uuid || text,
    value2 = {
      displayPlan: [...displayPlan],
      currentActivityGroup: null,
      activityGroupAnchor: uuid,
    };
  if (matches) {
    let options = {
      ...entry,
      parts: [...entry.parts],
    };
    value2.displayPlan[value2.displayPlan.length - 1] = options;
    value2.currentActivityGroup = options;
  }
  deltaMessage &&
    (hasVisibleContent(deltaMessage) ||
      isMessageIncomplete(deltaMessage) ||
      hasReasoningContent(deltaMessage) ||
      hasProviderToolCalls(deltaMessage) ||
      getToolCalls(deltaMessage).length > 0) &&
    callback4(value2, {
      message: deltaMessage,
      index: amount,
      streaming: true,
    });
  let currentActivityGroup = value2.currentActivityGroup,
    matches2 = value2.displayPlan.length > displayPlan.length,
    matches3 = entry?.kind === "message" && entry.renderOnly === "content";
  if (currentActivityGroup) {
    currentActivityGroup.active = true;
    currentActivityGroup.finishedAt = undefined;
  } else
    matches2 ||
      matches3 ||
      value2.displayPlan.push({
        kind: "activity-group",
        id: `activity-${uuid}`,
        index: amount,
        parts: [],
        active: true,
      });
  return value2.displayPlan;
};
const MessageContent__ = ({ messages }) => {
  let value = {
    displayPlan: [],
    currentActivityGroup: null,
  };
  messages.forEach((message, index) => {
    let amount = index - 1,
      message2 = messages[amount],
      text = index > 0 ? `message-${amount}` : "new";
    value.activityGroupAnchor = message2?.uuid || text;
    callback4(value, {
      message: message,
      index: index,
    });
  });
  return value.displayPlan;
};
let value5 = /^[ \t]*(`{3,}|~{3,})(.*)$/;
let value6 = /^[ \t]*(`{3,}|~{3,})[ \t]*$/;
let value7 = /(`+)(?!`)[\s\S]*?(?<!`)\1(?!`)/g;
let value8 = /\\\[(\s*[\s\S]*?)\\\]/g;
let value9 = /\\\((\s*[\s\S]*?)\\\)/g;
function callback5(text) {
  return text
    .replace(value8, (value, value2) => "$$" + value2 + "$$")
    .replace(value9, (value, value2) => "$$" + value2 + "$$");
}
import "./MessageContentParts/ResponseCitationsToggleButtonView.jsx";
function MessageContentView() {
  return (
    <Stack className="text-yellow-600" textSize="xs" textAlign="start">
      <Stack weight="semibold" layout="row" align="center" mb="1">
        <WarningIcon className="inline-block me-1 w-4 h-4" />
        <Trans id="0OOM9Q" />
      </Stack>
      <div>
        <Trans id="5s_HP0" />
      </div>
    </Stack>
  );
}
let usePluginOAuthTokens = LocalState("usePluginOAuthTokens");
let messageLkE00_ = {
  id: "lkE00_",
};
import "./MessageContentParts/PluginOauthDisconnectButtonView.jsx";
function joinClassNames2(...args) {
  return args.filter(Boolean).join(" ");
}
function wrapJsonInCodeFence(value) {
  let json = value || "";
  try {
    let parsed = JSON.parse(json);
    (typeof parsed == "object" || Array.isArray(parsed)) &&
      (json = `\`\`\`json
${json}
\`\`\``);
  } catch (error) {}
  return (function (text) {
    let items2 = [],
      parts = text.split(/(?<=\n)/),
      text2 = "",
      value2 = null,
      callback6 = (value3) => {
        text2 &&
          items2.push({
            text: text2,
            isCode: value3,
          });
        text2 = "";
      };
    for (let part of parts) {
      if (value2) {
        text2 += part;
        if (
          (function ({ line, openFence }) {
            let match = line.replace(/\r?\n$/, "").match(value6);
            if (!match) return false;
            let [, list] = match;
            return (
              list[0] === openFence.char && list.length >= openFence.length
            );
          })({
            line: part,
            openFence: value2,
          })
        ) {
          callback6(true);
          value2 = null;
        }
        continue;
      }
      let value3 = (function (text3) {
        let match = text3.replace(/\r?\n$/, "").match(value5);
        if (!match) return null;
        let [, list, value4] = match;
        return list[0] === "`" && value4.includes("`")
          ? null
          : {
              char: list[0],
              length: list.length,
            };
      })(part);
      if (value3) {
        callback6(false);
        value2 = value3;
      }
      text2 += part;
    }
    callback6(value2 !== null);
    return items2;
  })(json || "")
    .map((item) => {
      if (item.isCode) return item.text;
      var text = item.text;
      let text2 = "",
        number = 0;
      for (let item2 of text.matchAll(value7)) {
        text2 += callback5(text.slice(number, item2.index));
        text2 += item2[0];
        number = item2.index + item2[0].length;
      }
      return text2 + callback5(text.slice(number));
    })
    .join("");
}
import { createConversationMessages } from "./MessageContentParts/ConversationMessages.jsx";
import { Text } from "./components/ui/Text.jsx";
import { GrayItalicNote } from "./components/common/GrayItalicNote.jsx";
import { Stack } from "./components/ui/Stack.jsx";
let ConversationMessages = createConversationMessages();
export {
  ChatUtilitiesApi,
  MemoryCommandRuntimeSection5,
  joinClassNames,
  usePluginOAuthTokens,
  messageLkE00_,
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
