import { Paragraph } from "../Paragraph.tsx";
import type { TextProps } from "../Text.tsx";

export function StatLabel(props: TextProps) {
  return <Paragraph scale="sm" tone="soft" layout="row" gap="1" {...props} />;
}
