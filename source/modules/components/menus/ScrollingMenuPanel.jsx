import { MenuPanel } from "../ui/MenuPanel.jsx";

export function ScrollingMenuPanel(props) {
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
