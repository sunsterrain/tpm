import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function SidebarChatItemFrame(props: StackProps) {
  return (
    <Stack
      layout="inline"
      align="start"
      justify="start"
      fullWidth
      position="relative"
      textSize="sm"
      weight="medium"
      gapX="2"
      group
      transition="colors"
      unselectable
      className="min-h-full"
      {...props}
    />
  );
}
