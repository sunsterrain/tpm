import { Text } from "../../../shared/ui/Text.jsx";

export function PhoneOfferCaption(props) {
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
