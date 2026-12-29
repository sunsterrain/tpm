import { HighlightableTableRow } from "./SelectableTableRowElements.tsx";
import type { ComponentProps } from "react";

type SelectableTableRowProps = Omit<
  WithDefaults<ComponentProps<typeof HighlightableTableRow>, "selected">,
  "selected"
> & {
  selected: boolean;
};

/** A table row that is picked by clicking it and stays tinted while picked. */
export function SelectableTableRow({ selected, ...props }: SelectableTableRowProps) {
  return <HighlightableTableRow {...props} selected={selected} />;
}
