import "react/jsx-runtime";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
let PrefixedSelectApi;
export function PrefixedSelect({
  id: id,
  value,
  onChange,
  disabled,
  prefix,
  options = [],
  className = "",
  containerClassName = "",
  ...rest
}) {
  let text = prefix ? `${prefix}: ` : "";
  return text ? (
    <label
      className={joinClassNames(
        "relative inline-flex w-full min-w-0 grow items-center overflow-hidden bg-slate-100 dark:bg-white/10 rounded-xl h-11 focus-within:ring-2 focus-within:ring-blue-600",
        containerClassName,
      )}
    >
      <Text
        noShrink
        className="ps-4"
        scale="base"
        tone="soft"
        nowrap
        extraClassName="pointer-events-none"
      >
        {text}
      </Text>
      <select
        className={joinClassNames(
          "bg-transparent text-slate-900 dark:text-white text-base border-none rounded-xl h-full w-0 min-w-0 flex-1 truncate appearance-none ps-1 pe-8 focus:outline-none focus:ring-0",
          className,
        )}
        id={id}
        value={value}
        onChange={onChange}
        disabled={disabled}
        {...rest}
      >
        {options.map((option2, index) => (
          <option value={option2.value} key={option2.value + "-" + index}>
            {option2.label}
          </option>
        ))}
      </select>
    </label>
  ) : (
    <Stack
      fullWidth
      minZero
      position="relative"
      className={joinClassNames("grow", containerClassName)}
    >
      <select
        className={joinClassNames(
          "bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 text-base dark:placeholder:text-slate-400 focus:ring-blue-600 focus:ring-2 border-none rounded-xl h-11 w-full min-w-0 truncate appearance-none px-4 pe-8",
          className,
        )}
        id={id}
        value={value}
        onChange={onChange}
        disabled={disabled}
        {...rest}
      >
        {options.map((option2, index) => (
          <option value={option2.value} key={option2.value + "-" + index}>
            {option2.label}
          </option>
        ))}
      </select>
    </Stack>
  );
}
PrefixedSelectApi = {
  f: PrefixedSelect,
};
export { PrefixedSelectApi };
