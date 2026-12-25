import { ChevronRightIcon } from "../../../shared/icons/ChevronRightIcon.jsx";

export function SummaryChevron(props) {
  return (
    <ChevronRightIcon
      className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-open:rotate-90 rtl:group-open:-rotate-90"
      {...props}
    />
  );
}
