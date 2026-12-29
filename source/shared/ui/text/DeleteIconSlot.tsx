import { Text } from "../Text.tsx";
import type { TextProps } from "../Text.tsx";

export function DeleteIconSlot(props: TextProps) {
  return (
    <Text
      tone="grayFaint"
      block
      padding="1.5"
      pull="1.5"
      className="hover:text-red-500 dark:hover:text-red-500"
      {...props}
    />
  );
}
