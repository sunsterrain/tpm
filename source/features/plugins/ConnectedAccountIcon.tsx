import { SidebarIconButton } from "../settings/ui/SidebarIconButton.tsx";
import type { SvgIconProps } from "../../shared/ui/SvgIcon.tsx";

export function ConnectedAccountIcon(props: SvgIconProps) {
  return (
    <SidebarIconButton className="w-4 h-4 shrink-0 text-green-600 dark:text-green-400" {...props} />
  );
}
