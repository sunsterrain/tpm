import { SplitRow } from "../SplitRow.jsx";

export function RangeEndLabels({ start, end }) {
  return (
    <SplitRow tone="captionGray" textSize="xs">
      <div>{start}</div>
      <div>{end}</div>
    </SplitRow>
  );
}
