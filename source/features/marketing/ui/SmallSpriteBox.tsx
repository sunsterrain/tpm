import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function SmallSpriteBox(props: StackProps) {
  return <Stack className="w-[20px]" squareAspect rounded="md" overflow="hidden" {...props} />;
}
