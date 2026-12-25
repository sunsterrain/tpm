import { Text } from "../Text.jsx";
import { Stack } from "../Stack.jsx";

export function CaptionedHeading({ "data-element-id": elementId, title, caption }) {
  return (
    <div>
      <Stack data-element-id={elementId} weight="medium">
        {title}
      </Stack>
      <Text as="div" scale="xs" tone="captionGray">
        {caption}
      </Text>
    </div>
  );
}
