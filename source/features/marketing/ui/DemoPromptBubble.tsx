import { Text } from "../../../shared/ui/Text.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function DemoPromptBubble(props: TextProps) {
  return (
    <Text
      flex
      leading="none"
      weight="medium"
      px="2.5"
      py="1.5"
      extraClassName="bg-blue-600 text-white"
      rounded="full"
      scale="xs"
      {...props}
    />
  );
}
