import { Text } from "../Text.tsx";
import type { TextProps } from "../Text.tsx";

export function OfferIconBadge(props: TextProps) {
  return (
    <Text
      layout="row"
      box="8"
      noShrink
      justify="center"
      className="bg-white/15 ring-1 ring-white/25"
      {...props}
    />
  );
}
