import { SearchIcon } from "../../icons/ClockSearchAndUtilityIcons.jsx";

export function SearchFieldIcon(props) {
  return (
    <SearchIcon
      className="h-5 w-5 absolute start-2.5 top-1/2 -translate-y-1/2 text-slate-600 dark:text-slate-400"
      {...props}
    />
  );
}
