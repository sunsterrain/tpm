import { ResponsiveGrid } from "../../../shared/ui/ResponsiveGrid.tsx";
import type { ComponentProps } from "react";

export function TwoColumnSetting(props: ComponentProps<typeof ResponsiveGrid>) {
  return <ResponsiveGrid columns={2} gap={2} align="center" justify="start" {...props} />;
}
