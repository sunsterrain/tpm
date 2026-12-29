import type { ComponentProps } from "react";
import { ComboboxOptions } from "@headlessui/react";
import { panelClassNames, type PanelLooks } from "./panelLooks.ts";

export type OptionListProps = PanelLooks &
  Omit<ComponentProps<typeof ComboboxOptions>, keyof PanelLooks>;

/** The suggestions under a search field, with the looks of MenuPanel. */
export function OptionList({ surface, className, ...props }: OptionListProps) {
  return <ComboboxOptions className={panelClassNames({ surface, className })} {...props} />;
}
