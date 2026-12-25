import { Stack } from "../../../shared/ui/Stack.jsx";

export function MenuChoiceRow(props) {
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
