import { ResponsiveGrid } from "../../../shared/ui/ResponsiveGrid.tsx";
import type { ComponentProps } from "react";

export function HeaderFieldGrid(props: ComponentProps<typeof ResponsiveGrid>) {
  return (
    <ResponsiveGrid columns="[120px_1fr]" gap={2} className="col-span-2 sm:col-span-1" {...props} />
  );
}
