// The chevron beside a sortable column title: shown on the sorted column, flipped when the order is ascending.
import { ChevronDownIcon } from "../../icons/ChevronDownIcon.jsx";
import { joinClassNames } from "../../ChatUtilitiesParts/helpers/joinClassNames.jsx";
export function SortIndicator({
  className,
  active,
  inactiveClassName,
  ascending,
}) {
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
