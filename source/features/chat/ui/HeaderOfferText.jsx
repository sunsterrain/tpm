import { Text } from "../../../shared/ui/Text.jsx";

export function HeaderOfferText(props) {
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
