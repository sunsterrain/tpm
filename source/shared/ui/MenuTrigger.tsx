import type { ComponentProps } from "react";
import { MenuButton } from "@headlessui/react";
import { ordered, type WithLooks } from "./ordered.ts";
import { BUTTON_LOOKS } from "./buttonLooks.ts";

export type MenuTriggerProps = WithLooks<typeof BUTTON_LOOKS, ComponentProps<typeof MenuButton>> & {
  /** The theme when the trigger is drawn by another component (`as`). */
  theme?: string;
};

// The button that opens a menu, with the looks of Button.
// Every other prop goes to MenuButton.
export function MenuTrigger(props: MenuTriggerProps) {
  const { className, rest } = ordered(props, BUTTON_LOOKS);
  return <MenuButton className={className} {...rest} />;
}
