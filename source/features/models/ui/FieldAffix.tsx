import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function FieldAffix(props: StackProps) {
  return (
    <Stack layout="row" align="center" position="absolute" edges="row" clickThrough {...props} />
  );
}
