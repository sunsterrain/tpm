import { ChevronRightIcon } from "../../../shared/icons/ChevronRightIcon.jsx";

export function ExpandedChevron(props) {
  return (
    <ChevronRightIcon
      className="w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400 rotate-90 rtl:-rotate-90"
      {...props}
    />
  );
}
