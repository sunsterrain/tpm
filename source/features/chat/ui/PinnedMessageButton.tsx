import { Button } from "../../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";

export function PinnedMessageButton(props: ButtonProps) {
  return (
    <Button
      variant="menu"
      mutedWhenDisabled
      slateOutline
      rounded="lg"
      weight="semibold"
      layout="inlineCenter"
      transition="all"
      scale="xs"
      box="9"
      outlineOffset
      group
      {...props}
    />
  );
}
