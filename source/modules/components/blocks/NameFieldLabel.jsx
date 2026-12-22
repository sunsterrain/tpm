// The label of a dialog's name field, with an optional control beside the text.
import { FieldLabel } from "../ui/FieldLabel.jsx";
export function NameFieldLabel({
  "data-element-id": elementId,
  label,
  children,
}) {
  return (
    <FieldLabel
      data-element-id={elementId}
      htmlFor="name"
      tone="strong"
      scale="base"
      weight="semibold"
      layout="rowStart"
      gap="2"
      leading="normal"
    >
      <span>{label}</span>
      {children}
    </FieldLabel>
  );
}
