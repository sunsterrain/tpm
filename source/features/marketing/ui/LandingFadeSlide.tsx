import { Box } from "../../../shared/ui/Box.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function LandingFadeSlide(props: StackProps) {
  return (
    <Box
      position="absolute"
      rounded="2xl"
      mx="auto"
      overflow="hidden"
      fill="slatePlain"
      edges="all"
      transition="opacity"
      duration="300"
      className="aspect-[1420/1080]"
      {...props}
    />
  );
}
