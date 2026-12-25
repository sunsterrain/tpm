import { Column } from "../ui/Column.jsx";

export function DemoPanelColumn(props) {
  return (
    <Column
      fullWidth
      fullHeight
      padding="6"
      gap="3"
      justify="center"
      {...props}
    />
  );
}
