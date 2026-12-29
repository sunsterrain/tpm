import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

export function MenuChoiceRow(props: StackProps) {
  return (
    <Stack
      highlight="menuRow"
      textSize="field"
      layout="row"
      align="center"
      justify="between"
      gap="2"
      fullWidth
      rounded="tenPx"
      weight="normal"
      px="2"
      py="2.5"
      group
      cursor="pointer"
      transition="colors"
      {...props}
    />
  );
}
