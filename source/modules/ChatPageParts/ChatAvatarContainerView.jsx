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
  let value = React.useMemo(
      () =>
        MessageContent__({
          messages,
        }),
      [messages],
    ),
    items = React.useMemo(
      () =>
        appendDeltaToDisplayPlan({
          displayPlan: value,
          loading,
          deltaMessage,
        }),
      [value, loading, deltaMessage],
    ),
    [record, setRecord] = React.useState({}),
    callback = ({ index }) =>
      index >= visibleRange.start && index <= visibleRange.end,
    callback2 = (value2) =>
      value2?.kind === "activity-group" ||
      value2?.renderOnly === "content" ||
      value2?.message?.type === "tm_multi_responses",
    callback3 = (value2, value3) => {
      let { index, renderOnly } = value2;
      return (
        <React.Fragment key={`${index}-${renderOnly || "all"}`}>
          {renderMessage({
            ...value2,
            suppressAvatar: value3,
          })}
        </React.Fragment>
      );
    },
    value22 = null;
  return (
    <ReactJsxRuntime.Fragment>
      {items.map((item) => {
        if (
          !showThinkingBlock &&
          "activity-group" === item.kind &&
          !item.active &&
          item.parts.every((part) => "thinking" === part.renderOnly)
        )
          return null;
        let callback2Result = callback2(item) && callback2(value22);
        value22 = item;
        if ("message" === item.kind)
          return callback(item) ? callback3(item, callback2Result) : null;
        let index = item.index;
        if (
          (item.parts.at(-1)?.index ?? index) < visibleRange.start ||
          index > visibleRange.end
        )
          return null;
        let expanded = expandAllActivityGroups || !!record[item.id],
          value2 = item.parts[0],
          isMissing = !value2 || !!value2.streaming;
        return (
          <React.Fragment key={item.id}>
            <div
              data-activity-message-uuids={item.parts
                .map((part) => part.message.uuid)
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
                {showAvatar && !callback2Result && renderAvatar ? (
                  <div
                    data-element-id="chat-avatar-container"
                    className="absolute top-2 start-2"
                  >
                    {renderAvatar(isMissing ? void 0 : value2.message)}
                  </div>
                ) : null}
                <GroupExpandedView
                  group={item}
                  showThinkingBlock={showThinkingBlock}
                  expanded={expanded}
                  onToggle={() =>
                    setRecord((previousRecord) => ({
                      ...previousRecord,
                      [item.id]: !(
                        expandAllActivityGroups || previousRecord[item.id]
                      ),
                    }))
                  }
                  lookupPluginByCallParam={lookupPluginByCallParam}
                />
              </div>
            </div>
            {item.parts.map((part) => {
              if (
                (!showThinkingBlock && "thinking" === part.renderOnly) ||
                !callback(part)
              )
                return null;
              let { message } = part,
                matches =
                  ("tool" === message.role ||
                    "function" === message.role ||
                    "tool-response" === message.type) &&
                  message.pluginResponse?.type !== "respond_to_ai";
              return expanded || matches ? callback3(part, !0) : null;
            })}
          </React.Fragment>
        );
      })}
    </ReactJsxRuntime.Fragment>
  );
}
