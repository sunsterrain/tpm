import { OptionRow } from "../../../shared/ui/OptionRow.jsx";

export function SearchResultOption(props) {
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
