import { SplitRow } from "../../../shared/ui/SplitRow.jsx";

export function PluginMenuRow(props) {
  return (
    <SplitRow
      gap="2"
      fullWidth
      textSize="base"
      px="2"
      py="1.5"
      rounded="tenPx"
      transition="colors"
      {...props}
    />
  );
}
