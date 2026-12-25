import { Stack } from "../../../shared/ui/Stack.jsx";

export function MemoryExplanationCard(props) {
  return (
    <Stack
      rounded="2xl"
      fill="slateFaint"
      padding="4"
      textSize="base"
      extraClassName="dark:bg-white/5"
      paddingAt600="5"
      {...props}
    />
  );
}
