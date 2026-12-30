import { MenuItemButton } from "../../../shared/ui/MenuItemButton.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function DangerMenuItem({ className, ...props }: ComponentProps<typeof MenuItemButton>) {
  return (
    <MenuItemButton
      variant="menuDanger"
      className={joinClassNames(
        "data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 rounded-[10px] flex items-center gap-2 text-sm px-2 py-2 cursor-pointer truncate antialiased flex-none",
        className,
      )}
      {...props}
    />
  );
}
