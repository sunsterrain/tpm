import { MenuItem } from "@headlessui/react";
import { AdminMenuButton } from "./AdminMenuButton.jsx";

/** One entry of the admin account menu, blue while focused. */
export function AdminMenuItem(props) {
  return (
    <MenuItem>
      {({ focus }) => (
        <AdminMenuButton
          {...props}
          className={`${focus ? "bg-blue-600 text-white" : "text-gray-900"} group space-x-2 ps-2 pe-3 py-2`}
        />
      )}
    </MenuItem>
  );
}
