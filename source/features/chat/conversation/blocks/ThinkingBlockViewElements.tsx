import { Box } from "../../../../shared/ui/Box.tsx";
import { Button } from "../../../../shared/ui/Button.tsx";
import { Text } from "../../../../shared/ui/Text.tsx";
import type { ButtonProps } from "../../../../shared/ui/Button.tsx";
import type { StackProps } from "../../../../shared/ui/Stack.tsx";
import type { TextProps } from "../../../../shared/ui/Text.tsx";

export function ThinkingText(props: StackProps) {
  return <Box tone="body" position="relative" ps="4" italic sideLine="startThick" {...props} />;
}

export function ThinkingBlockCollapseButton(props: ButtonProps) {
  return (
    <Button
      cursor="pointer"
      position="absolute"
      edges="row"
      className="group/thinking-border -start-2.5 w-4"
      {...props}
    />
  );
}

export function ThinkingSideLine(props: TextProps) {
  return (
    <Text
      position="absolute"
      edges="row"
      transition="colors"
      className="start-2 w-0.5 group-hover/thinking-border:bg-gray-400 dark:group-hover/thinking-border:bg-gray-500"
      {...props}
    />
  );
}
