import { Trans } from "@lingui/react";
import { CenteredRow } from "../../../shared/ui/CenteredRow.tsx";
import { DoubleChevronUpIcon, DoubleChevronDownIcon } from "../../../shared/icons/libraryIcons.ts";
import type { MouseEventHandler } from "react";

interface LoadMoreMessagesButtonProps {
  direction: "previous" | "next";
  count: number;
  contentWidth: string | number;
  onClick: MouseEventHandler<HTMLButtonElement>;
}

/** Loads the messages above ("previous") or below ("next") the ones on screen. */
export function LoadMoreMessagesButton({
  direction,
  count,
  contentWidth,
  onClick,
}: LoadMoreMessagesButtonProps) {
  const Icon = direction === "previous" ? DoubleChevronUpIcon : DoubleChevronDownIcon;
  return (
    <CenteredRow
      mx="auto"
      style={{
        maxWidth: contentWidth,
      }}
    >
      <button
        data-element-id={`chat-show-${direction}-messages-button`}
        className="antialiased text-center text-sm font-semibold leading-5 flex items-center gap-2 px-4 py-2 rounded-lg dark:hover:bg-white/20 dark:active:bg-white/25 dark:disabled:text-neutral-500 hover:bg-slate-900/20 active:bg-slate-900/25 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500 text-slate-900 dark:text-white"
        onClick={onClick}
      >
        <Icon size={18} />
        <span>
          <Trans
            id="71j7aG"
            /* Load more ({count}) */ values={{
              count,
            }}
          />
        </span>
      </button>
    </CenteredRow>
  );
}
