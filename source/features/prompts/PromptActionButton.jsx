import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { tooltip } from "../../shared/ui/tooltip.js";

/** Icon button on a prompt card. */
export function PromptActionButton({
  elementId,
  onClick,
  tooltipContent,
  icon: Icon,
  iconClassName,
}) {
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
