import { MenuItem } from "@headlessui/react";
import { CompactMenuButton } from "./CompactMenuButton.jsx";

/** One line in a folder menu. The click stays inside the menu, so the folder itself does not react. */
export function FolderMenuItem({
  icon: Icon,
  isDestructive = false,
  onSelect,
  children,
  ...props
}) {
  const appearance = isDestructive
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
