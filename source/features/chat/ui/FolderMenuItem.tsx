import type { IconComponent } from "../../../shared/types";
import { MenuItem } from "@headlessui/react";
import { CompactMenuButton } from "./CompactMenuButton.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";
import type { ReactNode } from "react";

type FolderMenuItemProps = Omit<ButtonProps, "icon" | "isDestructive" | "onSelect" | "children"> & {
  icon: IconComponent;
  isDestructive?: boolean;
  onSelect: () => void;
  children: ReactNode;
};

/** One line in a folder menu. The click stays inside the menu, so the folder itself does not react. */
export function FolderMenuItem({
  icon: Icon,
  isDestructive = false,
  onSelect,
  children,
  ...props
}: FolderMenuItemProps) {
  return (
    <MenuItem>
      <CompactMenuButton
        onClick={(event) => {
          event.stopPropagation();
          onSelect();
        }}
        className={
          isDestructive
            ? "text-red-600 data-[focus]:bg-red-600 data-[focus]:text-white"
            : "text-slate-900 dark:text-white data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20"
        }
        {...props}
      >
        <Icon className="me-2 h-4 w-4" aria-hidden="true" />
        {children}
      </CompactMenuButton>
    </MenuItem>
  );
}
