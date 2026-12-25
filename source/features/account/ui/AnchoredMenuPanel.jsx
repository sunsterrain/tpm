import { MenuPanel } from "../../../shared/ui/MenuPanel.jsx";

export function AnchoredMenuPanel(props) {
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
