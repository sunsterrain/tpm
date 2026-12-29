import { joinClassNames } from "../utils/joinClassNames.ts";

import type { ChangeEventHandler, ComponentProps } from "react";

type PrefixedSelectProps = Omit<
  ComponentProps<"select">,
  | "id"
  | "value"
  | "onChange"
  | "disabled"
  | "prefix"
  | "options"
  | "className"
  | "containerClassName"
> & {
  id?: string;
  value: any;
  onChange: ChangeEventHandler<HTMLSelectElement, HTMLSelectElement>;
  disabled?: boolean;
  prefix?: any;
  options?: any[];
  className?: string;
  containerClassName?: string;
};

export function PrefixedSelect({
  id,
  value: selectedValue,
  onChange,
  disabled,
  prefix,
  options = [],
  className = "",
  containerClassName = "",
  ...rest
}: PrefixedSelectProps) {
  const labelPrefix = prefix ? `${prefix}: ` : "";
  const optionElements = options.map((option, index) => (
    <option value={option.value} key={option.value + "-" + index}>
      {option.label}
    </option>
  ));
  return labelPrefix ? (
    <label
      className={`bg-slate-100 dark:bg-white/10 inline-flex items-center w-full min-w-0 relative rounded-xl overflow-hidden h-11 grow ${
        joinClassNames("focus-within:ring-2 focus-within:ring-blue-600", containerClassName) ?? ""
      }`}
    >
      <span className="shrink-0 ps-4 text-base text-slate-500 dark:text-slate-400 whitespace-nowrap pointer-events-none">
        {labelPrefix}
      </span>
      <select
        className={joinClassNames(
          "bg-transparent text-slate-900 dark:text-white text-base border-none rounded-xl h-full w-0 min-w-0 flex-1 truncate appearance-none ps-1 pe-8 focus:outline-none focus:ring-0",
          className,
        )}
        id={id}
        value={selectedValue}
        onChange={onChange}
        disabled={disabled}
        {...rest}
      >
        {optionElements}
      </select>
    </label>
  ) : (
    <div className={`w-full min-w-0 relative grow ${containerClassName ?? ""}`}>
      <select
        className={joinClassNames(
          "bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 text-base dark:placeholder:text-slate-400 focus:ring-blue-600 focus:ring-2 border-none rounded-xl h-11 w-full min-w-0 truncate appearance-none px-4 pe-8",
          className,
        )}
        id={id}
        value={selectedValue}
        onChange={onChange}
        disabled={disabled}
        {...rest}
      >
        {optionElements}
      </select>
    </div>
  );
}
