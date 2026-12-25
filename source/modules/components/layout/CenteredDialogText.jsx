import { Stack } from "../ui/Stack.jsx";

export function CenteredDialogText(props) {
  return (
    <Stack
      maxWidth="xl"
      mx="auto"
      textAlign="center"
      textSize="sm"
      {...props}
    />
  );
}
