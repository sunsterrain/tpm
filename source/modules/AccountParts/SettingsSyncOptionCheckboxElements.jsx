import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";

export function SyncSettingsDetails(props) {
  return (
    <details
      className="group gap-5 bg-slate-50 dark:bg-white/5 flex flex-col rounded-xl"
      {...props}
    />
  );
}

export function SyncOptionGrid(props) {
  return (
    <ResponsiveGrid
      gapX={6}
      gapY={2}
      mx="4"
      pb="4"
      fullWidth
      className="max-w-max xs:max-w-[700px]"
      textAlign="start"
      {...props}
    />
  );
}
