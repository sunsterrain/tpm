import { PopoverPanel } from "@headlessui/react";
import { ordered } from "./ordered.ts";
import { PANEL_LOOKS } from "./panelLooks.ts";

// The panel of a popover, with the looks of MenuPanel.
// Every other prop goes to PopoverPanel.
export function PopoverCard(props) {
  const { className, rest } = ordered(props, PANEL_LOOKS);
  return <PopoverPanel className={className} {...rest} />;
}
