import { Text } from "../../../shared/ui/Text.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function HeaderOfferText(props: TextProps) {
  return (
    <Text
      layout="column"
      position="relative"
      leading="none"
      align="start"
      justify="center"
      alignItems="start"
      {...props}
    />
  );
}
