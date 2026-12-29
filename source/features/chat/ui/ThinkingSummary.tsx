import { SummaryLine } from "../../../shared/ui/SummaryLine.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function ThinkingSummary(props: TextProps) {
  return (
    <SummaryLine layout="inlineRow" tone="captionGray" gap="1" italic cursor="pointer" {...props} />
  );
}
