import type { IconComponent } from "../../../shared/types";
import { MenuItem } from "@headlessui/react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import type { ComponentProps, ReactNode } from "react";

const toneClasses = {
  default: "data-[focus]:bg-blue-600 data-[focus]:text-white text-gray-900",
  danger: "data-[focus]:bg-red-600 data-[focus]:text-white text-red-500",
};

type BulkActionMenuItemProps = Omit<
  ComponentProps<"button">,
  "icon" | "tone" | "isConfirming" | "children"
> & {
  icon: IconComponent;
  tone?: "danger" | "default";
  isConfirming?: boolean;
  children: ReactNode;
};

// One entry of the bulk action menu. `isConfirming` marks a delete that waits for a second click.
export function BulkActionMenuItem({
  icon: Icon,
  tone = "default",
  isConfirming = false,
  children,
  ...props
}: BulkActionMenuItemProps) {
  return (
    <MenuItem>
      <button
        className={joinClassNames(
          "cursor-default group flex shrink-0 whitespace-nowrap space-x-2 w-full items-center rounded-md px-2 py-2 text-sm",
          toneClasses[tone],
          isConfirming && "!bg-red-500 text-white",
        )}
        {...props}
      >
        <Icon className="w-4 h-4" aria-hidden="true" />
        <span>{children}</span>
      </button>
    </MenuItem>
  );
}
