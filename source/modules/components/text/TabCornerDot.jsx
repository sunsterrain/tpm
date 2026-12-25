import { Text } from "../ui/Text.jsx";

export function TabCornerDot(props) {
  return (
    <Text
      box="2"
      rounded="full"
      position="absolute"
      edges="end"
      className="top-4"
      {...props}
    />
  );
}
