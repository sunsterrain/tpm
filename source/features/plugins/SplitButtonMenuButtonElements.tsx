import { MenuItemButton } from "../../shared/ui/MenuItemButton.tsx";
import { MenuPanel } from "../../shared/ui/MenuPanel.tsx";
import { MenuTrigger } from "../../shared/ui/MenuTrigger.tsx";
import type { MenuPanelProps } from "../../shared/ui/MenuPanel.tsx";
import type { MenuTriggerProps } from "../../shared/ui/MenuTrigger.tsx";
import type { ComponentProps } from "react";

export function SplitButtonTrigger(props: MenuTriggerProps) {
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

export function SplitButtonMenuPanel(props: MenuPanelProps) {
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

export function SplitButtonMenu(props: ComponentProps<typeof MenuItemButton>) {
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
