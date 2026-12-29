import { Paragraph } from "../Paragraph.tsx";
import type { TextProps } from "../Text.tsx";

export function DetailsEmptyNote(props: TextProps) {
  return <Paragraph scale="sm" italic tone="soft" padding="4" layout="center" {...props} />;
}
