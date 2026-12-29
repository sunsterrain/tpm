import type { ComponentProps } from "react";
import { PopoverPanel } from "@headlessui/react";
import { panelClassNames, type PanelLooks } from "./panelLooks.ts";

export type PopoverCardProps = PanelLooks &
  Omit<ComponentProps<typeof PopoverPanel>, keyof PanelLooks>;

/** The panel of a popover, with the looks of MenuPanel. */
export function PopoverCard({ surface, className, ...props }: PopoverCardProps) {
  return <PopoverPanel className={panelClassNames({ surface, className })} {...props} />;
}
