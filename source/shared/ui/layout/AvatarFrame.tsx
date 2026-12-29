import { Stack } from "../Stack.tsx";
import type { StackProps } from "../Stack.tsx";

export function AvatarFrame(props: StackProps) {
  return <Stack layout="row" align="center" justify="center" rounded="lg" {...props} />;
}
