import { ChevronDownIcon } from "../../../shared/icons/ChevronDownIcon.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";

export function SortIndicator({ className, active, inactiveClassName, ascending }) {
  return (
    <span
      className={joinClassNames(
        className,
        active ? "text-slate-600 dark:text-slate-300" : inactiveClassName,
        ascending ? "-scale-y-100" : "",
      )}
    >
      <ChevronDownIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
    </span>
  );
}
