import { Text } from "../Text.tsx";
import type { TextProps } from "../Text.tsx";

export function GrowingTextColumn(props: TextProps) {
  return <Text minZero grow flex column {...props} />;
}
