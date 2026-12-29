import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

export function DefaultPrimaryModelText(props: TextProps) {
  return (
    <Paragraph
      tone="strong"
      scale="sm"
      weight="semibold"
      layout="row"
      gap="2"
      antialiased
      leading="5"
      {...props}
    />
  );
}
