import { Stack } from "../Stack.tsx";
import type { StackProps } from "../Stack.tsx";

export function CenteredLoadingArea(props: StackProps) {
  return <Stack pt="8" pb="8" layout="row" align="center" justify="center" {...props} />;
}
