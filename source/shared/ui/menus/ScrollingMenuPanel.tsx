import { MenuPanel } from "../MenuPanel.tsx";
import type { MenuPanelProps } from "../MenuPanel.tsx";

export function ScrollingMenuPanel(props: MenuPanelProps) {
  return (
    <MenuPanel
      surface="popup"
      layout="column"
      rounded="xl"
      padding="2"
      placement="floating"
      offset="1"
      layer="20"
      scroll="hidden"
      maxHeight="list"
      className="custom-scrollbar w-[220px]"
      {...props}
    />
  );
}
