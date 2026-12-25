import { SummaryLine } from "../ui/SummaryLine.jsx";

export function ThinkingSummary(props) {
  return (
    <SummaryLine
      layout="inlineRow"
      tone="captionGray"
      gap="1"
      italic
      cursor="pointer"
      {...props}
    />
  );
}
