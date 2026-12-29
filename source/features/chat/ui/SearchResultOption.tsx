import { OptionRow } from "../../../shared/ui/OptionRow.tsx";
import type { OptionRowProps } from "../../../shared/ui/OptionRow.tsx";

export function SearchResultOption(props: OptionRowProps) {
  return (
    <OptionRow
      highlight="popup"
      text="menu"
      padding="menu"
      tone="strong"
      rounded="tenPx"
      gap="2"
      cursor="default"
      transition="colors"
      {...props}
    />
  );
}
