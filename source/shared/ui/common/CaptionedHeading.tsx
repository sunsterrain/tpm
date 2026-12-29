import { Text } from "../Text.tsx";
import { Stack } from "../Stack.tsx";
import type { ReactNode } from "react";

interface CaptionedHeadingProps {
  "data-element-id": string;
  title: ReactNode;
  caption: ReactNode;
}

export function CaptionedHeading({
  "data-element-id": elementId,
  title,
  caption,
}: CaptionedHeadingProps) {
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
