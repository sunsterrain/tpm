import { IconButton } from "../../../shared/ui/IconButton.tsx";
import type { ComponentProps } from "react";

export function ConnectorToolButton(props: ComponentProps<typeof IconButton>) {
  return (
    <IconButton
      rounded="md"
      focusRing
      transition="colors"
      padding="icon"
      tone="grayFaint"
      focusRingColor="gray"
      {...props}
    />
  );
}
