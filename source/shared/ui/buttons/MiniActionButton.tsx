import { ActionButton } from "../ActionButton.tsx";
import type { ComponentProps } from "react";

export function MiniActionButton(props: ComponentProps<typeof ActionButton>) {
  return (
    <ActionButton
      gap="2"
      transition="colors"
      scale="xs"
      padding="mini"
      cursor="default"
      {...props}
    />
  );
}
