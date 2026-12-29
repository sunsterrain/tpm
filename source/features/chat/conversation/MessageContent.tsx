import { Trans } from "@lingui/react";
import { ImageContentBlock, ImageBlock } from "./ImageContentBlock.tsx";
import { RawContentPreview } from "../../../shared/ui/RawContentPreview.tsx";
import { md5Hash } from "../../../shared/utils/encryption.ts";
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
import { AttachmentClipIcon } from "../ui/AttachmentClipIcon.tsx";
import { AttachmentNameLabel } from "../ui/AttachmentNameLabel.tsx";
import { InlineAlertIcon } from "../../../shared/ui/icons/InlineAlertIcon.tsx";
import type { ContentPart, Message } from "../../../shared/types";

export function ContentBlock({ block }: { block: ContentPart }) {
  if (block.type === "text") {
    return <RawContentPreview rawContent={block.text} />;
  }
  if (block.type === ATTACHMENT_REF_TYPE) {
    return <ImageContentBlock attachmentID={block.id} />;
  }
  if (block.type === SKILL_RESOURCE_TYPE) {
    return (
      <AttachmentNameLabel className="text-xs">
        <AttachmentClipIcon />
        <span className="break-all">
          {block.skill}/{block.path}
        </span>
      </AttachmentNameLabel>
    );
  }
  if (ATTACHMENT_BLOCK_TYPES.includes(block.type)) {
    return <ImageBlock block={block} />;
  }
  return (
    <GrayItalicNote>
      <Trans id="Unsupported Content Type" />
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
    <div className="text-yellow-600 text-xs text-start">
      <div className="flex items-center font-semibold mb-1">
        <InlineAlertIcon />
        <Trans id="Incomplete Response" />
      </div>
      <div>
        <Trans id="The AI response could not be completed due to an internal restriction or limit. Please try again, adjust your request, or contact support if the issue continues." />
      </div>
    </div>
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
