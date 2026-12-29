import { Stack } from "./Stack.tsx";
import type { StackProps } from "./Stack.tsx";

export function SelectSection(props: StackProps) {
  return <Stack fullWidth minZero position="relative" growToFill {...props} />;
}
