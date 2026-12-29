import { MenuPanel } from "../MenuPanel.tsx";
import type { MenuPanelProps } from "../MenuPanel.tsx";

export function MoreActionsPanel(props: MenuPanelProps) {
  return (
    <MenuPanel
      surface="popup"
      placement="end"
      rounded="xl"
      padding="2"
      offset="1"
      layer="20"
      {...props}
    />
  );
}
