import { FieldLabel } from "../../../shared/ui/FieldLabel.jsx";
import { PreLineText } from "./PreLineText.jsx";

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
