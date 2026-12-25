import { Stack } from "../ui/Stack.jsx";

export function PlanStatusTag(props) {
  return (
    <Stack
      layout="inlineBlock"
      rounded="md"
      textSize="xs"
      px="2"
      py="1"
      tone="white"
      {...props}
    />
  );
}
