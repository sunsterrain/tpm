import { MenuPanel } from "../MenuPanel.tsx";
import type { MenuPanelProps } from "../MenuPanel.tsx";

export function FolderMenuPanel(props: MenuPanelProps) {
  return <MenuPanel surface="popup" rounded="xl" padding="2" layer="70" {...props} />;
}
