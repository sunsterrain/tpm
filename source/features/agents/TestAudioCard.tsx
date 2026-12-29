import { Box } from "../../shared/ui/Box.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function TestAudioCard(props: StackProps) {
  return (
    <Box
      space="4"
      mt="4"
      ps="4"
      sideLine="startThick"
      className="dark:border-zinc-600"
      {...props}
    />
  );
}
