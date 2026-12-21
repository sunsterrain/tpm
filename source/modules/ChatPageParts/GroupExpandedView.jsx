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
  let i,
    r,
    { _: l } = useLingui(),
    o = new Date(group.startedAt).getTime(),
    d = new Date(group.finishedAt).getTime() - o,
    c =
      null != group.startedAt &&
      null != group.finishedAt &&
      Number.isFinite(d) &&
      d > 0,
    u = c ? Math.floor(d / 1e3) : 0;
  if (0 === u)
    i = l({
      id: "PMi4a3",
    });
  else if (u < 60) i = `${u}s`;
  else {
    let e = Math.floor(u / 60);
    i = `${e}m ${u % 60}s`;
  }
  let m = 0 === group.parts.length,
    x = !m && group.parts.every((e) => "thinking" === e.renderOnly),
    p = group.parts.at(-1),
    f = p?.renderOnly === "thinking",
    b = group.active && !f && !m && p?.renderOnly !== "provider-tools",
    j = null;
  if (b) {
    let t = group.parts.findLast((e) => "tools" === e.renderOnly);
    j = getToolCalls(t?.message).at(-1);
  }
  let v = j && lookupPluginByCallParam?.(j),
    w = v?.title,
    y = tryParseJson(j?.function?.arguments),
    k = y?.task_description || y?.[EXPLANATION_ARG_KEY],
    N = "string" == typeof k && k.trim().length > 0;
  r = group.active
    ? m || f
      ? l({
          id: "-VqsyR",
        })
      : N
        ? k.trim()
        : l(
            w
              ? {
                  id: "y0CfAa",
                  values: {
                    toolName: w,
                  },
                }
              : {
                  id: "XklovM",
                },
          )
    : l(
        c
          ? x
            ? {
                id: "21AypO",
                values: {
                  duration: i,
                },
              }
            : {
                id: "bbhVev",
                values: {
                  duration: i,
                },
              }
          : {
              id: "qqWcBV",
            },
      );
  let C = group.parts.some(
    (e) => showThinkingBlock || "thinking" !== e.renderOnly,
  );
  return (0, ReactJsxRuntime.jsxs)(C ? "button" : "div", {
    type: C ? "button" : void 0,
    onClick: C ? onToggle : void 0,
    "aria-expanded": C ? expanded : void 0,
    "aria-busy": group.active,
    "data-element-id": "assistant-activity-status",
    className:
      "flex items-center gap-2 min-w-0 max-w-full h-12 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200",
    children: [
      <span
        className={`truncate ${group.active ? "animate-activity-text" : ""}`}
      >
        {r}
      </span>,
      <ChevronRightIcon
        aria-hidden="true"
        className={`w-4 h-4 shrink-0 transition-transform ${C ? "" : "invisible"} ${expanded ? "rotate-90 rtl:-rotate-90" : ""}`}
      />,
    ],
  });
}
