import { Stack } from "../../../shared/ui/Stack.jsx";

export function SidebarChatItemFrame(props) {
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
