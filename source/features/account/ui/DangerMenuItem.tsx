import { MenuItemButton } from "../../../shared/ui/MenuItemButton.tsx";
import type { ComponentProps } from "react";

export function DangerMenuItem(props: ComponentProps<typeof MenuItemButton>) {
  return (
    <MenuItemButton
      variant="menuDanger"
      menuFocus
      rounded="tenPx"
      layout="row"
      gap="2"
      scale="sm"
      padding="slim"
      cursor="pointer"
      truncate
      antialiased
      fixedSize
      {...props}
    />
  );
}
