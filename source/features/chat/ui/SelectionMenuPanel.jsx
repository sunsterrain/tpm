import { MenuPanel } from "../../../shared/ui/MenuPanel.jsx";

export function SelectionMenuPanel(props) {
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
