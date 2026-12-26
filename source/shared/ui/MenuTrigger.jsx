import { MenuButton } from "@headlessui/react";
import { ordered } from "./ordered.ts";
import { BUTTON_LOOKS } from "./buttonLooks.ts";

// The button that opens a menu, with the looks of Button.
// Every other prop goes to MenuButton.
export function MenuTrigger(props) {
  const { className, rest } = ordered(props, BUTTON_LOOKS);
  return <MenuButton className={className} {...rest} />;
}
