import { Stack } from "../ui/Stack.jsx";

export function WideScreenPlaceholder(props) {
  return (
    <Stack
      hidden
      align="center"
      justify="center"
      gap="2"
      fullWidth
      mx="auto"
      {...props}
    />
  );
}
