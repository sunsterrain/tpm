import { MenuItem } from "@headlessui/react";
import { Button } from "../../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";
import type { ElementType, ReactNode } from "react";

function ConversationMenuButton(props: ButtonProps) {
  return (
    <Button
      menuFocus
      rounded="md"
      layout="row"
      fullWidth
      scale="sm"
      padding="slim"
      cursor="default"
      wrap="nowrap"
      noShrink
      tone="strong"
      group
      spaceX="2"
      {...props}
    />
  );
}

type ConversationMenuItemProps = Omit<ButtonProps, "icon" | "children"> & {
  icon: ElementType<any>;
  children: ReactNode;
};

/** One line in the menu of a chat in the sidebar. */
export function ConversationMenuItem({
  icon: Icon,
  children,
  ...props
}: ConversationMenuItemProps) {
  return (
    <MenuItem>
      <ConversationMenuButton icon={<Icon className="w-4 h-4" />} {...props}>
        {children}
      </ConversationMenuButton>
    </MenuItem>
  );
}
