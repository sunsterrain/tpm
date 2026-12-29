import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function LandingSquareFigure(props: StackProps) {
  return <Stack className="max-w-[450px]" fullWidth mx="auto" squareAspect noShrink {...props} />;
}
