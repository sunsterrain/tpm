import { Text } from "../../../shared/ui/Text.jsx";

export function ResponseIconBadge(props) {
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
