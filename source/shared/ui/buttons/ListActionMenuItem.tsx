import { MenuItemButton } from "../MenuItemButton.tsx";
import type { ComponentProps } from "react";

export function ListActionMenuItem(props: ComponentProps<typeof MenuItemButton>) {
  return (
    <MenuItemButton
      mutedWhenDisabled
      rounded="lg"
      layout="rowStart"
      gap="2"
      scale="base"
      padding="md"
      disabledFill="hoverClear"
      {...props}
    />
  );
}
