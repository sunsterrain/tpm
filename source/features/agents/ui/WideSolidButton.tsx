import { Button } from "../../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";

export function WideSolidButton(props: ButtonProps) {
  return (
    <Button
      variant="solid"
      rounded="xl"
      weight="semibold"
      layout="inlineCenter"
      gap="2"
      transition="colors"
      scale="sm"
      padding="wide"
      align="center"
      wrap="nowrap"
      outlineOffset
      h="10"
      py="2.5"
      scaleSm="base"
      leading="normal"
      joined="start"
      {...props}
    />
  );
}
