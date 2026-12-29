import { joinClassNames } from "../utils/joinClassNames.ts";
import { Text } from "./Text.tsx";
import { Label } from "./Label.tsx";
import { Stack } from "./Stack.tsx";
import type { StackProps } from "./Stack.tsx";
import type { ChangeEventHandler, ComponentProps } from "react";

function SelectSection(props: StackProps) {
  return <Stack fullWidth minZero position="relative" growToFill {...props} />;
}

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
    <Label
      fill="slate"
      layout="inline"
      align="center"
      fullWidth
      minZero
      position="relative"
      rounded="xl"
      overflow="hidden"
      h="11"
      growToFill
      className={joinClassNames(
        "focus-within:ring-2 focus-within:ring-blue-600",
        containerClassName,
      )}
    >
      <Text noShrink ps="4" scale="base" tone="soft" nowrap extraClassName="pointer-events-none">
        {labelPrefix}
      </Text>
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
    </Label>
  ) : (
    <SelectSection className={containerClassName}>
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
    </SelectSection>
  );
}
