import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { MenuPanel, type MenuPanelProps } from "../../../shared/ui/MenuPanel.tsx";

export function EditorMenuPanel(props: MenuPanelProps) {
  return (
    <MenuPanel
      surface="editor"
      {...props}
      className={joinClassNames("rounded-md p-1 mt-1 z-[80] overflow-hidden", props.className)}
    />
  );
}
