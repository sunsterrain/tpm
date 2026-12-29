import { Text } from "../Text.tsx";
import type { TextProps } from "../Text.tsx";

export function TruncatedTitle(props: TextProps) {
  return <Text scale="sm" weight="semibold" tone="strong" truncate {...props} />;
}
