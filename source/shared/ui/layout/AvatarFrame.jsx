import { Stack } from "../Stack.jsx";

export function AvatarFrame(props) {
  return (
    <Stack
      layout="row"
      align="center"
      justify="center"
      rounded="lg"
      {...props}
    />
  );
}
