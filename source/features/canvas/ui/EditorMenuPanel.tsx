import { MenuPanel } from "../../../shared/ui/MenuPanel.tsx";
import type { MenuPanelProps } from "../../../shared/ui/MenuPanel.tsx";

export function EditorMenuPanel(props: MenuPanelProps) {
  return (
    <MenuPanel
      surface="editor"
      rounded="md"
      padding="1"
      offset="1"
      layer="80"
      scroll="hidden"
      {...props}
    />
  );
}
