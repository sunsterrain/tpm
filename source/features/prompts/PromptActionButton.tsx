import type { IconComponent } from "../../shared/types";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { tooltip } from "../../shared/ui/tooltip.ts";
import type { MouseEventHandler } from "react";

interface PromptActionButtonProps {
  elementId: string;
  onClick: MouseEventHandler<HTMLButtonElement>;
  tooltipContent: string;
  icon: IconComponent;
  iconClassName?: string;
}

/** Icon button on a prompt card. */
export function PromptActionButton({
  elementId,
  onClick,
  tooltipContent,
  icon: Icon,
  iconClassName,
}: PromptActionButtonProps) {
  return (
    <button
      data-element-id={elementId}
      onClick={onClick}
      {...tooltip(tooltipContent)}
      className="text-gray-400 hover:text-black relative group/button font-medium flex items-center justify-center gap-1 text-sm p-1.5 focus-visible:outline-blue-500 focus-visible:outline-offset-2"
      aria-label={tooltipContent}
    >
      <Icon
        className={joinClassNames(
          iconClassName,
          "h-[18px] w-[18px] shrink-0 dark:group-hover/button:text-white transition-all",
        )}
      />
    </button>
  );
}
