import { MenuPanel } from "../../../shared/ui/MenuPanel.tsx";
import type { MenuPanelProps } from "../../../shared/ui/MenuPanel.tsx";

export function AnchoredMenuPanel(props: MenuPanelProps) {
  return (
    <MenuPanel
      surface="popup"
      placement="below"
      rounded="panel"
      padding="2"
      anchorGap="4"
      offset="1"
      layer="50"
      {...props}
    />
  );
}
