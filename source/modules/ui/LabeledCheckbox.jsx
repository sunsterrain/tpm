import { joinClassNames } from "./joinClassNames.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Label } from "../components/ui/Label.jsx";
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
      <input
        data-element-id={checked ? "checkbox-checked" : "checkbox-unchecked"}
        type="checkbox"
        checked={checked}
        className="w-6 h-6 bg-slate-100 rounded-lg border border-slate-400 appearance-none focus:outline-none focus:ring-0 focus:ring-offset-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50"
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
