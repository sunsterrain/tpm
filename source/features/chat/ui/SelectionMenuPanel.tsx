import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { MenuPanel, type MenuPanelProps } from "../../../shared/ui/MenuPanel.tsx";

export function SelectionMenuPanel(props: MenuPanelProps) {
  return (
    <MenuPanel
      {...props}
      className={joinClassNames(
        "ring-1 ring-black/5 dark:ring-white/[15%] bg-white dark:bg-[--main-dark-popup-color] rounded-xl p-1 -mt-2 z-50 focus:outline-none shadow-lg",
        props.className,
      )}
    />
  );
}
