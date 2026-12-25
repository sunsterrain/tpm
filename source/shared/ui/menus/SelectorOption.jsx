import { OptionRow } from "../OptionRow.jsx";

export function SelectorOption(props) {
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
