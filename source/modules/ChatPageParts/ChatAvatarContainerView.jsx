import * as React from "react";
import "../ChatPage.jsx";
import {
  MessageContent__,
  appendDeltaToDisplayPlan,
} from "../MessageContent.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { GroupExpandedView } from "./GroupExpandedView.jsx";
export function ChatAvatarContainerView({
  messages,
  loading,
  deltaMessage,
  renderMessage,
  renderAvatar,
  showAvatar = !0,
  showThinkingBlock = !1,
  contentWidth,
  activityGroupClassName,
  lookupPluginByCallParam,
  expandAllActivityGroups = !1,
  visibleRange = {
    start: -1 / 0,
    end: 1 / 0,
  },
}) {
  let m = React.useMemo(
      () =>
        MessageContent__({
          messages,
        }),
      [messages],
    ),
    x = React.useMemo(
      () =>
        appendDeltaToDisplayPlan({
          displayPlan: m,
          loading,
          deltaMessage,
        }),
      [m, loading, deltaMessage],
    ),
    [p, f] = React.useState({}),
    g = ({ index }) => index >= visibleRange.start && index <= visibleRange.end,
    b = (e) =>
      e?.kind === "activity-group" ||
      e?.renderOnly === "content" ||
      e?.message?.type === "tm_multi_responses",
    j = (e, t) => {
      let { index, renderOnly } = e;
      return (
        <React.Fragment key={`${index}-${renderOnly || "all"}`}>
          {renderMessage({
            ...e,
            suppressAvatar: t,
          })}
        </React.Fragment>
      );
    },
    v = null;
  return (
    <ReactJsxRuntime.Fragment>
      {x.map((e) => {
        if (
          !showThinkingBlock &&
          "activity-group" === e.kind &&
          !e.active &&
          e.parts.every((e) => "thinking" === e.renderOnly)
        )
          return null;
        let t = b(e) && b(v);
        v = e;
        if ("message" === e.kind) return g(e) ? j(e, t) : null;
        let index = e.index;
        if (
          (e.parts.at(-1)?.index ?? index) < visibleRange.start ||
          index > visibleRange.end
        )
          return null;
        let a = expandAllActivityGroups || !!p[e.id],
          m = e.parts[0],
          x = !m || !!m.streaming;
        return (
          <React.Fragment key={e.id}>
            <div
              data-activity-message-uuids={e.parts
                .map((e) => e.message.uuid)
                .filter(Boolean)
                .join(" ")}
              className={activityGroupClassName}
            >
              <div
                className={`relative mx-auto ${showAvatar ? "ps-12" : "ps-2"} pe-2`}
                style={{
                  maxWidth: contentWidth,
                }}
              >
                {showAvatar && !t && renderAvatar ? (
                  <div
                    data-element-id="chat-avatar-container"
                    className="absolute top-2 start-2"
                  >
                    {renderAvatar(x ? void 0 : m.message)}
                  </div>
                ) : null}
                <GroupExpandedView
                  group={e}
                  showThinkingBlock={showThinkingBlock}
                  expanded={a}
                  onToggle={() =>
                    f((t) => ({
                      ...t,
                      [e.id]: !(expandAllActivityGroups || t[e.id]),
                    }))
                  }
                  lookupPluginByCallParam={lookupPluginByCallParam}
                />
              </div>
            </div>
            {e.parts.map((e) => {
              if ((!showThinkingBlock && "thinking" === e.renderOnly) || !g(e))
                return null;
              let { message } = e,
                s =
                  ("tool" === message.role ||
                    "function" === message.role ||
                    "tool-response" === message.type) &&
                  message.pluginResponse?.type !== "respond_to_ai";
              return a || s ? j(e, !0) : null;
            })}
          </React.Fragment>
        );
      })}
    </ReactJsxRuntime.Fragment>
  );
}
