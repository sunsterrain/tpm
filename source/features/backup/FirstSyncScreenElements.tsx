import { Box } from "../../shared/ui/Box.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function FirstSyncBackdrop(props: StackProps) {
  return <Box position="fixed" fill="white" edges="all" {...props} />;
}

export function SignedInAsCard(props: StackProps) {
  return (
    <Box
      tone="grayMuted"
      textSize="xs"
      textAlign="center"
      mt="8"
      pt="4"
      borderTop
      line="grayFaint"
      className="dark:border-gray-800"
      {...props}
    />
  );
}
