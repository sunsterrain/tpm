import { MenuItem } from "@headlessui/react";
import { CompactMenuButton } from "./CompactMenuButton.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";
import type { ElementType, ReactNode } from "react";

type FolderMenuItemProps = Omit<ButtonProps, "icon" | "isDestructive" | "onSelect" | "children"> & {
  icon: ElementType<any>;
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
  const appearance: any = isDestructive
    ? { tone: "red", className: "data-[focus]:bg-red-600 data-[focus]:text-white" }
    : { tone: "strong", menuFocus: true };
  return (
    <MenuItem>
      <CompactMenuButton
        onClick={(event) => {
          event.stopPropagation();
          onSelect();
        }}
        {...appearance}
        {...props}
      >
        <Icon className="me-2 h-4 w-4" aria-hidden="true" />
        {children}
      </CompactMenuButton>
    </MenuItem>
  );
}
