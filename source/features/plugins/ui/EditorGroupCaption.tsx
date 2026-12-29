import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function EditorGroupCaption(props: TextProps) {
  return <Paragraph px="2" scale="sm" weight="semibold" tone="slateMuted" {...props} />;
}
