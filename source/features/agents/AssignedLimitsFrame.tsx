import { Box } from "../../shared/ui/Box.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function AssignedLimitsFrame(props: StackProps) {
  return (
    <Box
      line="grayStrong"
      padding="4"
      rounded="md"
      bordered
      fill="white"
      className="dark:bg-zinc-700 shadow"
      {...props}
    />
  );
}
