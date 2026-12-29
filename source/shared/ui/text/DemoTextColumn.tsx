import { Text } from "../Text.tsx";
import type { TextProps } from "../Text.tsx";

export function DemoTextColumn(props: TextProps) {
  return <Text flex column gap="2" fullWidth {...props} />;
}
