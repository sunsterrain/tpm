import { ChevronRightIcon } from "../../../shared/icons/ChevronRightIcon.jsx";
import { EXPLANATION_ARG_KEY } from "../../../shared/constants/ApplicationConstants.js";
import { tryParseJson } from "../../../shared/utils/data.js";
import { getToolCalls } from "./MessageContent.jsx";
import { useLingui } from "@lingui/react";
import { Text } from "../../../shared/ui/Text.jsx";

export function ActivityGroup({
  group,
  expanded,
  onToggle,
  lookupPluginByCallParam,
  showThinkingBlock,
}) {
  let duration;
  const { _ } = useLingui();
  const timestamp = new Date(group.startedAt).getTime();
  const amount = new Date(group.finishedAt).getTime() - timestamp;
  const matches =
    group.startedAt != null &&
    group.finishedAt != null &&
    Number.isFinite(amount) &&
    amount > 0;
  const number = matches ? Math.floor(amount / 1e3) : 0;
  if (number === 0)
    duration = _({
      id: "PMi4a3" /* less than 1s */,
    });
  else if (number < 60) duration = `${number}s`;
  else {
    const minutes = Math.floor(number / 60);
    duration = `${minutes}m ${number % 60}s`;
  }
  const hasNoParts = group.parts.length === 0;
  const isMissing =
    !hasNoParts && group.parts.every((part) => part.renderOnly === "thinking");
  const part = group.parts.at(-1);
  const isThinking = part?.renderOnly === "thinking";
  const active =
    group.active &&
    !isThinking &&
    !hasNoParts &&
    part?.renderOnly !== "provider-tools";
  let toolCall = null;
  if (active) {
    const part = group.parts.findLast((part) => part.renderOnly === "tools");
    toolCall = getToolCalls(part?.message).at(-1);
  }
  const lookupPluginByCallParamResult =
    toolCall && lookupPluginByCallParam?.(toolCall);
  const title = lookupPluginByCallParamResult?.title;
  const tryParseJsonResult = tryParseJson(toolCall?.function?.arguments);
  const task_description =
    tryParseJsonResult?.task_description ||
    tryParseJsonResult?.[EXPLANATION_ARG_KEY];
  const matches4 =
    typeof task_description == "string" && task_description.trim().length > 0;
  const activityTitle = group.active
    ? hasNoParts || isThinking
      ? _({
          id: "-VqsyR" /* Thinking… */,
        })
      : matches4
        ? task_description.trim()
        : _(
            title
              ? {
                  id: "y0CfAa" /* Using {toolName} */,
                  values: {
                    toolName: title,
                  },
                }
              : {
                  id: "XklovM" /* Working… */,
                },
          )
    : _(
        matches
          ? isMissing
            ? {
                id: "21AypO" /* Thought for {duration} */,
                values: {
                  duration,
                },
              }
            : {
                id: "bbhVev" /* Worked for {duration} */,
                values: {
                  duration,
                },
              }
          : {
              id: "qqWcBV" /* Completed */,
            },
      );
  const hasMatchingPart = group.parts.some(
    (part) => showThinkingBlock || part.renderOnly !== "thinking",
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
      <Text
        truncate
        className={`${group.active ? "animate-activity-text" : ""}`}
      >
        {activityTitle}
      </Text>
      <ChevronRightIcon
        aria-hidden="true"
        className={`w-4 h-4 shrink-0 transition-transform ${hasMatchingPart ? "" : "invisible"} ${expanded ? "rotate-90 rtl:-rotate-90" : ""}`}
      />
    </Tag>
  );
}
