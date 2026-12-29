import { Box } from "../../../shared/ui/Box.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function LandingFrostedBackdrop(props: StackProps) {
  return (
    <Box
      fullWidth
      position="absolute"
      fullHeight
      fill="whiteGlassStrong"
      edges="all"
      className="-z-0 aspect-[1420/1080]"
      {...props}
    />
  );
}
