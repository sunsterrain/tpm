import { MenuItem } from "@headlessui/react";
import { ConversationMenuButton } from "./ConversationMenuButton.jsx";

/** One line in the menu of a chat in the sidebar. */
export function ConversationMenuItem({ icon: Icon, children, ...props }) {
  return (
    <MenuItem>
      <ConversationMenuButton icon={<Icon className="w-4 h-4" />} {...props}>
        {children}
      </ConversationMenuButton>
    </MenuItem>
  );
}
