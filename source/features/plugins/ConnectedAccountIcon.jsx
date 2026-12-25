import { SidebarIconButton } from "../../shared/ui/SidebarIconButton.jsx";

export function ConnectedAccountIcon(props) {
  return (
    <SidebarIconButton
      className="w-4 h-4 shrink-0 text-green-600 dark:text-green-400"
      {...props}
    />
  );
}
