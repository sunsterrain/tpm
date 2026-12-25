import { Stack } from "../ui/Stack.jsx";

export function FieldAffix(props) {
  return (
    <Stack
      layout="row"
      align="center"
      position="absolute"
      edges="row"
      clickThrough
      {...props}
    />
  );
}
