import { Stack } from "../../../shared/ui/Stack.jsx";

export function SubscriptionStatusTag(props) {
  return (
    <Stack
      caps
      layout="inlineBlock"
      rounded="base"
      textSize="fine"
      weight="semibold"
      px="2"
      py="0.5"
      tone="white"
      {...props}
    />
  );
}
