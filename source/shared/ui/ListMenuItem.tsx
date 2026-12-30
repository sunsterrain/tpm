import { MenuItem } from "@headlessui/react";
import { joinClassNames } from "../utils/joinClassNames.ts";
import { MenuItemButton } from "./MenuItemButton.tsx";
import type { ComponentProps, ReactNode } from "react";

type ListMenuItemProps = Omit<ComponentProps<typeof MenuItemButton>, "icon" | "children"> & {
  icon: ReactNode;
  children: ReactNode;
};

/** One entry of a list's "more" or bulk menu: an icon and a label. */
export function ListMenuItem({ icon, className, children, ...props }: ListMenuItemProps) {
  return (
    <MenuItem>
      <MenuItemButton
        {...props}
        className={joinClassNames(
          "dark:disabled:text-neutral-500 disabled:text-neutral-400 rounded-lg flex items-center justify-start gap-2 text-base px-4 py-2 disabled:hover:bg-transparent",
          className,
        )}
      >
        {icon}
        {children}
      </MenuItemButton>
    </MenuItem>
  );
}
