import { MenuItem } from "@headlessui/react";
import { ListActionMenuItem } from "./buttons/ListActionMenuItem.jsx";

/** One entry of a list's "more" or bulk menu: an icon and a label. */
export function ListMenuItem({ icon, children, ...props }) {
  return (
    <MenuItem>
      <ListActionMenuItem {...props}>
        {icon}
        {children}
      </ListActionMenuItem>
    </MenuItem>
  );
}
