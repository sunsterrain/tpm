import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function TagsEmptyNote(props: TextProps) {
  return <Paragraph py="2" scale="sm" tone="grayMuted" layout="center" {...props} />;
}
