import { FieldLabel } from "../FieldLabel.jsx";
import { PreLineText } from "../common/PreLineText.jsx";

export function LabeledText({ label, children }) {
  return (
    <div>
      <FieldLabel scale="base" weight="semibold">
        {label}
      </FieldLabel>
      <PreLineText>{children}</PreLineText>
    </div>
  );
}
