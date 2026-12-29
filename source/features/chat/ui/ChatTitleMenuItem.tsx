import { MenuItemButton } from "../../../shared/ui/MenuItemButton.tsx";
import type { ComponentProps } from "react";

export function ChatTitleMenuItem(props: ComponentProps<typeof MenuItemButton>) {
  return (
    <MenuItemButton
      mutedWhenDisabled
      slateOutline
      menuFocus
      rounded="lg"
      weight="normal"
      layout="row"
      scale="sm"
      padding="slim"
      align="start"
      cursor="pointer"
      truncate
      antialiased
      outlineOffset
      grow
      gapX="2"
      {...props}
    />
  );
}
