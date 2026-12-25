import { Column } from "../ui/Column.jsx";

export function SecuritySettingRow(props) {
  return (
    <Column
      gap="1"
      responsiveRow
      alignSm="center"
      justifySm="between"
      gapSm="4"
      {...props}
    />
  );
}
