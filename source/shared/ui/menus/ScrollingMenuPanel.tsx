import { joinClassNames } from "../../utils/joinClassNames.ts";
import { MenuPanel, type MenuPanelProps } from "../MenuPanel.tsx";

export function ScrollingMenuPanel(props: MenuPanelProps) {
  return (
    <MenuPanel
      surface="popup"
      {...props}
      className={joinClassNames(
        "flex flex-col rounded-xl p-2 absolute mt-1 z-20 overflow-hidden max-h-72 custom-scrollbar w-[220px]",
        props.className,
      )}
    />
  );
}
