import { Box } from "../Box.tsx";
import type { StackProps } from "../Stack.tsx";

export function WarningConfirmCard(props: StackProps) {
  return (
    <Box
      line="yellow"
      padding="4"
      rounded="xl"
      bordered
      fill="warning"
      className="dark:bg-yellow-900/30"
      {...props}
    />
  );
}
