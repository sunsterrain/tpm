// The two captions under a range slider.
import { SplitRow } from "../ui/SplitRow.jsx";
export function RangeEndLabels({ start, end }) {
  return (
    <SplitRow className="text-gray-500" textSize="xs">
      <div>{start}</div>
      <div>{end}</div>
    </SplitRow>
  );
}
