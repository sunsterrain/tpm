import { ChevronDownIcon } from "../../../shared/icons/ChevronDownIcon.tsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

interface SortIndicatorProps {
  className: string | undefined;
  active?: string | boolean;
  inactiveClassName?: string;
  ascending?: boolean;
}

export function SortIndicator({
  className,
  active,
  inactiveClassName,
  ascending,
}: SortIndicatorProps) {
  return (
    <span
      className={joinClassNames(
        className,
        active ? "text-slate-600 dark:text-slate-300" : inactiveClassName,
        ascending ? "-scale-y-100" : "",
      )}
    >
      <ChevronDownIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
    </span>
  );
}
