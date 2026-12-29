import { MenuPanel } from "../../../shared/ui/MenuPanel.tsx";
import type { MenuPanelProps } from "../../../shared/ui/MenuPanel.tsx";

export function ChatHeaderMenuPanel(props: MenuPanelProps) {
  return (
    <MenuPanel
      surface="popup"
      layout="columnCenter"
      placement="below"
      rounded="xl"
      padding="2"
      anchorGap="1"
      layer="50"
      flushSides
      {...props}
    />
  );
}
