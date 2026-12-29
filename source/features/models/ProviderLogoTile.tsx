import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function ProviderLogoTile(props: StackProps) {
  return (
    <Stack
      layout="row"
      align="center"
      justify="center"
      noShrink
      overflow="hidden"
      fill="white"
      {...props}
    />
  );
}
