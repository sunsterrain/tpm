import { joinClassNames } from "../utils/joinClassNames.js";
import { Text } from "./Text.jsx";
import { Label } from "./Label.jsx";
import { CheckboxToggleInput } from "./CheckboxToggleInput.jsx";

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
}) {
  return (
    <Label
      data-element-id={elementID}
      data-element-key={elementKey}
      layout="row"
      align="center"
      gapX="2"
      className={joinClassNames(containerClassName)}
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
          className={joinClassNames(labelClassName)}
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
