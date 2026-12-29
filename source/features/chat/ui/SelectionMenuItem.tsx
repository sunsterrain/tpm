import { MenuItem } from "@headlessui/react";
import { CompactMenuButton } from "./CompactMenuButton.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";
import type { ElementType, ReactNode } from "react";

type SelectionMenuItemProps = Omit<ButtonProps, "icon" | "children"> & {
  icon: ElementType<any>;
  children: ReactNode;
};

/** One line in the menus shown while selecting messages. */
export function SelectionMenuItem({ icon: Icon, children, ...props }: SelectionMenuItemProps) {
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
