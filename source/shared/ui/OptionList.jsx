import { ComboboxOptions } from "@headlessui/react";
import { ordered } from "./ordered.ts";
import { PANEL_LOOKS } from "./panelLooks.ts";

// The suggestions under a search field, with the looks of MenuPanel.
// Every other prop goes to ComboboxOptions.
export function OptionList(props) {
  const { className, rest } = ordered(props, PANEL_LOOKS);
  return <ComboboxOptions className={className} {...rest} />;
}
