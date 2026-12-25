import { Column } from "../ui/Column.jsx";

export function ResponsiveFormRow(props) {
  return (
    <Column responsiveRow align="stretch" alignSm="end" gap="3" {...props} />
  );
}
