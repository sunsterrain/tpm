import { MenuItem } from "@headlessui/react";
import { Button } from "../../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";

function AdminMenuButton(props: ButtonProps) {
  return (
    <Button
      rounded="md"
      weight="medium"
      layout="row"
      fullWidth
      scale="sm"
      cursor="default"
      wrap="nowrap"
      noShrink
      {...props}
    />
  );
}

/** One entry of the admin account menu, blue while focused. */
export function AdminMenuItem(props: ButtonProps) {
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
