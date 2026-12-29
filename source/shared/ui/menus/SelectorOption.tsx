import { OptionRow } from "../OptionRow.tsx";
import type { OptionRowProps } from "../OptionRow.tsx";

export function SelectorOption(props: OptionRowProps) {
  return (
    <OptionRow
      tone="strong"
      padding="2"
      cursor="default"
      noSelect
      position="relative"
      className="rounded-xl"
      {...props}
    />
  );
}
