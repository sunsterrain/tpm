import type { ComponentProps } from "react";
import { PopoverButton } from "@headlessui/react";
import { buttonClassNames, type ButtonLooks } from "./buttonLooks.ts";

export type PopoverTriggerProps = ButtonLooks &
  Omit<ComponentProps<typeof PopoverButton>, keyof ButtonLooks>;

/** The button that opens a popover, with the looks of Button. */
export function PopoverTrigger({ variant, tabState, className, ...props }: PopoverTriggerProps) {
  return (
    <PopoverButton className={buttonClassNames({ variant, tabState, className })} {...props} />
  );
}
