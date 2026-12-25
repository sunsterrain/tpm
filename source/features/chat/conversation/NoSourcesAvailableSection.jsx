import { Stack } from "../../../shared/ui/Stack.jsx";

export function NoSourcesAvailableSection(props) {
  return (
    <Stack
      textSize="sm"
      tone="grayMuted"
      textAlign="center"
      py="8"
      {...props}
    />
  );
}
