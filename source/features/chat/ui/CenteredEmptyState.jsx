import { Stack } from "../../../shared/ui/Stack.jsx";

export function CenteredEmptyState(props) {
  return (
    <Stack
      layout="column"
      align="center"
      justify="center"
      gap="2"
      py="8"
      textAlign="center"
      {...props}
    />
  );
}
