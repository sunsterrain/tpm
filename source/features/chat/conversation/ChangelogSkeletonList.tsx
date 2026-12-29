import { Box } from "../../../shared/ui/Box.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function ChangelogSkeletonList(props: StackProps) {
  return <Box space="0.5" transition="opacity" clickThrough duration="300" {...props} />;
}
