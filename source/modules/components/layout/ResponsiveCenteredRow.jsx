import { Column } from "../ui/Column.jsx";

export function ResponsiveCenteredRow(props) {
  return (
    <Column responsiveRow align="center" justify="center" gap="2" {...props} />
  );
}
