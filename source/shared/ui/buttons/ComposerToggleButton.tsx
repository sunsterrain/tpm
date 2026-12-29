import { Button } from "../Button.tsx";
import type { ButtonProps } from "../Button.tsx";

export function ComposerToggleButton(props: ButtonProps) {
  return (
    <Button
      layout="inlineCenter"
      mutedWhenDisabled
      box="9"
      rounded="lg"
      gap="1.5"
      position="relative"
      outlineColor="blue"
      {...props}
    />
  );
}
