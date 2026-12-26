import { HighlightableTableRow } from "./SelectableTableRowElements.jsx";

/** A table row that is picked by clicking it and stays tinted while picked. */
export function SelectableTableRow({ selected, ...props }) {
  return <HighlightableTableRow {...props} selected={selected} />;
}
