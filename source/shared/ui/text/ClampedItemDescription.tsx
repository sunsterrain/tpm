import { Paragraph } from "../Paragraph.tsx";
import type { TextProps } from "../Text.tsx";

export function ClampedItemDescription(props: TextProps) {
  return <Paragraph scale="xs" tone="body" breakWords lineClamp="2" {...props} />;
}
