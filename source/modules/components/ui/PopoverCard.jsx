import { PopoverPanel } from "@headlessui/react";
import { ordered } from "./ordered.js";
import { PANEL_LOOKS } from "./panelLooks.js";

// The panel of a popover, with the looks of MenuPanel.
// Every other prop goes to PopoverPanel.
export function PopoverCard(props) {
  const { className, rest } = ordered(props, PANEL_LOOKS);
  return <PopoverPanel className={className} {...rest} />;
}
