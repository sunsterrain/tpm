import { Text } from "../Text.tsx";
import type { TextProps } from "../Text.tsx";

export function ToggleKnob(props: TextProps) {
  return <Text rounded="full" inlineBlock transition="all" clickThrough {...props} />;
}
