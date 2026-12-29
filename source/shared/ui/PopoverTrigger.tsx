import type { ComponentProps } from "react";
import { PopoverButton } from "@headlessui/react";
import { ordered, type WithLooks } from "./ordered.ts";
import { BUTTON_LOOKS } from "./buttonLooks.ts";

export type PopoverTriggerProps = WithLooks<
  typeof BUTTON_LOOKS,
  ComponentProps<typeof PopoverButton>
>;

// The button that opens a popover, with the looks of Button.
// Every other prop goes to PopoverButton.
export function PopoverTrigger(props: PopoverTriggerProps) {
  const { className, rest } = ordered(props, BUTTON_LOOKS);
  return <PopoverButton className={className} {...rest} />;
}
