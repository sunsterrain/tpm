import { Text } from "../Text.tsx";
import type { TextProps } from "../Text.tsx";

export function SmallIconSlot(props: TextProps) {
  return <Text layout="row" box="4" justify="center" shrinkNone {...props} />;
}
