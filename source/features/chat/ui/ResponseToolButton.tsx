import { IconButton } from "../../../shared/ui/IconButton.tsx";
import type { ComponentProps } from "react";

export function ResponseToolButton(props: ComponentProps<typeof IconButton>) {
  return (
    <IconButton
      rounded="md"
      layout="rowCenter"
      transition="colors"
      padding="iconLg"
      box="9"
      hoverFill="blackGlass"
      {...props}
    />
  );
}
