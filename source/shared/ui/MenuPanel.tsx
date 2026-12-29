import type { ComponentProps } from "react";
import { MenuItems } from "@headlessui/react";
import { panelClassNames, type PanelLooks } from "./panelLooks.ts";

export type MenuPanelProps = PanelLooks & Omit<ComponentProps<typeof MenuItems>, keyof PanelLooks>;

/** The panel of a menu. */
export function MenuPanel({ surface, className, ...props }: MenuPanelProps) {
  return <MenuItems className={panelClassNames({ surface, className })} {...props} />;
}
