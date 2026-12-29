import { Text } from "../../../shared/ui/Text.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function MemoryTagChip(props: TextProps) {
  return (
    <Text
      scale="xs"
      weight="medium"
      truncate
      rounded="md"
      px="1.5"
      py="0.5"
      tone="bodyLight"
      fill="slate"
      maxWidth="full"
      {...props}
    />
  );
}
