import { MenuItemButton } from "../components/ui/MenuItemButton.jsx";
import { MenuPanel } from "../components/ui/MenuPanel.jsx";
import { MenuTrigger } from "../components/ui/MenuTrigger.jsx";

export function SplitButtonTrigger(props) {
  return (
    <MenuTrigger
      variant="primaryFlat"
      layout="inlineCenter"
      rounded="xl"
      transition="colors"
      padding="chip"
      outlineOffset
      disabledCursor
      fadedWhenDisabled
      h="10"
      outlineColor="blue"
      joined="end"
      sideLine="start"
      className="border-black/40 active:bg-blue-800"
      {...props}
    />
  );
}

export function SplitButtonMenuPanel(props) {
  return (
    <MenuPanel
      surface="popup"
      layout="columnCenter"
      placement="end"
      rounded="xl"
      padding="2"
      anchorGap="1"
      offset="2"
      layer="20"
      gap="1"
      flushSides
      smooth
      {...props}
    />
  );
}

export function SplitButtonMenu(props) {
  return (
    <MenuItemButton
      rounded="lg"
      layout="rowStart"
      gap="2"
      scale="base"
      padding="slim"
      wrap="nowrap"
      {...props}
    />
  );
}
