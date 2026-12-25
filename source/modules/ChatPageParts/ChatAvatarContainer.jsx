import { Fragment, useMemo, useState } from "react";
import "../ChatPage.jsx";
import {
  MessageContent__,
  appendDeltaToDisplayPlan,
} from "../MessageContent.jsx";
import { ActivityGroup } from "./ActivityGroup.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Box } from "../components/ui/Box.jsx";
export function ChatAvatarContainer({
  messages,
  loading,
  deltaMessage,
  renderMessage,
  renderAvatar,
  showAvatar = true,
  showThinkingBlock = false,
  contentWidth,
  activityGroupClassName,
  lookupPluginByCallParam,
  expandAllActivityGroups = false,
  visibleRange = {
    start: -1 / 0,
    end: 1 / 0,
  },
}) {
  const displayPlan = useMemo(
    () =>
      MessageContent__({
        messages,
      }),
    [messages],
  );
  const items = useMemo(
    () =>
      appendDeltaToDisplayPlan({
        displayPlan,
        loading,
        deltaMessage,
      }),
    [displayPlan, loading, deltaMessage],
  );
  const [expandedGroups, setExpandedGroups] = useState({});
  const isInVisibleRange = ({ index }) =>
    index >= visibleRange.start && index <= visibleRange.end;
  const isActivityGroup = (group) =>
    group?.kind === "activity-group" ||
    group?.renderOnly === "content" ||
    group?.message?.type === "tm_multi_responses";
  const renderFragment = (group, callback2Result) => {
    const { index, renderOnly } = group;
    return (
      <Fragment key={`${index}-${renderOnly || "all"}`}>
        {renderMessage({
          ...group,
          suppressAvatar: callback2Result,
        })}
      </Fragment>
    );
  };
  let group = null;
  return (
    <>
      {items.map((group2) => {
        if (
          !showThinkingBlock &&
          group2.kind === "activity-group" &&
          !group2.active &&
          group2.parts.every((part) => part.renderOnly === "thinking")
        )
          return null;
        const callback2Result =
          isActivityGroup(group2) && isActivityGroup(group);
        group = group2;
        if (group2.kind === "message")
          return isInVisibleRange(group2)
            ? renderFragment(group2, callback2Result)
            : null;
        const index = group2.index;
        if (
          (group2.parts.at(-1)?.index ?? index) < visibleRange.start ||
          index > visibleRange.end
        )
          return null;
        const expanded = expandAllActivityGroups || !!expandedGroups[group2.id];
        const error = group2.parts[0];
        const isMissing = !error || !!error.streaming;
        return (
          <Fragment key={group2.id}>
            <div
              data-activity-message-uuids={group2.parts
                .map((part) => part.message.uuid)
                .filter(Boolean)
                .join(" ")}
              className={activityGroupClassName}
            >
              <Stack
                position="relative"
                mx="auto"
                className={`${showAvatar ? "ps-12" : "ps-2"} pe-2`}
                style={{
                  maxWidth: contentWidth,
                }}
              >
                {showAvatar && !callback2Result && renderAvatar ? (
                  <Box
                    data-element-id="chat-avatar-container"
                    position="absolute"
                    edge="top2"
                    className="start-2"
                  >
                    {renderAvatar(isMissing ? undefined : error.message)}
                  </Box>
                ) : null}
                <ActivityGroup
                  group={group2}
                  showThinkingBlock={showThinkingBlock}
                  expanded={expanded}
                  onToggle={() =>
                    setExpandedGroups((previousRecord) => ({
                      ...previousRecord,
                      [group2.id]: !(
                        expandAllActivityGroups || previousRecord[group2.id]
                      ),
                    }))
                  }
                  lookupPluginByCallParam={lookupPluginByCallParam}
                />
              </Stack>
            </div>
            {group2.parts.map((part) => {
              if (
                (!showThinkingBlock && part.renderOnly === "thinking") ||
                !isInVisibleRange(part)
              )
                return null;
              const { message } = part;
              const matches =
                (message.role === "tool" ||
                  message.role === "function" ||
                  message.type === "tool-response") &&
                message.pluginResponse?.type !== "respond_to_ai";
              return expanded || matches ? renderFragment(part, true) : null;
            })}
          </Fragment>
        );
      })}
    </>
  );
}
