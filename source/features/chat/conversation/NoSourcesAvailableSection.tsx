import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function NoSourcesAvailableSection(props: StackProps) {
  return <Stack textSize="sm" tone="grayMuted" textAlign="center" py="8" {...props} />;
}
