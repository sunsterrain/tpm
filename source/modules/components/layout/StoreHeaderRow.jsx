import { WrappingRow } from "../ui/WrappingRow.jsx";

export function StoreHeaderRow(props) {
  return (
    <WrappingRow
      align="center"
      justify="between"
      gap="2"
      noShrink
      pb="4"
      {...props}
    />
  );
}
