import { Text } from "../../../shared/ui/Text.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function ResponseIconBadge(props: TextProps) {
  return (
    <Text
      layout="row"
      fill="gray"
      box="7"
      rounded="full"
      position="relative"
      justify="center"
      {...props}
    />
  );
}
