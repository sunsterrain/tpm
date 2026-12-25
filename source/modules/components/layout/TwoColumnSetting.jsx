import { ResponsiveGrid } from "../ui/ResponsiveGrid.jsx";

export function TwoColumnSetting(props) {
  return (
    <ResponsiveGrid
      columns={2}
      gap={2}
      align="center"
      justify="start"
      {...props}
    />
  );
}
