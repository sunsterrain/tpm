import { MenuItemButton } from "../../../shared/ui/MenuItemButton.jsx";

export function ChatTitleMenuItem(props) {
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
