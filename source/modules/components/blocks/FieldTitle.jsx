// A field title with a muted caption under it.
import { FieldLabel } from "../ui/FieldLabel.jsx";
import { MutedCaptionBlock } from "../common/MutedCaptionBlock.jsx";
export function FieldTitle({ label, children }) {
  return (
    <div>
      <FieldLabel layout="block" scale="sm" weight="medium" leading="6">
        {label}
      </FieldLabel>
      <MutedCaptionBlock>{children}</MutedCaptionBlock>
    </div>
  );
}
