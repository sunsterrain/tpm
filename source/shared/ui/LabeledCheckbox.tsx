import type { ChangeEventHandler, ComponentProps, ReactNode } from "react";

function CheckboxToggleInput(props: ComponentProps<"input">) {
  return (
    <input
      className="w-6 h-6 bg-slate-100 rounded-lg border border-slate-400 appearance-none focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50"
      {...props}
    />
  );
}

type LabeledCheckboxProps = Omit<
  ComponentProps<"input">,
  | "checked"
  | "onChange"
  | "label"
  | "description"
  | "disabled"
  | "labelClassName"
  | "containerClassName"
  | "data-element-id"
  | "data-element-key"
> & {
  checked: boolean;
  onChange: ChangeEventHandler<HTMLInputElement, HTMLInputElement>;
  label?: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
  labelClassName?: string;
  containerClassName?: string;
  "data-element-id": string;
  "data-element-key"?: string;
};

export function LabeledCheckbox({
  checked,
  onChange,
  label,
  description,
  disabled,
  labelClassName,
  containerClassName,
  "data-element-id": elementID,
  "data-element-key": elementKey,
  ...rest
}: LabeledCheckboxProps) {
  return (
    <label
      data-element-id={elementID}
      data-element-key={elementKey}
      className={`flex items-center gap-x-2 ${containerClassName ?? ""}`}
    >
      <CheckboxToggleInput
        data-element-id={checked ? "checkbox-checked" : "checkbox-unchecked"}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={onChange}
        {...rest}
      />
      {label ? (
        <span
          className={`text-slate-900 dark:text-white font-semibold ${description ? "flex flex-col" : ""} ${description ? "gap-0.5" : ""} ${labelClassName ?? ""}`}
        >
          {label}
          {description ? (
            <span className="text-slate-600 dark:text-slate-400 text-sm font-normal">
              {description}
            </span>
          ) : null}
        </span>
      ) : null}
    </label>
  );
}
