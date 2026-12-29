import { joinClassNames } from "../../utils/joinClassNames.ts";
import { MenuPanel, type MenuPanelProps } from "../MenuPanel.tsx";

export function MoreActionsPanel(props: MenuPanelProps) {
  return (
    <MenuPanel
      surface="popup"
      {...props}
      className={joinClassNames("absolute end-0 rounded-xl p-2 mt-1 z-20", props.className)}
    />
  );
}
