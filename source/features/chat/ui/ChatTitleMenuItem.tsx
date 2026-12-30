import { MenuItemButton } from "../../../shared/ui/MenuItemButton.tsx";
import type { ComponentProps } from "react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function ChatTitleMenuItem({ className, ...props }: ComponentProps<typeof MenuItemButton>) {
  return (
    <MenuItemButton
      className={joinClassNames(
        "dark:disabled:text-neutral-500 disabled:text-neutral-400 focus-visible:outline-slate-500 data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 rounded-lg font-normal flex items-center text-sm px-2 py-2 text-start cursor-pointer truncate antialiased focus-visible:outline-offset-2 flex-1 gap-x-2",
        className,
      )}
      {...props}
    />
  );
}
