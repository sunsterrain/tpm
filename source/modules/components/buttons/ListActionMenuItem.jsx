import { MenuItemButton } from "../ui/MenuItemButton.jsx";

export function ListActionMenuItem(props) {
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
