import { tooltip } from "../../../shared/ui/tooltip.ts";
import { Button } from "../../../shared/ui/Button.jsx";
import { i18n as CoreI18n } from "@lingui/core";
import { Text } from "../../../shared/ui/Text.jsx";
import { HeaderCountBadge, HeaderInfoBadge } from "./ConversationStartElements.jsx";
import { InfoIcon } from "../../../shared/icons/InfoIcon.jsx";
import { CommentAlertIcon } from "../../../shared/icons/CommentAlertIcon.jsx";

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
}) {
  return (
    <Button
      data-element-id="chat-info-button"
      data-element-key={item.id}
      onClick={(event) => runAction(item.id, event)}
      {...tooltip(
        CoreI18n._({
          id: "B8fJxx" /* About this chat */,
        }),
      )}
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
            <InfoIcon className="w-3 h-3" />
          </HeaderInfoBadge>
        </HeaderCountBadge>
      ) : (
        <CommentAlertIcon className="w-[18px] h-[18px] shrink-0" />
      )}
    </Button>
  );
}
