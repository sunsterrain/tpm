import { Text } from "../Text.tsx";
import type { TextProps } from "../Text.tsx";

export function DeleteConfirmText(props: TextProps) {
  return (
    <Text
      padding="1.5"
      pull="1.5"
      scale="sm"
      weight="medium"
      block
      extraClassName="leading-4"
      {...props}
    />
  );
}
