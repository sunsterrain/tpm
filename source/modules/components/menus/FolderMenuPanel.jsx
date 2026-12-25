import { MenuPanel } from "../ui/MenuPanel.jsx";

export function FolderMenuPanel(props) {
  return (
    <MenuPanel surface="popup" rounded="xl" padding="2" layer="70" {...props} />
  );
}
