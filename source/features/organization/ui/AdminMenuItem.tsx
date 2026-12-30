import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { MenuItem } from "@headlessui/react";
import { Button, type ButtonProps } from "../../../shared/ui/Button.tsx";

/** One entry of the admin account menu, blue while focused. */
export function AdminMenuItem({ className, ...props }: ButtonProps) {
  return (
    <MenuItem>
      {({ focus }) => (
        <Button
          {...props}
          className={joinClassNames(
            focus ? "bg-blue-600 text-white" : "text-gray-900",
            "group space-x-2 ps-2 pe-3 py-2 rounded-md font-medium flex items-center w-full text-sm cursor-default whitespace-nowrap shrink-0",
            className,
          )}
        />
      )}
    </MenuItem>
  );
}
