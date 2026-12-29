import { Box } from "../../../shared/ui/Box.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function ChooseCharacterPrompt(props: StackProps) {
  return <Box fullWidth layer="30" transition="all" duration="300" {...props} />;
}

export function ChooseCharacterText(props: StackProps) {
  return (
    <Box
      padding="4"
      textAlign="center"
      tone="captionGray"
      fill="white"
      className="dark:bg-gray-950"
      {...props}
    />
  );
}
