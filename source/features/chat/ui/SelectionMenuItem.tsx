import type { IconComponent } from "../../../shared/types";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { MenuItem } from "@headlessui/react";
import { CompactMenuButton } from "./CompactMenuButton.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";
import type { ReactNode } from "react";

type SelectionMenuItemProps = Omit<ButtonProps, "icon" | "children"> & {
  icon: IconComponent;
  children: ReactNode;
};

/** One line in the menus shown while selecting messages. */
export function SelectionMenuItem({ icon: Icon, children, ...props }: SelectionMenuItemProps) {
  return (
    <MenuItem>
      {({ focus }) => (
        <CompactMenuButton
          variant={focus ? "highlighted" : undefined}
          {...props}
          className={joinClassNames(
            "gap-2",
            props.className,
            focus ? "" : "text-slate-900 dark:text-white",
          )}
        >
          <Icon className="w-4 h-4" />
          {children}
        </CompactMenuButton>
      )}
    </MenuItem>
  );
}
