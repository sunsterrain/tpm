import { Fragment, useMemo, useState } from "react";
import { appendDeltaToDisplayPlan, buildDisplayPlan } from "./MessageContent.tsx";
import { ActivityGroup } from "./ActivityGroup.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Box } from "../../../shared/ui/Box.tsx";
import type { ContentPart, Message } from "../../../shared/types";

interface ChatAvatarContainerProps {
  messages: Message[] | undefined;
  loading?: boolean;
  deltaMessage?: Message;
  renderMessage: any;
  renderAvatar:
    | ((avatarCharacter: boolean | { model: string | null | undefined }, iconUrl?: boolean) => any)
    | null;
  showAvatar?: boolean;
  showThinkingBlock?: boolean;
  contentWidth?: string | number;
  activityGroupClassName?: string;
  lookupPluginByCallParam: (call: { function: { name: string; arguments: string } }) => void;
  expandAllActivityGroups?: boolean;
  visibleRange?: { start: number; end: number };
}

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
}: ChatAvatarContainerProps) {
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
  const [expandedGroups, setExpandedGroups] = useState<Record<string, any>>({});
  const isInVisibleRange = ({ index }: { index?: number }) =>
    index! >= visibleRange.start && index! <= visibleRange.end;
  const isActivityGroup = (group: any) =>
    group?.kind === "activity-group" ||
    group?.renderOnly === "content" ||
    group?.message?.type === "tm_multi_responses";
  const renderFragment = (group: ContentPart, areBothActivityGroups: boolean) => {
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
  let group: any = null;
  return (
    <>
      {items.map((itemGroup: any) => {
        if (
          !showThinkingBlock &&
          itemGroup.kind === "activity-group" &&
          !itemGroup.active &&
          itemGroup.parts.every((part: ContentPart) => part.renderOnly === "thinking")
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
                .map((part: ContentPart) => part.message.uuid)
                .filter(Boolean)
                .join(" ")}
              className={activityGroupClassName}
            >
              <Stack
                position="relative"
                mx="auto"
                pe="2"
                ps={showAvatar ? "12" : "2"}
                style={{
                  maxWidth: contentWidth,
                }}
              >
                {showAvatar && !areBothActivityGroups && renderAvatar ? (
                  <Box
                    data-element-id="chat-avatar-container"
                    position="absolute"
                    edge="top2"
                    start="2"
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
            {itemGroup.parts.map((part: any) => {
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
