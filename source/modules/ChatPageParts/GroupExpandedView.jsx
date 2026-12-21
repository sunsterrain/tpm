import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import "../ChatPage.jsx";
import { EXPLANATION_ARG_KEY } from "../state/ApplicationConstants.jsx";
import { tryParseJson } from "../ChatUtilities.jsx";
import { getToolCalls } from "../MessageContent.jsx";
import { useLingui } from "@lingui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function GroupExpandedView({
  group,
  expanded,
  onToggle,
  lookupPluginByCallParam,
  showThinkingBlock,
}) {
  let text,
    value,
    { _: _ } = useLingui(),
    timestamp = new Date(group.startedAt).getTime(),
    amount = new Date(group.finishedAt).getTime() - timestamp,
    matches =
      null != group.startedAt &&
      null != group.finishedAt &&
      Number.isFinite(amount) &&
      amount > 0,
    number = matches ? Math.floor(amount / 1e3) : 0;
  if (0 === number)
    text = _({
      id: "PMi4a3",
    });
  else if (number < 60) text = `${number}s`;
  else {
    let value2 = Math.floor(number / 60);
    text = `${value2}m ${number % 60}s`;
  }
  let matches2 = 0 === group.parts.length,
    isMissing =
      !matches2 && group.parts.every((part) => "thinking" === part.renderOnly),
    entry = group.parts.at(-1),
    matches3 = entry?.renderOnly === "thinking",
    active =
      group.active &&
      !matches3 &&
      !matches2 &&
      entry?.renderOnly !== "provider-tools",
    value3 = null;
  if (active) {
    let value2 = group.parts.findLast((part) => "tools" === part.renderOnly);
    value3 = getToolCalls(value2?.message).at(-1);
  }
  let lookupPluginByCallParamResult =
      value3 && lookupPluginByCallParam?.(value3),
    title = lookupPluginByCallParamResult?.title,
    tryParseJsonResult = tryParseJson(value3?.function?.arguments),
    task_description =
      tryParseJsonResult?.task_description ||
      tryParseJsonResult?.[EXPLANATION_ARG_KEY],
    matches4 =
      "string" == typeof task_description && task_description.trim().length > 0;
  value = group.active
    ? matches2 || matches3
      ? _({
          id: "-VqsyR",
        })
      : matches4
        ? task_description.trim()
        : _(
            title
              ? {
                  id: "y0CfAa",
                  values: {
                    toolName: title,
                  },
                }
              : {
                  id: "XklovM",
                },
          )
    : _(
        matches
          ? isMissing
            ? {
                id: "21AypO",
                values: {
                  duration: text,
                },
              }
            : {
                id: "bbhVev",
                values: {
                  duration: text,
                },
              }
          : {
              id: "qqWcBV",
            },
      );
  let value4 = group.parts.some(
    (part) => showThinkingBlock || "thinking" !== part.renderOnly,
  );
  return (0, ReactJsxRuntime.jsxs)(value4 ? "button" : "div", {
    type: value4 ? "button" : void 0,
    onClick: value4 ? onToggle : void 0,
    "aria-expanded": value4 ? expanded : void 0,
    "aria-busy": group.active,
    "data-element-id": "assistant-activity-status",
    className:
      "flex items-center gap-2 min-w-0 max-w-full h-12 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200",
    children: [
      <span
        className={`truncate ${group.active ? "animate-activity-text" : ""}`}
      >
        {value}
      </span>,
      <ChevronRightIcon
        aria-hidden="true"
        className={`w-4 h-4 shrink-0 transition-transform ${value4 ? "" : "invisible"} ${expanded ? "rotate-90 rtl:-rotate-90" : ""}`}
      />,
    ],
  });
}
