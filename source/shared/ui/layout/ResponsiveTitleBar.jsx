import { Column } from "../Column.jsx";

export function ResponsiveTitleBar(props) {
  return (
    <Column
      align="start"
      justify="between"
      gap="2"
      fullWidth
      responsiveRow
      {...props}
    />
  );
}
