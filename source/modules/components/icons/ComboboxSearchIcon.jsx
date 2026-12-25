import { SearchIcon } from "../../icons/ClockSearchAndUtilityIcons.jsx";

export function ComboboxSearchIcon(props) {
  return (
    <SearchIcon
      className="dark:text-slate-400 text-slate-600 absolute self-center start-2 h-5 w-5 shrink-0"
      {...props}
    />
  );
}
