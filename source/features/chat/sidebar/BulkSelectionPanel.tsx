import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function BulkSelectionPanel(props: Omit<StackProps, "style"> & { style?: { maxWidth: string | number; } }) {
  return <Stack fullWidth mx="auto" pt="2.5" transition="all" noPrint {...props} />;
}
