import { MenuItems } from "@headlessui/react";
import { ordered } from "./ordered.js";
import { PANEL_LOOKS } from "./panelLooks.js";

// The panel of a menu.
// Every other prop goes to MenuItems.
export function MenuPanel(props) {
  const { className, rest } = ordered(props, PANEL_LOOKS);
  return <MenuItems className={className} {...rest} />;
}
