import { Stack } from "../ui/Stack.jsx";

export function LicenseKeyDisplay(props) {
  return (
    <Stack
      textAlign="center"
      textSize="lg"
      weight="bold"
      padding="2"
      rounded="md"
      extraClassName="dark:bg-gray-700"
      {...props}
    />
  );
}
