import { Text } from "../../../shared/ui/Text.jsx";

export function DemoPromptBubble(props) {
  return (
    <Text
      flex
      leading="none"
      weight="medium"
      px="2.5"
      py="1.5"
      extraClassName="bg-blue-600 text-white"
      rounded="full"
      scale="xs"
      {...props}
    />
  );
}
