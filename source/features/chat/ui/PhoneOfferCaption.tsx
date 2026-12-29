import { Text } from "../../../shared/ui/Text.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function PhoneOfferCaption(props: TextProps) {
  return (
    <Text
      tone="whiteStrong"
      scale="tiny"
      weight="semibold"
      mt="0.5"
      from="onlyPhone"
      uppercase
      {...props}
    />
  );
}
