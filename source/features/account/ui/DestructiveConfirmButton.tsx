import { Button } from "../../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";

export function DestructiveConfirmButton(props: ButtonProps) {
  return (
    <Button
      rounded="lg"
      weight="medium"
      layout="inlineCenter"
      transition="colors"
      scale="sm"
      padding="cozy"
      align="center"
      wrap="nowrap"
      position="relative"
      overflowHidden
      outlineOffset
      variant="red"
      greyWhenDisabled="light"
      {...props}
    />
  );
}
