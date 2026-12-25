import { Column } from "../../../shared/ui/Column.jsx";

export function ScrollingListColumn(props) {
  return <Column grow overflow="yAuto" minHeightZero scrollbar gap="4" {...props} />;
}
