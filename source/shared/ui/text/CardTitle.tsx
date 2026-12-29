import { Text } from "../Text.tsx";
import type { TextProps } from "../Text.tsx";

export function CardTitle(props: TextProps) {
  return <Text truncate scale="sm" weight="medium" leading="5" {...props} />;
}
