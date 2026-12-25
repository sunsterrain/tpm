import { Stack } from "../components/ui/Stack.jsx";

export function DeviceKeyRow(props) {
  return (
    <Stack
      tone="strong"
      fill="slate"
      layout="row"
      align="center"
      gap="3"
      rounded="xl"
      textSize="base"
      px="4"
      h="11"
      {...props}
    />
  );
}
