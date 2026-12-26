import { MenuItem } from "@headlessui/react";
import { CompactMenuButton } from "./CompactMenuButton.jsx";

/** One line in the menus shown while selecting messages. */
export function SelectionMenuItem({ icon: Icon, children, ...props }) {
  return (
    <MenuItem>
      {({ focus }) => (
        <CompactMenuButton
          gap="2"
          variant={focus ? "highlighted" : undefined}
          tone={focus ? undefined : "strong"}
          {...props}
        >
          <Icon className="w-4 h-4" />
          {children}
        </CompactMenuButton>
      )}
    </MenuItem>
  );
}
