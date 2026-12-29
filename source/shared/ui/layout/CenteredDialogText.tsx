import { Stack } from "../Stack.tsx";
import type { StackProps } from "../Stack.tsx";

export function CenteredDialogText(props: StackProps) {
  return <Stack maxWidth="xl" mx="auto" textAlign="center" textSize="sm" {...props} />;
}
