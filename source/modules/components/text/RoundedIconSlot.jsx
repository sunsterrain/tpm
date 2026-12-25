import { Text } from "../ui/Text.jsx";

export function RoundedIconSlot(props) {
  return (
    <Text
      layout="row"
      box="8"
      noShrink
      rounded="lg"
      justify="center"
      {...props}
    />
  );
}
