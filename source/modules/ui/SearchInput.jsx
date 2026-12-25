import { joinClassNames } from "./joinClassNames.jsx";

import { SearchBarFrame } from "../components/layout/SearchBarFrame.jsx";
import { SearchFieldIcon } from "../components/icons/SearchFieldIcon.jsx";
export function SearchInput({
  containerClassName,
  value: searchText,
  onChange,
  onKeyDown,
  placeholder,
  ...rest
}) {
  return (
    <SearchBarFrame className={joinClassNames(containerClassName)}>
      <SearchFieldIcon aria-hidden="true" />
      <input
        {...rest}
        placeholder={placeholder}
        value={searchText}
        onChange={onChange}
        onKeyDown={onKeyDown}
        className="disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 ps-10 pe-2 focus:ring-blue-600 focus:ring-2 focus:ring-inset grow w-full h-full border-none rounded-xl"
      />
    </SearchBarFrame>
  );
}
