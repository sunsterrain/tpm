import { MenuPanel } from "../../../shared/ui/MenuPanel.jsx";

export function EditorMenuPanel(props) {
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
