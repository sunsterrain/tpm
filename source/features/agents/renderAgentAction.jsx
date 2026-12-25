import { LibraryActionLabel } from "./AgentLibraryElements.jsx";

/** One icon button in the action row of an agent card. */
export function renderAgentAction({
  disabled,
  onClick,
  disabledContent,
  tooltipContent,
  icon: Icon,
  text,
}) {
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      data-tooltip-content={disabled ? disabledContent : tooltipContent}
      {...(tooltipContent && {
        "data-tooltip-id": "global",
      })}
      className="relative group font-medium flex items-center justify-center gap-1 text-sm p-1.5 focus-visible:outline-blue-500 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:text-gray-200 dark:disabled:text-gray-600 disabled:select-none"
      aria-label={text || tooltipContent}
    >
      <Icon className="h-[18px] w-[18px] shrink-0 text-gray-400 group-hover:text-black dark:group-hover:text-white transition-all group-disabled:text-gray-200 dark:group-disabled:text-gray-600 group-disabled:select-none" />
      <LibraryActionLabel>{text}</LibraryActionLabel>
    </button>
  );
}
