import { GrayCaptionBlock } from "./GrayCaptionBlock.jsx";
import { Stack } from "../Stack.jsx";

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
