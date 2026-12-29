import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function OutlinedFormGroup(props: StackProps) {
  return <Stack rounded="xl" bordered line="slateGlass" padding="4" space="4" {...props} />;
}
