import { IconButton } from "../../../shared/ui/IconButton.tsx";
import type { ComponentProps } from "react";

export function ModelSelectionIconButton(props: ComponentProps<typeof IconButton>) {
  return (
    <IconButton
      variant="menu"
      rounded="lg"
      transition="colors"
      box="square"
      ringLine="slate"
      compactFrom="medium"
      outlineColor="blue"
      {...props}
    />
  );
}
