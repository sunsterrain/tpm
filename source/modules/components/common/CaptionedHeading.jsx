// A medium-weight heading over a small grey caption.
import { GrayCaptionBlock } from "./GrayCaptionBlock.jsx";
import { Stack } from "../ui/Stack.jsx";
export function CaptionedHeading({
  "data-element-id": elementId,
  title,
  caption,
}) {
  return (
    <div>
      <Stack data-element-id={elementId} weight="medium">
        {title}
      </Stack>
      <GrayCaptionBlock>{caption}</GrayCaptionBlock>
    </div>
  );
}
