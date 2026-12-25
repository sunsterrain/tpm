import { Text } from "../ui/Text.jsx";

export function RoundIconSlot(props) {
  return (
    <Text layout="row" box="8" rounded="full" justify="center" {...props} />
  );
}
