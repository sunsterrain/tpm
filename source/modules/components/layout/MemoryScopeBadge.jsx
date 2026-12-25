import { Stack } from "../ui/Stack.jsx";

export function MemoryScopeBadge(props) {
  return (
    <Stack
      mt="0.5"
      noShrink
      rounded="full"
      padding="1.5"
      extraClassName="text-white"
      {...props}
    />
  );
}
