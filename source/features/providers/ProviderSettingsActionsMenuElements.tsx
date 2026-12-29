import { LightningBoltIcon } from "../../shared/icons/LightningBoltIcon.tsx";
import { MenuPanel } from "../../shared/ui/MenuPanel.tsx";
import type { MenuPanelProps } from "../../shared/ui/MenuPanel.tsx";
import type { ComponentProps } from "react";

export function ProviderSettingsActionsMenuList(props: MenuPanelProps) {
  return (
    <MenuPanel
      surface="popup"
      rounded="xl"
      padding="1"
      offset="1"
      layer="20"
      className="min-w-52"
      {...props}
    />
  );
}

export function ProviderActionsIcon(props: ComponentProps<typeof LightningBoltIcon>) {
  return (
    <LightningBoltIcon className="w-5 h-5 shrink-0 text-slate-500 dark:text-slate-400" {...props} />
  );
}
