// A bold label over text that keeps its line breaks.
import { FieldLabel } from "../ui/FieldLabel.jsx";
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
