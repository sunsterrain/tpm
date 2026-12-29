import type { ComponentProps } from "react";
import { MenuButton } from "@headlessui/react";
import { buttonClassNames, type ButtonLooks } from "./buttonLooks.ts";

export type MenuTriggerProps = ButtonLooks &
  Omit<ComponentProps<typeof MenuButton>, keyof ButtonLooks> & {
    /** The theme when the trigger is drawn by another component (`as`). */
    theme?: string;
  };

/** The button that opens a menu, with the looks of Button. */
export function MenuTrigger({ variant, tabState, className, ...props }: MenuTriggerProps) {
  return <MenuButton className={buttonClassNames({ variant, tabState, className })} {...props} />;
}
