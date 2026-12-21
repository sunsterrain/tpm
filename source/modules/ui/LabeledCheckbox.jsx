import { JoinClassNames } from "./JoinClassNames.jsx";
import "react/jsx-runtime";
import { Text } from "../components/ui/Text.jsx";
export function LabeledCheckbox({
  checked,
  onChange,
  label: label2,
  description,
  disabled,
  labelClassName,
  containerClassName,
  "data-element-id": value,
  "data-element-key": value2,
  ...rest
}) {
  return (
    <label
      data-element-id={value}
      data-element-key={value2}
      className={JoinClassNames(
        "flex items-center gap-x-2",
        containerClassName,
      )}
    >
      <input
        data-element-id={checked ? "checkbox-checked" : "checkbox-unchecked"}
        type="checkbox"
        checked={checked}
        className="w-6 h-6 bg-slate-100 rounded-lg border border-slate-400 appearance-none focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50"
        disabled={disabled}
        onChange={onChange}
        {...rest}
      />
      {label2 ? (
        <span
          className={JoinClassNames(
            labelClassName,
            "font-semibold text-slate-900 dark:text-white",
            description ? "flex flex-col gap-0.5" : "",
          )}
        >
          {label2}
          {description ? (
            <Text as="span" tone="body" scale="sm" className="font-normal">
              {description}
            </Text>
          ) : null}
        </span>
      ) : null}
    </label>
  );
}
