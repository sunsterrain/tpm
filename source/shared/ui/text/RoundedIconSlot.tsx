import { Text } from "../Text.tsx";
import type { TextProps } from "../Text.tsx";

export function RoundedIconSlot(props: TextProps) {
  return <Text layout="row" box="8" noShrink rounded="lg" justify="center" {...props} />;
}
