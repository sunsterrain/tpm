import { Text } from "../../../shared/ui/Text.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function DemoMessageBubble(props: TextProps) {
  return (
    <Text
      padding="3"
      fullWidth
      flex
      alignItems="start"
      gap="2"
      grow
      extraClassName="flex-grow h-full bg-slate-900/5 rounded-xl"
      {...props}
    />
  );
}
