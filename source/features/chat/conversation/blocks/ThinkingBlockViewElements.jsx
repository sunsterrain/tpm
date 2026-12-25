import { Box } from "../../../../shared/ui/Box.jsx";
import { Button } from "../../../../shared/ui/Button.jsx";
import { Text } from "../../../../shared/ui/Text.jsx";

export function ThinkingText(props) {
  return (
    <Box
      tone="body"
      position="relative"
      ps="4"
      italic
      sideLine="startThick"
      {...props}
    />
  );
}

export function ThinkingBlockCollapseButton(props) {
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

export function ThinkingSideLine(props) {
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
