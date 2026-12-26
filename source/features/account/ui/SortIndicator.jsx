import { ChevronDownIcon } from "../../../shared/icons/ChevronDownIcon.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function SortIndicator({ className, active, inactiveClassName, ascending }) {
  return (
    <span
      className={joinClassNames(
        className,
        active ? "text-slate-600 dark:text-slate-300" : inactiveClassName,
        ascending ? "-scale-y-100" : "",
      )}
    >
      <ChevronDownIcon size="3.5" noShrink aria-hidden="true" />
    </span>
  );
}
