import { PopoverButton } from "@headlessui/react";
import { ordered } from "./ordered.js";
import { BUTTON_LOOKS } from "./buttonLooks.js";

// The button that opens a popover, with the looks of Button.
// Every other prop goes to PopoverButton.
export function PopoverTrigger(props) {
  const { className, rest } = ordered(props, BUTTON_LOOKS);
  return <PopoverButton className={className} {...rest} />;
}
