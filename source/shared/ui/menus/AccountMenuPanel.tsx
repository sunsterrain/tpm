import { joinClassNames } from "../../utils/joinClassNames.ts";
import { MenuPanel, type MenuPanelProps } from "../MenuPanel.tsx";

export function AccountMenuPanel(props: MenuPanelProps) {
  return (
    <MenuPanel
      surface="light"
      {...props}
      className={joinClassNames(
        "divide-y divide-gray-100 rounded-md mt-2 z-40 origin-top-right",
        props.className,
      )}
    />
  );
}
