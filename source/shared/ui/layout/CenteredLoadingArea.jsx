import { Stack } from "../Stack.jsx";

export function CenteredLoadingArea(props) {
  return (
    <Stack
      pt="8"
      pb="8"
      layout="row"
      align="center"
      justify="center"
      {...props}
    />
  );
}
