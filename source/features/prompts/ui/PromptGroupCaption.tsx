import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function PromptGroupCaption(props: TextProps) {
  return (
    <Paragraph
      layout="row"
      gap="2"
      scale="sm"
      cursor="default"
      tone="captionGray"
      weight="semibold"
      {...props}
    />
  );
}
