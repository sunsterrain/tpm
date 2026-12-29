import { MenuPanel } from "../MenuPanel.tsx";
import type { MenuPanelProps } from "../MenuPanel.tsx";

export function AccountMenuPanel(props: MenuPanelProps) {
  return (
    <MenuPanel
      surface="light"
      rowLines
      rounded="md"
      offset="2"
      layer="40"
      grow="topEnd"
      {...props}
    />
  );
}
