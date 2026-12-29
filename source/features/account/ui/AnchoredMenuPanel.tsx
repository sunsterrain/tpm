import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { MenuPanel, type MenuPanelProps } from "../../../shared/ui/MenuPanel.tsx";

export function AnchoredMenuPanel(props: MenuPanelProps) {
  return (
    <MenuPanel
      surface="popup"
      {...props}
      className={joinClassNames(
        "absolute top-full rounded-[16px] p-2 [--anchor-gap:4px] mt-1 z-50",
        props.className,
      )}
    />
  );
}
