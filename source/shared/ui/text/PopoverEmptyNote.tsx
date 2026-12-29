import { Paragraph } from "../Paragraph.tsx";
import type { TextProps } from "../Text.tsx";

export function PopoverEmptyNote(props: TextProps) {
  return <Paragraph px="2" py="6" layout="center" scale="sm" italic tone="soft" {...props} />;
}
