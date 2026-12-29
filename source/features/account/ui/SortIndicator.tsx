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
      <ChevronDownIcon size="3.5" noShrink aria-hidden="true" />
    </span>
  );
}
