import { ResponsiveGrid } from "../../components/ui/ResponsiveGrid.jsx";

export function HeaderFieldGrid(props) {
  return (
    <ResponsiveGrid
      columns="[120px_1fr]"
      gap={2}
      className="col-span-2 sm:col-span-1"
      {...props}
    />
  );
}
