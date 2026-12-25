import { WrappingRow } from "../../components/ui/WrappingRow.jsx";

export function ComposerToolbar(props) {
  return (
    <WrappingRow
      align="center"
      justify="between"
      gapX="4"
      gapY="1"
      pb="1"
      {...props}
    />
  );
}
