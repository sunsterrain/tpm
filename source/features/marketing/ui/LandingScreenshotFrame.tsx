import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function LandingScreenshotFrame(props: StackProps) {
  return (
    <Stack
      layer="10"
      position="relative"
      extraClassName="aspect-[1420/1080]"
      fullWidth
      padding="2"
      {...props}
    />
  );
}
