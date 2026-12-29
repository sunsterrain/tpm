import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function OutlinedPanelSection(props: StackProps) {
  return <Stack rounded="xl" bordered line="slateGlass" padding="2" {...props} />;
}
