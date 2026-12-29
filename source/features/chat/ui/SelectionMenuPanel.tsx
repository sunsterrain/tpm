import { MenuPanel } from "../../../shared/ui/MenuPanel.tsx";
import type { MenuPanelProps } from "../../../shared/ui/MenuPanel.tsx";

export function SelectionMenuPanel(props: MenuPanelProps) {
  return (
    <MenuPanel
      ring="glass"
      fill="popup"
      rounded="xl"
      padding="1"
      offset="up2"
      layer="50"
      quiet
      shadow="lg"
      {...props}
    />
  );
}
