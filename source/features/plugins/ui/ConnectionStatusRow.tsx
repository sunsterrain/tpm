import { SplitRow } from "../../../shared/ui/SplitRow.tsx";
import type { ComponentProps } from "react";

export function ConnectionStatusRow(props: ComponentProps<typeof SplitRow>) {
  return <SplitRow gap="4" fill="mist" padding="4" rounded="xl" {...props} />;
}
