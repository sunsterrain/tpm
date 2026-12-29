import type { Dispatch, SetStateAction } from "react";
import { Text } from "../../../shared/ui/Text.tsx";
import { EyeOffIcon } from "../../../shared/icons/EyeOffIcon.tsx";
import { EyeIcon } from "../../../shared/icons/EyeIcon.tsx";
import { ClipboardCheckIcon } from "../../../shared/icons/ClipboardCheckIcon.tsx";
import { PlayIcon } from "../../../shared/icons/PlayIcon.tsx";
import { CodeFileIcon } from "../../../shared/icons/CodeFileIcon.tsx";
import { TrashIcon } from "../../../shared/icons/TrashIcon.tsx";
import { PinOutlineIcon } from "../../../shared/icons/PinOutlineIcon.tsx";
import { ResponseTimestampMenu } from "./blocks/ResponseTimestampMenu.tsx";
import { useLingui, Trans } from "@lingui/react";
import { ImageContentBlock, ImageBlock } from "./ImageContentBlock.tsx";
import { RawContentPreview } from "../../../shared/ui/RawContentPreview.tsx";
import { useChatRuntimeContext } from "../ChatRuntimeContext.tsx";
import { memo, useEffect, useState } from "react";
import "react-tooltip";
import { ChecklistFilledIcon } from "../../../shared/icons/ChecklistFilledIcon.tsx";
import { BranchSplitIcon } from "../../../shared/icons/BranchSplitIcon.tsx";
import { md5Hash } from "../../../shared/utils/encryption.ts";
import { formatLocalizedDate } from "../../../shared/utils/formatLocalizedDate.ts";
import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { useTextDirection } from "../../../i18n/useTextDirection.ts";
import {
  SKILL_RESOURCE_TYPE,
  ATTACHMENT_BLOCK_TYPES,
} from "../../../shared/constants/ApplicationConstants.ts";
import { ATTACHMENT_REF_TYPE } from "../../attachments/AttachmentReferenceResolver.ts";
import {
  hasProviderToolCalls,
  PROVIDER_TOOL_CALL_TYPE,
  PROVIDER_TOOL_CALL_RESULT_TYPE,
} from "../../providers/ProviderToolConstants.ts";
import { GrayItalicNote } from "../ui/GrayItalicNote.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { AttachmentClipIcon } from "../ui/AttachmentClipIcon.tsx";
import { AttachmentNameLabel } from "../ui/AttachmentNameLabel.tsx";
import { InlineAlertIcon } from "../../../shared/ui/icons/InlineAlertIcon.tsx";
import type { ContentPart, Message } from "../../../shared/types";

const MESSAGE_ACTIONS = [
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

interface MessageItemProps {
  index: number;
  message: Message;
  onDelete: any;
  onEditMessage: any;
  setShowRaw: Dispatch<SetStateAction<boolean>>;
  showRawButton: boolean;
  showDeleteButton?: boolean;
  showCopy?: any;
  showRaw: boolean;
  showEdit: boolean;
  editDisabled?: any;
  showFork?: boolean;
  textContent: string;
  showPlayButton: boolean | undefined;
  onPlay: any;
  showPin?: boolean;
  onPin?: any;
  pinned?: any;
  onForkChat?: any;
  showTimestamp?: any;
  pinMessageToUrl?: any;
  onlyShowActions?: string[] | undefined;
  showRegenerate?: boolean;
  changeExcludeContextStatus?: any;
  onRegenerateMessage?: any;
  selectMode?: any;
  onToggleSelectMode?: ((...args: any[]) => void) | null;
  showPinArtifact?: boolean;
}

export const MessageItem = memo(function ({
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
  onlyShowActions = MESSAGE_ACTIONS,
  showRegenerate = false,
  changeExcludeContextStatus,
  onRegenerateMessage,
  selectMode = false,
  onToggleSelectMode,
}: MessageItemProps) {
  const { _ } = useLingui();
  const { inlineStartPlace } = useTextDirection();
  const { chatFeatures } = useChatRuntimeContext().serverHostConfig || {};
  const [isCopied, setIsCopied] = useState(false);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  useEffect(() => {
    let timeoutID: any;
    if (isConfirmingDelete) {
      timeoutID = setTimeout(() => {
        setIsConfirmingDelete(false);
      }, 2000);
      return () => {
        clearTimeout(timeoutID);
      };
    }
  }, [isConfirmingDelete]);
  useEffect(() => {
    if (isCopied) {
      const timeoutID = setTimeout(() => {
        setIsCopied(false);
      }, 2000);
      return () => clearTimeout(timeoutID);
    }
  }, [isCopied]);
  if (!isChatFeatureEnabled("messageActions", chatFeatures)) return null;
  const moreMenuItems = [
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
          onClick: (event: any) => {
            if (isConfirmingDelete) {
              if (message.uuid) {
                onDelete(message.uuid);
              } else {
                console.error("Fail to delete because message UUID is missing", message);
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
            let copiedHTML = "";
            document
              .querySelectorAll(
                `[data-element-id='ai-response'][data-message-uuid='${message.uuid}'] > *:not(${["thinking-block", "citations-block", "additional-actions-of-response-container"].map((item) => `[data-element-id='${item}']`).join(",")})`,
              )
              .forEach((item) => {
                copiedHTML += item.outerHTML;
              });
            const blob = new Blob([copiedHTML], {
              type: "text/html",
            });
            const textBlob = new Blob([textContent], {
              type: "text/plain",
            });
            navigator.clipboard.write([
              new ClipboardItem({
                ...(copiedHTML.length
                  ? {
                      "text/html": blob,
                    }
                  : {}),
                "text/plain": textBlob,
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
          Icon: ChecklistFilledIcon,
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
  const createdAtLabel =
    showTimestamp && message.createdAt
      ? formatLocalizedDate(new Date(message.createdAt), "dd MMM yyyy, HH:mm:ss")
      : null;
  const timestampText =
    showTimestamp && message.updatedAt
      ? formatLocalizedDate(new Date(message.updatedAt), "dd MMM yyyy, HH:mm:ss")
      : null;
  return (
    <ResponseTimestampMenu
      _={_}
      showTimestamp={showTimestamp}
      message={message}
      createdAtLabel={createdAtLabel}
      timestampText={timestampText}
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
      isCopied={isCopied}
      textContent={textContent}
      setIsCopied={setIsCopied}
      moreMenuItems={moreMenuItems}
      inlineStartPlace={inlineStartPlace}
    />
  );
});

export function ContentBlock({ block }: { block: ContentPart }) {
  if (block.type === "text") {
    return <RawContentPreview rawContent={block.text} />;
  }
  if (block.type === ATTACHMENT_REF_TYPE) {
    return <ImageContentBlock attachmentID={block.id} />;
  }
  if (block.type === SKILL_RESOURCE_TYPE) {
    return (
      <AttachmentNameLabel scale="xs">
        <AttachmentClipIcon />
        <Text breakAll>
          {block.skill}/{block.path}
        </Text>
      </AttachmentNameLabel>
    );
  }
  if (ATTACHMENT_BLOCK_TYPES.includes(block.type)) {
    return <ImageBlock block={block} />;
  }
  return (
    <GrayItalicNote>
      <Trans id="Orqrxx" /* Unsupported Content Type */ />
    </GrayItalicNote>
  );
}

export const createPrefixedUrlKey = ({ prefix, url }: { prefix: string; url: string }) =>
  url && typeof url == "string" ? `${prefix}_${md5Hash(url)}` : null;

export const getToolCalls = (message: Message) => {
  const toolCalls = Array.isArray(message?.tool_calls) ? message.tool_calls.filter(Boolean) : [];
  if (toolCalls.length > 0) {
    return toolCalls;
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

export const hasTextContent = (message: Message) => {
  const content = message?.content;
  return typeof content == "string"
    ? !!content.trim()
    : !!Array.isArray(content) &&
        content.some((item) => item?.type === "text" && !!item.text?.trim());
};

export const hasReasoningContent = (message: Message) =>
  !!message?.reasoning_content ||
  (!!Array.isArray(message?.content) &&
    message.content.some((item) => item.type === "thinking" && item.thinking));

export const getTruncationReason = (message: Message) => {
  if (message?.finish === "model_context_window_exceeded") return "context-window";
  if (message?.finish !== "length") return null;
  if (
    hasVisibleContent(message) ||
    hasProviderToolCalls(message) ||
    getToolCalls(message).length > 0
  )
    return "answer";
  if (
    message?.reasoning_content ||
    (Array.isArray(message?.content) &&
      message.content.some(
        (item) => item?.type === "thinking" || item?.type === "redacted_thinking",
      ))
  )
    return "thinking";
  return "no-answer";
};

export const isMessageIncomplete = (message: Message) =>
  message.finish === "incomplete" || !!getTruncationReason(message);

export const hasVisibleContent = (message: Message) =>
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

interface GetActivityDurationInput {
  activityGroup: any;
  startedAt: number;
  finishedAt: number;
}

const getActivityDuration = ({
  activityGroup,
  startedAt,
  finishedAt,
}: GetActivityDurationInput) => {
  if (Number.isFinite(startedAt) && Number.isFinite(finishedAt) && !(finishedAt <= startedAt)) {
    activityGroup.startedAt = Math.min(activityGroup.startedAt ?? Infinity, startedAt);
    activityGroup.finishedAt = Math.max(activityGroup.finishedAt ?? -1 / 0, finishedAt);
  }
};

const ensureActivityGroup = (planState: Record<string, any>, part: ContentPart) => {
  if (!planState.currentActivityGroup) {
    const activityGroup = {
      kind: "activity-group",
      active: false,
      id: `activity-${planState.activityGroupAnchor}`,
      index: part.index,
      startedAt: undefined,
      finishedAt: undefined,
      parts: [],
    };
    planState.currentActivityGroup = activityGroup;
    planState.displayPlan.push(activityGroup);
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
  if (part.renderOnly === "thinking") {
    if (message.reasoning_content) {
      getActivityDuration({
        activityGroup: currentActivityGroup,
        startedAt: message._reasoning_start,
        finishedAt: message._reasoning_finish,
      });
    }
    if (Array.isArray(message.content)) {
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
  }
  currentActivityGroup.parts.push(part);
};

const pushContentMessage = (planState: Record<string, any>, part: ContentPart) => {
  planState.currentActivityGroup = null;
  planState.displayPlan.push({
    ...part,
    kind: "message",
    renderOnly: "content",
  });
  planState.activityGroupAnchor += ":content";
};

const getActivityKind = (planState: Record<string, any>, part: any) => {
  const { message } = part;
  const role = part.streaming ? "assistant" : message.role;
  const isStandaloneMessage = [
    "clear-context",
    "tm_context_summary",
    "tm_multi_responses",
  ].includes(message.type);
  const isAssistantSide = ["assistant", "tool", "function"].includes(role);
  if (isStandaloneMessage || !isAssistantSide) {
    planState.currentActivityGroup = null;
    planState.displayPlan.push({
      ...part,
      kind: "message",
    });
    return;
  }
  if (role === "tool" || role === "function") {
    ensureActivityGroup(planState, part);
    return;
  }
  const showsReasoning = hasReasoningContent(message);
  const hasToolCalls = getToolCalls(message).length > 0;
  const showsProviderToolCalls = hasProviderToolCalls(message);
  const hasVisibleContentResult =
    hasVisibleContent(message) || (!showsReasoning && !hasToolCalls && !showsProviderToolCalls);
  if (showsReasoning) {
    ensureActivityGroup(planState, {
      ...part,
      renderOnly: "thinking",
    });
  }
  if (showsProviderToolCalls) {
    ensureActivityGroup(planState, {
      ...part,
      renderOnly: "provider-tools",
    });
  }
  if (hasVisibleContentResult) {
    pushContentMessage(planState, part);
  }
  if (hasToolCalls) {
    ensureActivityGroup(planState, {
      ...part,
      renderOnly: "tools",
    });
  }
  if (!hasVisibleContentResult && isMessageIncomplete(message)) {
    pushContentMessage(planState, part);
  }
};

interface AppendDeltaToDisplayPlanInput {
  displayPlan: any[];
  loading: boolean | undefined;
  deltaMessage: Message | undefined;
}

export const appendDeltaToDisplayPlan = ({
  displayPlan,
  loading,
  deltaMessage,
}: AppendDeltaToDisplayPlanInput) => {
  if (!loading) return displayPlan;
  const lastBlock = displayPlan.at(-1);
  const isActivityGroup = lastBlock?.kind === "activity-group";
  const lastMessage = isActivityGroup ? lastBlock.parts.at(-1) : lastBlock;
  if (lastMessage?.message.type === "tm_multi_responses") return displayPlan;
  const nextIndex = (lastMessage?.index ?? -1) + 1;
  const fallbackAnchor = lastMessage ? `message-${lastMessage.index}` : "new";
  const uuid = lastMessage?.message.uuid || fallbackAnchor;
  const planState: Record<string, any> = {
    displayPlan: [...displayPlan],
    currentActivityGroup: null,
    activityGroupAnchor: uuid,
  };
  if (isActivityGroup) {
    const updatedGroup = {
      ...lastBlock,
      parts: [...lastBlock.parts],
    };
    planState.displayPlan[planState.displayPlan.length - 1] = updatedGroup;
    planState.currentActivityGroup = updatedGroup;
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
      index: nextIndex,
      streaming: true,
    });
  }
  const currentActivityGroup = planState.currentActivityGroup;
  const hasNewEntry = planState.displayPlan.length > displayPlan.length;
  const isContentOnly = lastBlock?.kind === "message" && lastBlock.renderOnly === "content";
  if (currentActivityGroup) {
    currentActivityGroup.active = true;
    currentActivityGroup.finishedAt = undefined;
  } else if (!(hasNewEntry || isContentOnly)) {
    planState.displayPlan.push({
      kind: "activity-group",
      id: `activity-${uuid}`,
      index: nextIndex,
      parts: [],
      active: true,
    });
  }
  return planState.displayPlan;
};

export const buildDisplayPlan = ({ messages }: { messages: Message[] | undefined }) => {
  const planState: Record<string, any> = {
    displayPlan: [],
    currentActivityGroup: null,
  };
  messages!.forEach((message, index) => {
    const previousIndex = index - 1;
    const previousMessage = messages![previousIndex];
    const fallbackAnchor = index > 0 ? `message-${previousIndex}` : "new";
    planState.activityGroupAnchor = previousMessage?.uuid || fallbackAnchor;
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
function toDollarMath(text: string) {
  return text
    .replace(BLOCK_MATH_PATTERN, (match, formula) => "$$" + formula + "$$")
    .replace(INLINE_MATH_PATTERN, (match, formula) => "$$" + formula + "$$");
}

export function IncompleteResponseNotice() {
  return (
    <Stack className="text-yellow-600" textSize="xs" textAlign="start">
      <Row weight="semibold" mb="1">
        <InlineAlertIcon />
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

function getOpeningFence(line: string) {
  const match = line.replace(/\r?\n$/, "").match(CODE_FENCE_OPEN_PATTERN);
  if (!match) return null;
  const [, list, fenceInfo] = match;
  return list[0] === "`" && fenceInfo.includes("`")
    ? null
    : {
        char: list[0],
        length: list.length,
      };
}

function isClosingFence({
  line,
  openFence,
}: {
  line: string;
  openFence: { char: string; length: number };
}) {
  const match = line.replace(/\r?\n$/, "").match(CODE_FENCE_CLOSE_PATTERN);
  if (!match) return false;
  const [, list] = match;
  return list[0] === openFence.char && list.length >= openFence.length;
}

function splitTextAndCodeFences(text: string) {
  const segments: any[] = [];
  const parts = text.split(/(?<=\n)/);
  let segmentText = "";
  let openFence = null;
  const flushSegment = (isCode: boolean) => {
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
        isClosingFence({
          line: part,
          openFence,
        })
      ) {
        flushSegment(true);
        openFence = null;
      }
      continue;
    }
    const openingFence = getOpeningFence(part);
    if (openingFence) {
      flushSegment(false);
      openFence = openingFence;
    }
    segmentText += part;
  }
  flushSegment(openFence !== null);
  return segments;
}

export function wrapJsonInCodeFence(messageText: string) {
  let json = messageText || "";
  try {
    const parsed = JSON.parse(json);
    if (typeof parsed == "object" || Array.isArray(parsed)) {
      json = `\`\`\`json
${json}
\`\`\``;
    }
  } catch (error) {}
  return splitTextAndCodeFences(json || "")
    .map((item) => {
      if (item.isCode) return item.text;
      const text = item.text;
      let converted = "";
      let lastMatchEnd = 0;
      for (const match of text.matchAll(INLINE_CODE_PATTERN)) {
        converted += toDollarMath(text.slice(lastMatchEnd, match.index));
        converted += match[0];
        lastMatchEnd = match.index + match[0].length;
      }
      return converted + toDollarMath(text.slice(lastMatchEnd));
    })
    .join("");
}
