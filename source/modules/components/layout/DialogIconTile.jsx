import { Stack } from "../ui/Stack.jsx";

export function DialogIconTile(props) {
  return (
    <Stack
      tone="link"
      fill="blue"
      box="10"
      layout="row"
      align="center"
      justify="center"
      rounded="xl"
      shrinkNone
      {...props}
    />
  );
}
