import { Stack } from "../Stack.jsx";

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
