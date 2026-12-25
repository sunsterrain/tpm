import { Text } from "../../../shared/ui/Text.jsx";

export function GrayCountBadge(props) {
  return (
    <Text
      tone="grayInk"
      fill="gray"
      scale="xs"
      weight="medium"
      px="1.5"
      py="0.5"
      rounded="full"
      {...props}
    />
  );
}
