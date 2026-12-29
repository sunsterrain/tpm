import { Text } from "../Text.tsx";
import type { TextProps } from "../Text.tsx";

export function RoundIconSlot(props: TextProps) {
  return <Text layout="row" box="8" rounded="full" justify="center" {...props} />;
}
