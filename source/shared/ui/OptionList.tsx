import type { ComponentProps } from "react";
import { ComboboxOptions } from "@headlessui/react";
import { ordered, type WithLooks } from "./ordered.ts";
import { PANEL_LOOKS } from "./panelLooks.ts";

export type OptionListProps = WithLooks<typeof PANEL_LOOKS, ComponentProps<typeof ComboboxOptions>>;

// The suggestions under a search field, with the looks of MenuPanel.
// Every other prop goes to ComboboxOptions.
export function OptionList(props: OptionListProps) {
  const { className, rest } = ordered(props, PANEL_LOOKS);
  return <ComboboxOptions className={className} {...rest} />;
}
