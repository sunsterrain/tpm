import { Fragment, useMemo, useState } from "react";
import { appendDeltaToDisplayPlan, buildDisplayPlan } from "./MessageContent.jsx";
import { ActivityGroup } from "./ActivityGroup.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Box } from "../../../shared/ui/Box.jsx";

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
    end: Infinity,
  },
}) {
  const displayPlan = useMemo(
    () =>
      buildDisplayPlan({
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
  const isInVisibleRange = ({ index }) => index >= visibleRange.start && index <= visibleRange.end;
  const isActivityGroup = (group) =>
    group?.kind === "activity-group" ||
    group?.renderOnly === "content" ||
    group?.message?.type === "tm_multi_responses";
  const renderFragment = (group, areBothActivityGroups) => {
    const { index, renderOnly } = group;
    return (
      <Fragment key={`${index}-${renderOnly || "all"}`}>
        {renderMessage({
          ...group,
          suppressAvatar: areBothActivityGroups,
        })}
      </Fragment>
    );
  };
  let group = null;
  return (
    <>
      {items.map((itemGroup) => {
        if (
          !showThinkingBlock &&
          itemGroup.kind === "activity-group" &&
          !itemGroup.active &&
          itemGroup.parts.every((part) => part.renderOnly === "thinking")
        )
          return null;
        const areBothActivityGroups = isActivityGroup(itemGroup) && isActivityGroup(group);
        group = itemGroup;
        if (itemGroup.kind === "message")
          return isInVisibleRange(itemGroup)
            ? renderFragment(itemGroup, areBothActivityGroups)
            : null;
        const index = itemGroup.index;
        if (
          (itemGroup.parts.at(-1)?.index ?? index) < visibleRange.start ||
          index > visibleRange.end
        )
          return null;
        const expanded = expandAllActivityGroups || !!expandedGroups[itemGroup.id];
        const error = itemGroup.parts[0];
        const hasNoFinalError = !error || !!error.streaming;
        return (
          <Fragment key={itemGroup.id}>
            <div
              data-activity-message-uuids={itemGroup.parts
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
                {showAvatar && !areBothActivityGroups && renderAvatar ? (
                  <Box
                    data-element-id="chat-avatar-container"
                    position="absolute"
                    edge="top2"
                    className="start-2"
                  >
                    {renderAvatar(hasNoFinalError ? undefined : error.message)}
                  </Box>
                ) : null}
                <ActivityGroup
                  group={itemGroup}
                  showThinkingBlock={showThinkingBlock}
                  expanded={expanded}
                  onToggle={() =>
                    setExpandedGroups((previousRecord) => ({
                      ...previousRecord,
                      [itemGroup.id]: !(expandAllActivityGroups || previousRecord[itemGroup.id]),
                    }))
                  }
                  lookupPluginByCallParam={lookupPluginByCallParam}
                />
              </Stack>
            </div>
            {itemGroup.parts.map((part) => {
              if ((!showThinkingBlock && part.renderOnly === "thinking") || !isInVisibleRange(part))
                return null;
              const { message } = part;
              const isPluginResponse =
                (message.role === "tool" ||
                  message.role === "function" ||
                  message.type === "tool-response") &&
                message.pluginResponse?.type !== "respond_to_ai";
              return expanded || isPluginResponse ? renderFragment(part, true) : null;
            })}
          </Fragment>
        );
      })}
    </>
  );
}
