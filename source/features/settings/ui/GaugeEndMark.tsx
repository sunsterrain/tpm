import { Box } from "../../../shared/ui/Box.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function GaugeEndMark(props: StackProps) {
  return (
    <Box
      edges="topStart"
      fullWidth
      position="absolute"
      fill="dot"
      insetTo="bottom"
      className="h-4"
      {...props}
    />
  );
}
