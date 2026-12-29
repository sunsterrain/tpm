import type { ActivityGroup as ActivityGroupData, ContentPart } from "../../../shared/types";
import { DisclosureChevron } from "../../../shared/ui/DisclosureChevron.tsx";
import { EXPLANATION_ARG_KEY } from "../../../shared/constants/ApplicationConstants.ts";
import { tryParseJson } from "../../../shared/utils/data.ts";
import { getToolCalls } from "./MessageContent.tsx";
import { useLingui } from "@lingui/react";

interface ActivityGroupProps {
  group: ActivityGroupData;
  expanded: boolean;
  onToggle: () => void;
  lookupPluginByCallParam: (call: { function: { name: string; arguments: string } }) => any;
  showThinkingBlock: boolean;
}

export function ActivityGroup({
  group,
  expanded,
  onToggle,
  lookupPluginByCallParam,
  showThinkingBlock,
}: ActivityGroupProps) {
  let duration;
  const { _: translate } = useLingui();
  const startTime = new Date(group.startedAt!).getTime();
  const elapsedMilliseconds = new Date(group.finishedAt!).getTime() - startTime;
  const hasDuration =
    group.startedAt != null &&
    group.finishedAt != null &&
    Number.isFinite(elapsedMilliseconds) &&
    elapsedMilliseconds > 0;
  const elapsedSeconds = hasDuration ? Math.floor(elapsedMilliseconds / 1000) : 0;
  if (elapsedSeconds === 0) duration = translate("less than 1s");
  else if (elapsedSeconds < 60) duration = `${elapsedSeconds}s`;
  else {
    const minutes = Math.floor(elapsedSeconds / 60);
    duration = `${minutes}m ${elapsedSeconds % 60}s`;
  }
  const hasNoParts = group.parts.length === 0;
  const hasOnlyThinking =
    !hasNoParts && group.parts.every((part: ContentPart) => part.renderOnly === "thinking");
  const lastPart = group.parts.at(-1);
  const isThinking = lastPart?.renderOnly === "thinking";
  const active =
    group.active && !isThinking && !hasNoParts && lastPart?.renderOnly !== "provider-tools";
  let toolCall = null;
  if (active) {
    const part = group.parts.findLast((lastToolPart: any) => lastToolPart.renderOnly === "tools");
    toolCall = getToolCalls(part?.message).at(-1);
  }
  const calledPlugin = toolCall && lookupPluginByCallParam?.(toolCall);
  const title = calledPlugin?.title;
  const parsedJson = tryParseJson(toolCall?.function?.arguments);
  const task_description = parsedJson?.task_description || parsedJson?.[EXPLANATION_ARG_KEY];
  const hasTaskDescription =
    typeof task_description == "string" && task_description.trim().length > 0;
  const getActivityTitle = () => {
    if (group.active) {
      if (hasNoParts || isThinking) return translate("Thinking…");
      if (hasTaskDescription) return task_description.trim();
      if (title) return translate("Using {toolName}", { toolName: title });
      return translate("Working…");
    }
    if (!hasDuration) return translate("Completed");
    return hasOnlyThinking
      ? translate("Thought for {duration}", { duration })
      : translate("Worked for {duration}", { duration });
  };
  const activityTitle = getActivityTitle();
  const hasMatchingPart = group.parts.some(
    (part: ContentPart) => showThinkingBlock || part.renderOnly !== "thinking",
  );
  const Tag = hasMatchingPart ? "button" : "div";
  return (
    <Tag
      type={hasMatchingPart ? "button" : undefined}
      onClick={hasMatchingPart ? onToggle : undefined}
      aria-expanded={hasMatchingPart ? expanded : undefined}
      aria-busy={group.active}
      data-element-id="assistant-activity-status"
      className="flex items-center gap-2 min-w-0 max-w-full h-12 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
    >
      <span className={`truncate ${group.active ? "animate-activity-text" : ""}`}>
        {activityTitle}
      </span>
      <DisclosureChevron
        aria-hidden="true"
        className="w-4 h-4 shrink-0"
        expanded={expanded}
        invisible={!hasMatchingPart}
      />
    </Tag>
  );
}
