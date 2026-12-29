import type { IconComponent } from "../../shared/types";
import type { MouseEventHandler } from "react";

interface AgentActionButtonProps {
  disabled?: boolean;
  onClick: MouseEventHandler<HTMLButtonElement>;
  disabledContent?: string;
  tooltipContent: string;
  icon: IconComponent;
}

/** One icon button in the action row of an agent card. */
export function AgentActionButton({
  disabled,
  onClick,
  disabledContent,
  tooltipContent,
  icon: Icon,
}: AgentActionButtonProps) {
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      data-tooltip-content={disabled ? disabledContent : tooltipContent}
      {...(tooltipContent && {
        "data-tooltip-id": "global",
      })}
      className="relative group font-medium flex items-center justify-center gap-1 text-sm p-1.5 focus-visible:outline-blue-500 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:text-gray-200 dark:disabled:text-gray-600 disabled:select-none"
      aria-label={tooltipContent}
    >
      <Icon className="h-[18px] w-[18px] shrink-0 text-gray-400 group-hover:text-black dark:group-hover:text-white transition-all group-disabled:text-gray-200 dark:group-disabled:text-gray-600 group-disabled:select-none" />
      <span className="text-gray-600 dark:text-gray-200 transition-all group-hover:text-black dark:group-hover:text-white" />
    </button>
  );
}
