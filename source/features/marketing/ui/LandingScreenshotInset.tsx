import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function LandingScreenshotInset(props: StackProps) {
  return <Stack position="relative" fullWidth fullHeight padding="2" {...props} />;
}
