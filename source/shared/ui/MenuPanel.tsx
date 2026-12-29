import type { ComponentProps } from "react";
import { MenuItems } from "@headlessui/react";
import { ordered, type WithLooks } from "./ordered.ts";
import { PANEL_LOOKS } from "./panelLooks.ts";

export type MenuPanelProps = WithLooks<typeof PANEL_LOOKS, ComponentProps<typeof MenuItems>>;

// The panel of a menu.
// Every other prop goes to MenuItems.
export function MenuPanel(props: MenuPanelProps) {
  const { className, rest } = ordered(props, PANEL_LOOKS);
  return <MenuItems className={className} {...rest} />;
}
