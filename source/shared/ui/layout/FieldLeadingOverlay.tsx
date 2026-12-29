import { Box } from "../Box.tsx";
import type { StackProps } from "../Stack.tsx";

export function FieldLeadingOverlay(props: StackProps) {
  return (
    <Box
      insetTo="middle"
      position="absolute"
      clickThrough
      ps="0.5"
      edge="start2"
      className="transform"
      {...props}
    />
  );
}
