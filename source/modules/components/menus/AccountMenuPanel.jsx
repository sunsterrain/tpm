import { MenuPanel } from "../ui/MenuPanel.jsx";

export function AccountMenuPanel(props) {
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
