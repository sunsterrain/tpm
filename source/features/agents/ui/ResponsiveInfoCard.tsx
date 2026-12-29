import { Box } from "../../../shared/ui/Box.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function ResponsiveInfoCard(props: StackProps) {
  return (
    <Box
      line="slate"
      padding="4"
      rounded="xl"
      gapAt380="4"
      paddingAt600="5"
      bordered
      className="@[380px]:grid @[380px]:grid-cols-[minmax(0,1fr)_10rem] @[380px]:items-center @[600px]:block"
      {...props}
    />
  );
}
