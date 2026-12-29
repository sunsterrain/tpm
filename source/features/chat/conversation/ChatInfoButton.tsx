import { tooltip } from "../../../shared/ui/tooltip.ts";
import { Button } from "../../../shared/ui/Button.tsx";
import { i18n as CoreI18n } from "@lingui/core";
import { Text } from "../../../shared/ui/Text.tsx";
import { HeaderCountBadge, HeaderInfoBadge } from "./ConversationStartElements.tsx";
import { InfoIcon } from "../../../shared/icons/InfoIcon.tsx";
import { CommentAlertIcon } from "../../../shared/icons/CommentAlertIcon.tsx";
import type { MouseEvent } from "react";

interface ChatInfoButtonProps {
  item: Record<string, any>;
  runAction: (id: string, event: MouseEvent<HTMLButtonElement>) => void;
  isChatInfoOpen: boolean | string;
  showCostEstimation: boolean;
  showEstimatedCost: boolean;
  estimatedCost: any;
  showContextLengthIndicator: boolean;
  contextLengthImage: string;
}

/** Opens the chat info, and shows the cost and context use. */
export function ChatInfoButton({
  item,
  runAction,
  isChatInfoOpen,
  showCostEstimation,
  showEstimatedCost,
  estimatedCost,
  showContextLengthIndicator,
  contextLengthImage,
}: ChatInfoButtonProps) {
  return (
    <Button
      data-element-id="chat-info-button"
      data-element-key={item.id}
      onClick={(event) => runAction(item.id, event)}
      {...(tooltip(
        CoreI18n._({
          id: "B8fJxx" /* About this chat */,
        }),
      ) as any)}
      aria-label={CoreI18n._({
        id: "B8fJxx" /* About this chat */,
      })}
      aria-pressed={isChatInfoOpen}
      variant="menu"
      mutedWhenDisabled
      slateOutline
      rounded="lg"
      layout="inlineCenter"
      gap="2"
      padding="chip"
      noShrink
      position="relative"
      outlineOffset
      h="9"
      w="auto"
      className="aria-pressed:bg-slate-900/10 dark:aria-pressed:bg-white/10"
    >
      {showCostEstimation && showEstimatedCost && estimatedCost?.totalCostUSD > 0 ? (
        <Text
          tone="soft"
          scale="xs"
          weight="normal"
        >{`$${(estimatedCost?.totalCostUSD || 0).toFixed(4).toLocaleString()}`}</Text>
      ) : null}
      {showContextLengthIndicator ? (
        <HeaderCountBadge
          style={{
            backgroundImage: contextLengthImage,
          }}
        >
          <HeaderInfoBadge>
            <InfoIcon size="3" />
          </HeaderInfoBadge>
        </HeaderCountBadge>
      ) : (
        <CommentAlertIcon size="18px" noShrink />
      )}
    </Button>
  );
}
