import { Text } from "../ui/Text.jsx";

export function OfferIconBadge(props) {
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
