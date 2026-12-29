import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function LandingSection(props: StackProps) {
  return <Stack px="4" pxSm="6" pxLg="8" mx="auto" space="10" {...props} />;
}
