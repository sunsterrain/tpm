import type { IconComponent } from "../../../shared/types";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { MenuItem } from "@headlessui/react";
import { Button, type ButtonProps } from "../../../shared/ui/Button.tsx";
import type { ReactNode } from "react";

type ConversationMenuItemProps = Omit<ButtonProps, "icon" | "children"> & {
  icon: IconComponent;
  children: ReactNode;
};

/** One line in the menu of a chat in the sidebar. */
export function ConversationMenuItem({
  icon: Icon,
  className,
  children,
  ...props
}: ConversationMenuItemProps) {
  return (
    <MenuItem>
      <Button
        icon={<Icon className="w-4 h-4" />}
        {...props}
        className={joinClassNames(
          "data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 rounded-md flex items-center w-full text-sm px-2 py-2 cursor-default whitespace-nowrap shrink-0 text-slate-900 dark:text-white group space-x-2",
          className,
        )}
      >
        {children}
      </Button>
    </MenuItem>
  );
}
