// The two captions under a range slider.
import { SplitRow } from "../ui/SplitRow.jsx";
export function RangeEndLabels({ start, end }) {
  return (
    <SplitRow tone="captionGray" textSize="xs">
      <div>{start}</div>
      <div>{end}</div>
    </SplitRow>
  );
}
