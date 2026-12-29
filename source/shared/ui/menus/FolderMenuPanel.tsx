import { joinClassNames } from "../../utils/joinClassNames.ts";
import { MenuPanel, type MenuPanelProps } from "../MenuPanel.tsx";

export function FolderMenuPanel(props: MenuPanelProps) {
  return (
    <MenuPanel
      surface="popup"
      {...props}
      className={joinClassNames("rounded-xl p-2 z-[70]", props.className)}
    />
  );
}
