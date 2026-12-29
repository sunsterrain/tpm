import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { MenuItem } from "@headlessui/react";
import { Button, type ButtonProps } from "../../../shared/ui/Button.tsx";

function AdminMenuButton(props: ButtonProps) {
  return (
    <Button
      {...props}
      className={joinClassNames(
        "rounded-md font-medium flex items-center w-full text-sm cursor-default whitespace-nowrap shrink-0",
        props.className,
      )}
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
          className={joinClassNames(
            focus ? "bg-blue-600 text-white" : "text-gray-900",
            "group space-x-2 ps-2 pe-3 py-2",
            props.className,
          )}
        />
      )}
    </MenuItem>
  );
}
