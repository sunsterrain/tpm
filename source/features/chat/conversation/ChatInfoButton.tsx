import type { ComponentProps, MouseEvent } from "react";

import { tooltip } from "../../../shared/ui/tooltip.ts";
import { Button } from "../../../shared/ui/Button.tsx";
import { i18n as CoreI18n } from "@lingui/core";

import { InfoIcon } from "../../../shared/icons/InfoIcon.tsx";
import { CommentAlertIcon } from "../../../shared/icons/CommentAlertIcon.tsx";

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
      {...(tooltip(CoreI18n._("About this chat")) as any)}
      aria-label={CoreI18n._("About this chat")}
      aria-pressed={isChatInfoOpen}
      variant="menu"
      className="dark:disabled:text-neutral-500 disabled:text-neutral-400 focus-visible:outline-slate-500 rounded-lg inline-flex items-center justify-center gap-2 px-2 shrink-0 relative focus-visible:outline-offset-2 h-9 w-auto aria-pressed:bg-slate-900/10 dark:aria-pressed:bg-white/10"
    >
      {showCostEstimation && showEstimatedCost && estimatedCost?.totalCostUSD > 0 ? (
        <span className="text-slate-500 dark:text-slate-400 text-xs font-normal">{`$${(estimatedCost?.totalCostUSD || 0).toFixed(4).toLocaleString()}`}</span>
      ) : null}
      {showContextLengthIndicator ? (
        <HeaderCountBadge
          style={{
            backgroundImage: contextLengthImage,
          }}
        >
          <span className="flex items-center rounded-full bg-white justify-center w-3.5 h-3.5 dark:bg-slate-900">
            <InfoIcon className="w-3 h-3" />
          </span>
        </HeaderCountBadge>
      ) : (
        <CommentAlertIcon className="w-[18px] h-[18px] shrink-0" />
      )}
    </Button>
  );
}

function HeaderCountBadge(props: ComponentProps<"span">) {
  return (
    <span
      className="inline-flex items-center justify-center h-5 w-5 text-xs font-semibold rounded-full relative transition-all aspect-square group bg-slate-400 dark:bg-slate-500"
      {...props}
    />
  );
}
