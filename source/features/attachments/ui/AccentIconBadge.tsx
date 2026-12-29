import { Box } from "../../../shared/ui/Box.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function AccentIconBadge(props: StackProps) {
  return <Box padding="1.5" rounded="full" tone="white" fill="accent" fitHeight {...props} />;
}
