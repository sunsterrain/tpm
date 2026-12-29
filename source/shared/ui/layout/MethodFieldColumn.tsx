import { Stack } from "../Stack.tsx";
import type { StackProps } from "../Stack.tsx";

export function MethodFieldColumn(props: StackProps) {
  return <Stack noShrink fullWidth className="sm:w-40" space="2" {...props} />;
}
