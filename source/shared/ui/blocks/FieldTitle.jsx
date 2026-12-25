import { MutedCaptionBlock } from "../common/MutedCaptionBlock.jsx";
import { BlockFieldLabel } from "../fields/BlockFieldLabel.jsx";

export function FieldTitle({ label, children }) {
  return (
    <div>
      <BlockFieldLabel>{label}</BlockFieldLabel>
      <MutedCaptionBlock>{children}</MutedCaptionBlock>
    </div>
  );
}
