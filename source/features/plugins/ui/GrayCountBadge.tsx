import { Text } from "../../../shared/ui/Text.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function GrayCountBadge(props: TextProps) {
  return (
    <Text
      tone="grayInk"
      fill="gray"
      scale="xs"
      weight="medium"
      px="1.5"
      py="0.5"
      rounded="full"
      {...props}
    />
  );
}
