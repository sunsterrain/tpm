import { Stack } from "../Stack.tsx";
import type { StackProps } from "../Stack.tsx";

export function LicenseKeyDisplay(props: StackProps) {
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
