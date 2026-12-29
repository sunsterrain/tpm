import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function TinyGroupCaption(props: TextProps) {
  return <Paragraph tone="soft" weight="medium" scale="tiny" tracking="tight" {...props} />;
}
