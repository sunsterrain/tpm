import type { ComponentProps } from "react";
import { PopoverPanel } from "@headlessui/react";
import { ordered, type WithLooks } from "./ordered.ts";
import { PANEL_LOOKS } from "./panelLooks.ts";

export type PopoverCardProps = WithLooks<typeof PANEL_LOOKS, ComponentProps<typeof PopoverPanel>>;

// The panel of a popover, with the looks of MenuPanel.
// Every other prop goes to PopoverPanel.
export function PopoverCard(props: PopoverCardProps) {
  const { className, rest } = ordered(props, PANEL_LOOKS);
  return <PopoverPanel className={className} {...rest} />;
}
