import { Text } from "../../shared/ui/Text.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

export function ExpiredText(props: TextProps) {
  return <Text ms="2" layout="inlineFlex" extraClassName="items-center" gap="1" {...props} />;
}
