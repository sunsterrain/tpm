import { JoinClassNames } from "./JoinClassNames.jsx";
import "react/jsx-runtime";
import { SearchIcon } from "../icons/ClockSearchAndUtilityIcons.jsx";
import { Stack } from "../components/ui/Stack.jsx";
export function SearchInput({
  containerClassName,
  value,
  onChange,
  onKeyDown,
  placeholder,
  ...rest
}) {
  return (
    <Stack
      layout="row"
      align="center"
      position="relative"
      rounded="xl"
      antialiased
      className={JoinClassNames("h-11", containerClassName)}
    >
      <SearchIcon
        aria-hidden="true"
        className="h-5 w-5 absolute start-2.5 top-1/2 -translate-y-1/2 text-slate-600 dark:text-slate-400"
      />
      <input
        {...rest}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onKeyDown={onKeyDown}
        className="disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 ps-10 pe-2 focus:ring-blue-600 focus:ring-2 focus:ring-inset grow w-full h-full border-none rounded-xl"
      />
    </Stack>
  );
}
