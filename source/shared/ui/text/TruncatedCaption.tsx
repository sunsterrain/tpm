import { Text } from "../Text.tsx";
import type { TextProps } from "../Text.tsx";

export function TruncatedCaption(props: TextProps) {
  return <Text block truncate scale="xs" tone="soft" {...props} />;
}
