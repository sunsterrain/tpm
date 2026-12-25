import { MenuPanel } from "../ui/MenuPanel.jsx";

export function MoreActionsPanel(props) {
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
