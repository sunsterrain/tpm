import { Box } from "../../../shared/ui/Box.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function FloatingColumnFooter(props: StackProps) {
  return <Box px="4" layer="30" transition="all" duration="300" {...props} />;
}
