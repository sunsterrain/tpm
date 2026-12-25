import { MenuItemButton } from "../../../shared/ui/MenuItemButton.jsx";

export function DangerMenuItem(props) {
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
