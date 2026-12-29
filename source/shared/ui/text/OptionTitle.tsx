import { Text } from "../Text.tsx";
import type { TextProps } from "../Text.tsx";

export function OptionTitle(props: TextProps) {
  return <Text tone="strong" truncate block antialiased scale="base" {...props} />;
}
