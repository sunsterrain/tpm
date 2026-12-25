import { InlineRow } from "../components/ui/InlineRow.jsx";

export function EffortBadgeBars(props) {
  return (
    <InlineRow
      position="absolute"
      column
      className="bottom-0.5 end-0.5"
      {...props}
    />
  );
}
