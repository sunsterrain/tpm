import { ChevronRightIcon } from "../../../shared/icons/ChevronRightIcon.jsx";

export function SectionChevron(props) {
  return (
    <ChevronRightIcon
      className="w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400 transition-transform group-open:rotate-90 rtl:group-open:-rotate-90"
      {...props}
    />
  );
}
