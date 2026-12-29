import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { MenuPanel, type MenuPanelProps } from "../../../shared/ui/MenuPanel.tsx";

export function ChatHeaderMenuPanel(props: MenuPanelProps) {
  return (
    <MenuPanel
      surface="popup"
      {...props}
      className={joinClassNames(
        "flex flex-col justify-center absolute top-full rounded-xl p-2 [--anchor-gap:1px] z-50 mx-0",
        props.className,
      )}
    />
  );
}
