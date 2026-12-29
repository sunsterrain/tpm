import { Text } from "./Text.tsx";
import { Label } from "./Label.tsx";
import { CheckboxToggleInput } from "./CheckboxToggleInput.tsx";
import type { ChangeEventHandler, ComponentProps, ReactNode } from "react";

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
    <Label
      data-element-id={elementID}
      data-element-key={elementKey}
      layout="row"
      align="center"
      gapX="2"
      className={containerClassName}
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
        <Text
          tone="strong"
          weight="semibold"
          layout={description ? "column" : undefined}
          gap={description ? "0.5" : undefined}
          className={labelClassName}
        >
          {label}
          {description ? (
            <Text tone="body" scale="sm" weight="normal">
              {description}
            </Text>
          ) : null}
        </Text>
      ) : null}
    </Label>
  );
}
