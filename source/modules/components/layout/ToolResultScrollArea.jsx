import { Stack } from "../ui/Stack.jsx";

export function ToolResultScrollArea(props) {
  return (
    <Stack
      padding="4"
      space="3"
      className="max-h-80"
      overflow="auto"
      {...props}
    />
  );
}
