import { MenuItem } from "@headlessui/react";
import { ListActionMenuItem } from "./buttons/ListActionMenuItem.tsx";
import type { MenuItemButton } from "./MenuItemButton.tsx";
import type { ComponentProps, ReactNode } from "react";

type ListMenuItemProps = Omit<ComponentProps<typeof MenuItemButton>, "icon" | "children"> & {
  icon: ReactNode;
  children: ReactNode;
};

/** One entry of a list's "more" or bulk menu: an icon and a label. */
export function ListMenuItem({ icon, children, ...props }: ListMenuItemProps) {
  return (
    <MenuItem>
      <ListActionMenuItem {...props}>
        {icon}
        {children}
      </ListActionMenuItem>
    </MenuItem>
  );
}
