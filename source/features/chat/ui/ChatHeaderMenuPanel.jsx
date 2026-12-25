import { MenuPanel } from "../../../shared/ui/MenuPanel.jsx";

export function ChatHeaderMenuPanel(props) {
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
