import { IconButton } from "../../../shared/ui/IconButton.tsx";
import type { ComponentProps } from "react";

export function PinActionButton(props: ComponentProps<typeof IconButton>) {
  return (
    <IconButton
      variant="menu"
      mutedWhenDisabled
      slateOutline
      rounded="lg"
      layout="inlineCenter"
      transition="colors"
      outlineOffset
      {...props}
    />
  );
}
