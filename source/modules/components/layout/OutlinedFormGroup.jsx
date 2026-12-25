import { Stack } from "../ui/Stack.jsx";

export function OutlinedFormGroup(props) {
  return (
    <Stack
      rounded="xl"
      bordered
      line="slateGlass"
      padding="4"
      space="4"
      {...props}
    />
  );
}
